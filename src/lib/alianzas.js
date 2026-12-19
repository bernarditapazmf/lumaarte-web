// Correos 1 a 1 a fundaciones y organizaciones de mujeres, para proponerles
// comprar cupos del retiro a precio preferencial y regalarlos.
// Los que tienen enviarEl salen solos a esa hora (los revisa el middleware cada 5 minutos),
// una sola vez. Solo se pone enviarEl a un correo que la usuaria aprobó.

export const ALIANZAS_FROM = 'Bernardita Mir · Luma Arte <contacto@lumaarte.com>';
export const ALIANZAS_REPLY_TO = 'contacto@lumaarte.com';
export const ALIANZAS_COPIA = 'contacto@lumaarte.com'; // copia oculta, para tener registro en Zoho

const IMG = 'https://www.lumaarte.com/img/retiro/mailing/';
const LANDING = 'https://www.lumaarte.com/experiencias/retiro-de-mujeres-frutillar-2027';
const P = 'font-size:16px;line-height:1.75;color:rgba(33,31,24,.85);margin:0 0 16px';

const RETIRO = 'Es un día completo para volver al cuerpo: círculo de mujeres, movimiento somático y Alba Emoting, '
  + 'almuerzo, arte terapia (cada una se lleva su propio tesoro) y un cierre en biopiscinas a 36–40 °C. '
  + 'Lo facilitamos Andrea Ortúzar y yo, y desde que se inscriben reciben prácticas de preparación por WhatsApp.';

function plantilla({ saludo, foto, alt, parrafos }) {
  const cuerpo = parrafos.map(p => `<p style="${P}">${p}</p>`).join('\n    ');
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Retiro de mujeres Luma Arte</title></head>
<body style="margin:0;background:#f3f1ea">
<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#211f18;background:#fdfcf8">
  <img src="${IMG}${foto}" alt="${alt}" width="560" style="display:block;width:100%;max-width:560px;height:auto;border:0">
  <div style="padding:36px 28px 40px">
    <p style="font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:#54582f;margin:0 0 22px">Luma Arte · Retiro de mujeres · Frutillar</p>
    <p style="${P}">${saludo}</p>
    ${cuerpo}
    <div style="border-top:1px solid rgba(33,31,24,.15);border-bottom:1px solid rgba(33,31,24,.15);padding:16px 0;margin:24px 0">
      <p style="margin:0 0 6px;font-size:15px"><strong>Cuándo:</strong> sábado 23 de enero de 2027, desde las 10:00</p>
      <p style="margin:0 0 6px;font-size:15px"><strong>Dónde:</strong> Frutillar, Región de Los Lagos</p>
      <p style="margin:0;font-size:15px"><strong>Más info:</strong> <a href="${LANDING}" style="color:#54582f">lumaarte.com/experiencias</a></p>
    </div>
    <p style="font-size:16px;line-height:1.75;margin:0">Con cariño,<br><em>Bernardita Mir</em><br><span style="font-size:14px;color:rgba(33,31,24,.7)">Fundadora de Luma Arte · <a href="tel:+56982243411" style="color:rgba(33,31,24,.7);text-decoration:none">+56 9 8224 3411</a></span></p>
    <p style="font-size:13px;line-height:1.7;color:rgba(33,31,24,.6);margin:12px 0 0"><a href="https://www.lumaarte.com" style="color:#54582f">lumaarte.com</a> · <a href="https://www.instagram.com/lumaartechile" style="color:#54582f">@lumaartechile</a> · <a href="https://www.instagram.com/bernarditamirf" style="color:#54582f">@bernarditamirf</a></p>
  </div>
</div>
</body></html>`;
}

export const ALIANZAS = [
  {
    clave: 'mujeres-patagonia',
    organizacion: 'Mujeres Patagonia',
    para: 'somos@mujerespatagonia.cl',
    enviarEl: '2026-12-21T08:30:00-03:00', // lunes 21-dic 8:30 Chile, aprobado por la usuaria
    fuenteEmail: 'https://mujerespatagonia.cl/',
    asunto: 'Un regalo para mujeres de la red: retiro en Frutillar el 23 de enero',
    html: plantilla({
      saludo: 'Hola, equipo de Mujeres Patagonia:',
      foto: 'yurt-bosque.jpg',
      alt: 'Yurt entre los árboles del bosque del sur, donde se hace el retiro',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido: que la gente venga al sur no solo a mirarlo, sino a vivir algo que la cambie por dentro.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Pensé en ustedes porque las mujeres de su red sostienen proyectos, equipos y comunidades aquí en el sur, y casi nunca se regalan un día solo para ellas. Este retiro es esa pausa: bajar el ritmo, conectar con otras mujeres del territorio y volver a casa con más claridad.',
        'Por eso les propongo <strong>comprar un grupo de cupos a precio preferencial para regalarlos</strong> a mujeres de su comunidad, como reconocimiento, como sorteo en su próximo encuentro o como un gesto de la red. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos.',
        '¿Conversamos? Me encantaría contarles más por teléfono, cuando les acomode.',
      ],
    }),
  },
  {
    clave: 'fundadoras',
    organizacion: 'Fundadoras',
    para: 'hola@fundadoras.com',
    enviarEl: '2026-12-21T08:30:00-03:00', // lunes 21-dic 8:30 Chile, aprobado por la usuaria
    fuenteEmail: 'https://fundadoras.com/contacto',
    asunto: 'Una beca de bienestar para tus Fundadoras: retiro de mujeres en Frutillar',
    html: plantilla({
      saludo: 'Hola, Lorena:',
      foto: 'circulo.jpg',
      alt: 'Círculo de mujeres sentadas en el suelo de madera alrededor de un altar',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido. Me resuena mucho que en Fundadoras el <strong>bienestar</strong> sea un pilar del liderazgo, igual que la estrategia.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Las emprendedoras sostienen su negocio, su equipo y muchas veces su casa, y lo primero que sueltan es el tiempo para ellas. Este retiro les devuelve un día entero de pausa y de cuerpo, en comunidad con otras mujeres: el mismo aprendizaje experiencial que ustedes promueven, pero en medio de la naturaleza del sur.',
        'Te propongo que Fundadoras <strong>compre un grupo de cupos a precio preferencial para regalarlos</strong> como becas o premios a alumnas destacadas, por ejemplo a Fundadoras del sur o a quienes tuvieron un año especialmente intenso. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos.',
        '¿Te parece que lo conversemos? Me encantaría llamarte y contarte más, cuando te acomode.',
      ],
    }),
  },
];

export function alianzaPorClave(clave) {
  return ALIANZAS.find(a => a.clave === clave) ?? null;
}
