import { initDb } from './db.js';
import { unsubscribeFooterHtml, unsubscribeUrl } from './unsubscribe.js';
import { RETIRO_MUJERES, contarOcupados } from './experiencias.js';

const FROM = 'Luma Arte <contacto@lumaarte.com>';
const REPLY_TO = 'contacto@lumaarte.com';

// Correos de quienes ya pagaron el retiro (la inscrita y, si fue regalo, quien lo compró)
const INSCRITAS_RETIRO = `SELECT lower(trim(email)) FROM inscripciones WHERE estado='pagado' AND email IS NOT NULL
  UNION SELECT lower(trim(comprador_email)) FROM inscripciones WHERE estado='pagado' AND comprador_email IS NOT NULL`;

export const AUDIENCIAS = {
  suscriptores: "(origen='newsletter' OR tags LIKE '%suscriptor%')",
  todos: '1=1',
  sin_inscritas: `lower(trim(email)) NOT IN (${INSCRITAS_RETIRO})`,
};

// Columna campanas.inicio: día (AAAA-MM-DD, hora de Chile) desde el que puede salir la primera tanda.
// Se crea aquí y no en db.js para no depender de otras migraciones.
let columnaInicio = null;
export function asegurarColumnaInicio(db) {
  columnaInicio ??= (async () => {
    const { rows } = await db.execute('PRAGMA table_info(campanas)');
    if (!rows.some(r => r.name === 'inicio')) {
      await db.execute('ALTER TABLE campanas ADD COLUMN inicio TEXT').catch(e => {
        if (!/duplicate column/i.test(String(e))) throw e;
      });
    }
  })().catch(e => { columnaInicio = null; throw e; });
  return columnaInicio;
}

// {cupos} → cupos que quedan en el retiro en el momento del envío
export async function conCupos(db, texto) {
  if (!String(texto ?? '').includes('{cupos}')) return texto;
  const quedan = Math.max(RETIRO_MUJERES.cuposTotales - await contarOcupados(db, RETIRO_MUJERES), 0);
  return texto.replaceAll('{cupos}', String(quedan));
}

function escapar(s) {
  return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

// Primer nombre con mayúscula inicial ("maría josé pérez" → "María"); vacío si no hay un nombre usable
function primerNombre(nombre) {
  const p = String(nombre ?? '').trim().split(/\s+/)[0] || '';
  if (!p || p.includes('@') || /\d/.test(p)) return '';
  return p.charAt(0).toLocaleUpperCase('es') + p.slice(1).toLocaleLowerCase('es');
}

// {nombre} → primer nombre. Sin nombre, "Hola, {nombre}." queda "Hola."
function personalizar(texto, nombre, esHtml = true) {
  const n = esHtml ? escapar(primerNombre(nombre)) : primerNombre(nombre);
  return texto
    .replace(/,\s*\{nombre\}/g, n ? `, ${n}` : '')
    .replace(/\{nombre\}/g, n);
}

// {{baja}} → link de baja del destinatario; si la plantilla no lo trae, se agrega el pie estándar
function conBaja(html, email) {
  return html.includes('{{baja}}')
    ? html.replaceAll('{{baja}}', unsubscribeUrl(email))
    : html + unsubscribeFooterHtml(email);
}

export function armarCorreo({ email, nombre }, asunto, html, prefijo = '') {
  return {
    from: FROM,
    to: [email],
    reply_to: REPLY_TO,
    subject: prefijo + personalizar(asunto, nombre, false),
    html: conBaja(personalizar(html, nombre), email),
  };
}

const esperar = ms => new Promise(r => setTimeout(r, ms));

export async function enviarUno(correo) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${import.meta.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(correo),
  });
  if (res.ok) return null;
  const d = await res.json().catch(() => ({}));
  return { status: res.status, message: d.message || `HTTP ${res.status}` };
}

