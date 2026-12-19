import { initDb } from '../../../lib/db.js';
import { isAuthenticated } from '../../../lib/auth.js';
import { AUDIENCIAS, armarCorreo, enviarUno, enviarTanda, conCupos, asegurarColumnaInicio, hoyChile } from '../../../lib/newsletter.js';
export const prerender = false;

const TEST_EMAIL = 'bernimirf@gmail.com';
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });

export async function POST({ request }) {
  if (!isAuthenticated(request)) return json({ ok: false, error: 'unauthorized' }, 401);

  const { test, asunto, html, campanaId, audiencia = 'suscriptores', porDia = 0, programar = false, inicio = null } = await request.json();
  if (!import.meta.env.RESEND_API_KEY) return json({ ok: false, error: 'RESEND_API_KEY no configurado' }, 500);

  const db = await initDb();

  if (test) {
    // Enviar solo a bernimirf@gmail.com, personalizado con su nombre en la base
    const { rows } = await db.execute({ sql: 'SELECT nombre FROM contactos WHERE lower(email)=? LIMIT 1', args: [TEST_EMAIL] });
    const correo = armarCorreo({ email: TEST_EMAIL, nombre: rows[0]?.nombre ?? 'Berni' }, await conCupos(db, asunto), await conCupos(db, html), '[PRUEBA] ');
    const err = await enviarUno(correo);
    return json({ ok: !err, error: err?.message });
  }

  if (!AUDIENCIAS[audiencia]) return json({ ok: false, error: 'audiencia inválida' }, 422);
  if (!campanaId) return json({ ok: false, error: 'guarda la campaña antes de enviarla' }, 422);

  // Reservar la campaña: solo se puede lanzar una vez (las tandas siguientes las envía el servidor a las 18:00).
  // Con programar, no se envía nada ahora: la primera tanda sale a las 18:00, desde el día de inicio si se indica.
  const por_dia = Math.max(0, Math.floor(Number(porDia) || 0));
  const programada = Boolean(programar) && por_dia > 0;
  const fechaInicio = programada && /^\d{4}-\d{2}-\d{2}$/.test(String(inicio ?? '')) ? String(inicio) : null;
  if (fechaInicio && fechaInicio < hoyChile()) return json({ ok: false, error: 'la fecha de inicio ya pasó' }, 422);
  await asegurarColumnaInicio(db);
  const claim = await db.execute({
    sql: `UPDATE campanas SET asunto=?, html=?, audiencia=?, por_dia=?, inicio=?, estado='enviando', ultima_tanda=${programada ? 'NULL' : "datetime('now')"} WHERE id=? AND estado NOT IN ('enviando','enviado','pausado')`,
    args: [asunto, html, audiencia, por_dia, fechaInicio, campanaId],
  });
  if (claim.rowsAffected !== 1) return json({ ok: false, error: 'Esta campaña ya fue enviada o está en envío diario.' }, 409);
  if (programada) return json({ ok: true, programada: true, inicio: fechaInicio, enviados: 0 });

  const { rows: [campana] } = await db.execute({ sql: 'SELECT * FROM campanas WHERE id=?', args: [campanaId] });
  const r = await enviarTanda(db, campana);
  return json({ ok: true, ...r });
}
