import { initDb } from './db.js';
import { conCupos } from './newsletter.js';
import { ALIANZAS, ALIANZAS_FROM, ALIANZAS_REPLY_TO, ALIANZAS_COPIA, seguimientoDe } from './alianzas.js';

// Reserva el envío real con un índice único: aunque dos procesos lo intenten, sale una sola vez.
async function asegurarIndice(db) {
  await db.execute(`CREATE UNIQUE INDEX IF NOT EXISTS alianzas_envio_real_unico ON alianzas_envios(clave) WHERE modo = 'real'`);
}

// Envía un correo de alianza. modo 'prueba' va a contacto@lumaarte.com; modo 'real' va a la
// organización (con copia oculta a contacto@ salvo que a.copia sea false), y nunca dos veces. Devuelve { ok, error }.
export async function enviarAlianza(db, a, modo) {
  const apiKey = import.meta.env.RESEND_API_KEY;
  if (!apiKey) return { ok: false, error: 'no_api_key' };
  await asegurarIndice(db);

  const para = modo === 'real' ? a.para : ALIANZAS_COPIA;
  let filaId = null;
  if (modo === 'real') {
    try {
      const r = await db.execute({
        sql: 'INSERT INTO alianzas_envios (clave, para, modo) VALUES (?,?,?)',
        args: [a.clave, para, 'real'],
      });
      filaId = Number(r.lastInsertRowid);
    } catch (e) {
      if (/UNIQUE/i.test(String(e))) return { ok: false, error: 'ya_enviado' };
      throw e;
    }
  }

  const payload = {
    from: ALIANZAS_FROM,
    to: [para],
    reply_to: ALIANZAS_REPLY_TO,
    subject: modo === 'real' ? a.asunto : `[Prueba] ${a.asunto}`,
    html: await conCupos(db, a.html),
    ...(modo === 'real' && a.copia !== false ? { bcc: [ALIANZAS_COPIA] } : {}),
  };

  let resendId = null;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    resendId = (await res.json())?.id ?? null;
  } catch (e) {
    console.error(`Alianza ${a.clave} (${modo}) no se envió:`, e);
    // Se libera la reserva para que se reintente en la próxima revisión
    if (filaId) await db.execute({ sql: 'DELETE FROM alianzas_envios WHERE id = ?', args: [filaId] });
    return { ok: false, error: 'resend' };
  }

  if (filaId) {
    await db.execute({ sql: 'UPDATE alianzas_envios SET resend_id = ? WHERE id = ?', args: [resendId, filaId] });
  } else {
    await db.execute({
      sql: 'INSERT INTO alianzas_envios (clave, para, modo, resend_id) VALUES (?,?,?,?)',
      args: [a.clave, para, modo, resendId],
    });
  }
  console.log(`Alianza ${a.clave} (${modo}) enviada a ${para}`);
  return { ok: true };
}

// Lo llama el middleware cada 5 minutos: manda los correos programados cuya hora ya llegó,
// y los seguimientos: el n solo sale si el anterior ya salió y la organización no respondió.
export async function revisarAlianzas(ahora = new Date()) {
  const vence = iso => iso && new Date(iso) <= ahora;
  const vencidas = ALIANZAS.filter(a => vence(a.enviarEl));
  const conSeguimiento = ALIANZAS.filter(a => a.seguimiento && !a.detener && (a.seguimientosEl ?? []).some(vence));
  if (!vencidas.length && !conSeguimiento.length) return;
  const db = await initDb();
  await asegurarIndice(db);
  const { rows } = await db.execute(`SELECT clave FROM alianzas_envios WHERE modo = 'real'`);
  const enviadas = new Set(rows.map(r => r.clave));
  for (const a of vencidas) {
    if (!enviadas.has(a.clave)) await enviarAlianza(db, a, 'real');
  }
  for (const a of conSeguimiento) {
    let anterior = a.clave;
    for (const [i, iso] of a.seguimientosEl.entries()) {
      const s = seguimientoDe(a, i + 1);
      if (!enviadas.has(s.clave)) {
        // Uno por vez: si toca este y el anterior ya salió, se envía; si no, se espera
        if (vence(iso) && enviadas.has(anterior)) await enviarAlianza(db, s, 'real');
        break;
      }
      anterior = s.clave;
    }
  }
}