// Resend permite 100 correos por llamada a /emails/batch y ~2 llamadas por segundo.
// onResultado recibe por lote los emails enviados y los que fallaron de forma definitiva.
async function enviarLotes(correos, onResultado) {
  let enviados = 0;
  const errors = [];
  for (let i = 0; i < correos.length; i += 100) {
    const lote = correos.slice(i, i + 100);
    const res = await fetch('https://api.resend.com/emails/batch', {
      method: 'POST',
      headers: { Authorization: `Bearer ${import.meta.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(lote),
    });
    const ok = [];
    const fallidos = [];
    if (res.ok) {
      ok.push(...lote.map(c => c.to[0]));
    } else {
      // Si el lote completo falla (p. ej. un correo mal escrito), se reintenta uno a uno
      for (const c of lote) {
        await esperar(600);
        try {
          const err = await enviarUno(c);
          if (!err) ok.push(c.to[0]);
          else {
            errors.push({ email: c.to[0], error: err.message });
            // 429 = límite de Resend: se reintenta en la próxima tanda. Otro error (correo inválido): no se reintenta
            if (err.status !== 429) fallidos.push({ email: c.to[0], error: err.message });
          }
        } catch (e) {
          errors.push({ email: c.to[0], error: String(e) });
        }
      }
    }
    enviados += ok.length;
    if (ok.length || fallidos.length) await onResultado(ok, fallidos);
    await esperar(600);
  }
  return { enviados, errors };
}

// Envía la siguiente tanda de una campaña (o todo lo pendiente si por_dia = 0) a quienes aún no la recibieron.
// Van primero quienes han recibido menos correos de otras campañas.
export async function enviarTanda(db, campana) {
  const filtro = AUDIENCIAS[campana.audiencia] ?? AUDIENCIAS.suscriptores;
  const limite = Number(campana.por_dia) > 0 ? Number(campana.por_dia) : -1;
  const { rows } = await db.execute({
    sql: `SELECT lower(trim(email)) AS email, MAX(nombre) AS nombre FROM contactos
          WHERE ${filtro} AND email IS NOT NULL AND trim(email) != '' AND unsubscribed_at IS NULL
            AND lower(trim(email)) NOT IN (SELECT email FROM campana_envios WHERE campana_id = ?)
          GROUP BY lower(trim(email))
          ORDER BY (SELECT COUNT(*) FROM campana_envios ce WHERE ce.email = lower(trim(contactos.email)) AND ce.error IS NULL), MIN(id)
          LIMIT ?`,
    args: [campana.id, limite],
  });

  const asunto = await conCupos(db, campana.asunto);
  const html = await conCupos(db, campana.html);
  const { errors } = await enviarLotes(
    rows.map(r => armarCorreo(r, asunto, html)),
    (ok, fallidos) => db.batch([
      ...ok.map(e => ({ sql: 'INSERT OR IGNORE INTO campana_envios (campana_id, email) VALUES (?,?)', args: [campana.id, e] })),
      ...fallidos.map(f => ({ sql: 'INSERT OR IGNORE INTO campana_envios (campana_id, email, error) VALUES (?,?,?)', args: [campana.id, f.email, f.error] })),
    ], 'write'),
  );

  const { rows: [{ total }] } = await db.execute({ sql: 'SELECT COUNT(*) AS total FROM campana_envios WHERE campana_id=? AND error IS NULL', args: [campana.id] });
  const { rows: [{ pendientes }] } = await db.execute({
    sql: `SELECT COUNT(DISTINCT lower(trim(email))) AS pendientes FROM contactos
          WHERE ${filtro} AND email IS NOT NULL AND trim(email) != '' AND unsubscribed_at IS NULL
            AND lower(trim(email)) NOT IN (SELECT email FROM campana_envios WHERE campana_id = ?)`,
    args: [campana.id],
  });
  await db.execute({
    sql: 'UPDATE campanas SET enviados=?, estado=? WHERE id=?',
    args: [Number(total), Number(pendientes) > 0 ? 'enviando' : 'enviado', campana.id],
  });
  return { enviados: rows.length - errors.length, errors, total: Number(total), pendientes: Number(pendientes) };
}

// Las tandas diarias salen a las 18:00 de Chile. Si el servidor estuvo caído a esa hora,
// se envían igual hasta las 22:00; más tarde, quedan para el día siguiente.
const ZONA = 'America/Santiago';
const HORA_TANDA = 18;
const HORA_LIMITE = 22;

// Si ahora estamos dentro de la ventana de envío, devuelve cuándo se abrió (UTC, formato SQLite); si no, null
export function inicioVentanaTanda(ahora = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: ZONA, hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).formatToParts(ahora).map(x => [x.type, Number(x.value)]));
  if (p.hour < HORA_TANDA || p.hour >= HORA_LIMITE) return null;
  const desde = new Date(ahora.getTime() - (((p.hour - HORA_TANDA) * 60 + p.minute) * 60 + p.second) * 1000 - ahora.getMilliseconds());
  return desde.toISOString().slice(0, 19).replace('T', ' ');
}

// Fecha de hoy en Chile, AAAA-MM-DD
export function hoyChile(ahora = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: ZONA, year: 'numeric', month: '2-digit', day: '2-digit' }).format(ahora);
}

// Campañas por tandas: una tanda al día, a las 18:00 de Chile, desde el día de inicio si tiene uno.
// Además deben haber pasado 12 h desde la anterior, para no mandar dos tandas seguidas a una misma campaña.
const PENDIENTE = "(ultima_tanda IS NULL OR (ultima_tanda < ? AND ultima_tanda <= datetime('now','-12 hours')))";

export async function revisarTandas() {
  if (!import.meta.env.RESEND_API_KEY) return;
  const desde = inicioVentanaTanda();
  if (!desde) return;
  const db = await initDb();
  await asegurarColumnaInicio(db);
  const { rows } = await db.execute({
    sql: `SELECT * FROM campanas WHERE estado='enviando' AND por_dia > 0 AND ${PENDIENTE} AND (inicio IS NULL OR inicio <= ?)`,
    args: [desde, hoyChile()],
  });
  for (const c of rows) {
    // Reservar la tanda antes de enviar, para que dos procesos no la manden dos veces
    const claim = await db.execute({
      sql: `UPDATE campanas SET ultima_tanda=datetime('now') WHERE id=? AND ${PENDIENTE}`,
      args: [c.id, desde],
    });
    if (claim.rowsAffected !== 1) continue;
    const r = await enviarTanda(db, c);
    console.log(`Newsletter #${c.id}: tanda de ${r.enviados} enviada (${r.total} en total, ${r.pendientes} pendientes, ${r.errors.length} errores)`);
  }
}
