import { isAuthenticated } from '../../../lib/auth.js';
import { initDb } from '../../../lib/db.js';
import { alianzaPorClave } from '../../../lib/alianzas.js';
import { enviarAlianza } from '../../../lib/alianzasEnvio.js';
export const prerender = false;

// Envío manual desde /admin/alianzas (prueba a contacto@ o envío real, una sola vez).
// Los correos con enviarEl salen solos, sin pasar por aquí.
export async function POST({ request, redirect }) {
  if (!isAuthenticated(request)) return redirect('/admin/login');
  const form = await request.formData();
  const clave = String(form.get('clave') || '');
  const modo = form.get('modo') === 'real' ? 'real' : 'prueba';
  const a = alianzaPorClave(clave);
  if (!a) return redirect('/admin/alianzas?error=desconocida');

  const db = await initDb();
  const r = await enviarAlianza(db, a, modo);
  return redirect(r.ok ? `/admin/alianzas?ok=${modo}#${clave}` : `/admin/alianzas?error=${r.error}#${clave}`);
}
