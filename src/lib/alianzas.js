// Correos 1 a 1 a fundaciones y organizaciones de mujeres, para proponerles
// comprar cupos del retiro a precio preferencial y regalarlos.
// Los que tienen enviarEl salen solos a esa hora (los revisa el middleware cada 5 minutos),
// una sola vez. Solo se pone enviarEl a un correo que la usuaria aprobó.

export const ALIANZAS_FROM = 'Bernardita Mir · Luma Arte <contacto@lumaarte.com>';
export const ALIANZAS_REPLY_TO = 'contacto@lumaarte.com';
export const ALIANZAS_COPIA = 'contacto@lumaarte.com'; // copia oculta solo del primer correo, para tener registro en Zoho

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
    seguimientosEl: ['2026-12-23T08:30:00-03:00', '2026-12-29T08:30:00-03:00', '2027-01-05T08:30:00-03:00'], // 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, equipo de Mujeres Patagonia:', trato: 'ustedes', idea: 'regalar cupos a mujeres de su red' },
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
    seguimientosEl: ['2026-12-23T08:30:00-03:00', '2026-12-29T08:30:00-03:00', '2027-01-05T08:30:00-03:00'], // 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, Lorena:', trato: 'tu', idea: 'becar a algunas Fundadoras' },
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
  {
    clave: 'mujeres-por-un-lazo',
    organizacion: 'Mujeres por un Lazo',
    para: 'hola@mujeresporunlazo.org',
    enviarEl: '2026-12-22T08:30:00-03:00', // martes 22-dic 8:30 Chile, aprobado por la usuaria
    seguimientosEl: ['2026-12-24T08:30:00-03:00', '2026-12-30T08:30:00-03:00', '2027-01-06T08:30:00-03:00'], // 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, equipo de Mujeres por un Lazo:', trato: 'ustedes', idea: 'regalar cupos a mujeres de sus grupos de apoyo' },
    fuenteEmail: 'https://www.mujeresporunlazo.org/contacto',
    asunto: 'Un día de cuidado para las mujeres que acompañan: retiro en Frutillar, 23 de enero',
    html: plantilla({
      saludo: 'Hola, equipo de Mujeres por un Lazo:',
      foto: 'flor-blanca.jpg',
      alt: 'Flores blancas entre hojas verdes del bosque',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido: que la gente venga al sur no solo a mirarlo, sino a vivir algo que la cambie por dentro.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Pensé en ustedes porque las mujeres que acompañan viven el cáncer en el cuerpo y también en el ánimo, y muchas veces su vida gira en torno a controles y tratamientos. Este retiro les regala un día para habitar el cuerpo desde otro lugar, con movimiento suave, arte y agua tibia, y para compartir con otras mujeres en un círculo que sostiene: algo muy cercano al apoyo entre pares que ustedes ya cultivan.',
        'Por eso les propongo <strong>comprar un grupo de cupos a precio preferencial para regalarlos</strong> a mujeres de sus grupos de apoyo, por ejemplo a sobrevivientes o a quienes están cerrando su tratamiento. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos. Si alguna de ellas está en tratamiento, lo conversamos antes para que pueda vivir el día a su ritmo.',
        '¿Conversamos? Me encantaría contarles más por teléfono, cuando les acomode.',
      ],
    }),
  },
  {
    clave: 'yo-mujer',
    organizacion: 'Corporación Yo Mujer',
    para: 'yomujer@corporacionyomujer.cl',
    enviarEl: '2026-12-22T08:30:00-03:00', // martes 22-dic 8:30 Chile, aprobado por la usuaria
    seguimientosEl: ['2026-12-24T08:30:00-03:00', '2026-12-30T08:30:00-03:00', '2027-01-06T08:30:00-03:00'], // 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, equipo de Yo Mujer:', trato: 'ustedes', idea: 'regalar cupos a las mujeres de sus talleres' },
    fuenteEmail: 'https://corporacionyomujer.cl/contacto/',
    asunto: 'Un regalo para las mujeres que acompaña Yo Mujer: retiro en Frutillar',
    html: plantilla({
      saludo: 'Hola, equipo de Corporación Yo Mujer:',
      foto: 'flor-blanca.jpg',
      alt: 'Flores blancas entre hojas verdes del bosque',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido: que la gente venga al sur no solo a mirarlo, sino a vivir algo que la cambie por dentro.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Pensé en ustedes porque llevan más de 25 años acompañando emocionalmente a mujeres con cáncer de mama y a sus familias. Este retiro trabaja lo emocional desde el cuerpo y en comunidad, y puede ser un complemento cálido a sus talleres: un día fuera de la rutina de tratamientos, en la naturaleza del sur, para volver a sentirse bien en el propio cuerpo.',
        'Por eso les propongo <strong>comprar un grupo de cupos a precio preferencial para regalarlos</strong> a pacientes de sus talleres, o a mujeres que terminaron su tratamiento como cierre de ese proceso. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos. Si alguna de ellas está en tratamiento, lo conversamos antes para que pueda vivir el día a su ritmo.',
        '¿Conversamos? Me encantaría contarles más por teléfono, cuando les acomode.',
      ],
    }),
  },
  {
    clave: 'mujeres-siglo-21',
    organizacion: 'Corporación Mujeres Siglo XXI',
    para: 'mujeressiglo21loshualles@gmail.com',
    enviarEl: '2026-12-23T08:30:00-03:00', // miércoles 23-dic 8:30 Chile, aprobado por la usuaria
    seguimientosEl: ['2026-12-28T08:30:00-03:00', '2027-01-04T08:30:00-03:00', '2027-01-11T08:30:00-03:00'], // 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, equipo de Mujeres Siglo XXI:', trato: 'ustedes', idea: 'regalar cupos a las mujeres que acompañan' },
    fuenteEmail: 'https://mujeressiglo21.cl/contactanos/',
    asunto: 'Un día de cuidado para las mujeres de Osorno: retiro en Frutillar, 23 de enero',
    html: plantilla({
      saludo: 'Hola, equipo de Mujeres Siglo XXI:',
      foto: 'yurt-bosque.jpg',
      alt: 'Yurt entre los árboles del bosque del sur, donde se hace el retiro',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido: que la gente venga al sur no solo a mirarlo, sino a vivir algo que la cambie por dentro.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Pensé en ustedes porque trabajan día a día por la autonomía de las mujeres de Osorno y acompañan procesos muy duros. Muchas de las mujeres que llegan a ustedes cargan mucho y casi nunca tienen un espacio para sí mismas. Este retiro es un día de cuidado, en un círculo seguro de mujeres y a menos de una hora de Osorno, para respirar, volver al cuerpo y llevarse a casa un recuerdo de su propia fuerza.',
        'Por eso les propongo <strong>comprar un grupo de cupos a precio preferencial para regalarlos</strong> a mujeres que acompañan, o a las mujeres de su propio equipo, que también sostienen mucho. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos.',
        '¿Conversamos? Me encantaría contarles más por teléfono, cuando les acomode.',
      ],
    }),
  },
  {
    clave: 'valientes',
    organizacion: 'Corporación Valientes',
    para: 'corporacionvalientes@gmail.com',
    enviarEl: '2026-12-23T08:30:00-03:00', // miércoles 23-dic 8:30 Chile, aprobado por la usuaria
    seguimientosEl: ['2026-12-28T08:30:00-03:00', '2027-01-04T08:30:00-03:00', '2027-01-11T08:30:00-03:00'], // 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, equipo de Valientes:', trato: 'ustedes', idea: 'regalar cupos a las mujeres que acompañan' },
    fuenteEmail: 'https://corporacionvalientes.cl/contacto/',
    asunto: 'Un día para habitar el cuerpo con suavidad: retiro de mujeres en Frutillar',
    html: plantilla({
      saludo: 'Hola, equipo de Corporación Valientes:',
      foto: 'flor-blanca.jpg',
      alt: 'Flores blancas entre hojas verdes del bosque',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido: que la gente venga al sur no solo a mirarlo, sino a vivir algo que la cambie por dentro.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Pensé en ustedes porque acompañan a mujeres con cáncer de mama metastásico y ginecológico, y porque creen, como nosotras, que el cuidado también es parte del tratamiento. Este retiro les regala un día para habitar el cuerpo con suavidad, con arte, agua tibia y un círculo de mujeres que sostiene, en medio de la naturaleza del sur.',
        'Por eso les propongo <strong>comprar un grupo de cupos a precio preferencial para regalarlos</strong> a mujeres que acompañan o a sus voluntarias. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos. Si alguna de ellas está en tratamiento, lo conversamos antes para que pueda vivir el día a su ritmo.',
        '¿Conversamos? Me encantaría contarles más por teléfono, cuando les acomode.',
      ],
    }),
  },
  {
    clave: 'comunidadmujer',
    organizacion: 'ComunidadMujer',
    para: 'hola@comunidadmujer.cl',
    enviarEl: '2026-12-23T08:30:00-03:00', // miércoles 23-dic 8:30 Chile, aprobado por la usuaria
    seguimientosEl: ['2026-12-28T08:30:00-03:00', '2027-01-04T08:30:00-03:00', '2027-01-11T08:30:00-03:00'], // 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, equipo de ComunidadMujer:', trato: 'ustedes', idea: 'regalar cupos a lideresas o cuidadoras de su red' },
    fuenteEmail: 'https://www.comunidadmujer.cl/',
    asunto: 'Las que cuidan también necesitan cuidado: retiro de mujeres en Frutillar',
    html: plantilla({
      saludo: 'Hola, equipo de ComunidadMujer:',
      foto: 'circulo.jpg',
      alt: 'Círculo de mujeres sentadas en el suelo de madera alrededor de un altar',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido: que la gente venga al sur no solo a mirarlo, sino a vivir algo que la cambie por dentro.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Pensé en ustedes por su trabajo en cuidados: las mujeres que cuidan a otros son las que menos espacio tienen para cuidarse a sí mismas. Este retiro es justamente ese espacio, un día entero para bajar el ritmo, volver al cuerpo y compartir con otras mujeres, en la naturaleza del sur.',
        'Por eso les propongo <strong>comprar un grupo de cupos a precio preferencial para regalarlos</strong>, por ejemplo a lideresas de las iniciativas comunitarias que apoyan con el Fondo Mujeres por la Equidad, sobre todo a las del sur, o a mujeres cuidadoras. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos.',
        '¿Conversamos? Me encantaría contarles más por teléfono, cuando les acomode.',
      ],
    }),
  },
  {
    clave: 'mujeres-del-pacifico',
    organizacion: 'Mujeres del Pacífico',
    para: 'info@mujeresdelpacifico.org',
    enviarEl: '2026-12-23T13:30:00-03:00', // tercera ronda: hoy mismo, aprobado por la usuaria
    seguimientosEl: ['2026-12-28T08:30:00-03:00', '2027-01-04T08:30:00-03:00', '2027-01-11T08:30:00-03:00'], // el 25 es Navidad: primer seguimiento el lunes 28 · 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, equipo de Mujeres del Pacífico:', trato: 'ustedes', idea: 'regalar cupos a emprendedoras de su comunidad' },
    fuenteEmail: 'https://www.mujeresdelpacifico.org/nosotros-2/',
    asunto: 'Un regalo para emprendedoras de su comunidad: retiro de mujeres en Frutillar',
    html: plantilla({
      saludo: 'Hola, equipo de Mujeres del Pacífico:',
      foto: 'circulo.jpg',
      alt: 'Círculo de mujeres sentadas en el suelo de madera alrededor de un altar',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido: que la gente venga al sur no solo a mirarlo, sino a vivir algo que la cambie por dentro.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Pensé en ustedes porque impulsan y conectan a miles de emprendedoras, y sé lo que cuesta sostener un negocio: lo primero que se suelta es el tiempo para una misma. Este retiro les devuelve un día entero de pausa y de cuerpo, en comunidad con otras mujeres y en la naturaleza del sur, para volver con claridad y energía a lo que están construyendo.',
        'Por eso les propongo <strong>comprar un grupo de cupos a precio preferencial para regalarlos</strong> a emprendedoras de su comunidad, como premio, beca o reconocimiento. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos.',
        '¿Conversamos? Me encantaría contarles más por teléfono, cuando les acomode.',
      ],
    }),
  },
  {
    clave: 'mujeres-empresarias',
    organizacion: 'Mujeres Empresarias',
    para: 'contacto@me.cl',
    enviarEl: '2026-12-23T13:30:00-03:00', // tercera ronda: hoy mismo, aprobado por la usuaria
    seguimientosEl: ['2026-12-28T08:30:00-03:00', '2027-01-04T08:30:00-03:00', '2027-01-11T08:30:00-03:00'], // el 25 es Navidad: primer seguimiento el lunes 28 · 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, equipo de Mujeres Empresarias:', trato: 'ustedes', idea: 'regalar cupos a mujeres de sus programas' },
    fuenteEmail: 'https://me.cl/',
    asunto: 'Un día de pausa para mujeres que lideran: retiro en Frutillar, 23 de enero',
    html: plantilla({
      saludo: 'Hola, equipo de Mujeres Empresarias:',
      foto: 'yurt-bosque.jpg',
      alt: 'Yurt entre los árboles del bosque del sur, donde se hace el retiro',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido: que la gente venga al sur no solo a mirarlo, sino a vivir algo que la cambie por dentro.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Pensé en ustedes porque llevan 25 años acompañando a mujeres que lideran empresas, equipos y proyectos, y que casi nunca se dan un día solo para ellas. Este retiro es esa pausa: bajar el ritmo, volver al cuerpo y compartir con otras mujeres en la naturaleza del sur, para liderar desde un lugar más sereno.',
        'Por eso les propongo <strong>comprar un grupo de cupos a precio preferencial para regalarlos</strong> a mujeres de sus programas o de su comunidad, por ejemplo como reconocimiento a algunas de sus 100 Mujeres Líderes del sur. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos.',
        '¿Conversamos? Me encantaría contarles más por teléfono, cuando les acomode.',
      ],
    }),
  },
  {
    clave: 'camara-puerto-montt',
    organizacion: 'Comité de la Mujer, Cámara de Comercio de Puerto Montt',
    para: 'contacto@camarapuertomontt.cl',
    enviarEl: '2026-12-23T13:30:00-03:00', // tercera ronda: hoy mismo, aprobado por la usuaria
    seguimientosEl: ['2026-12-28T08:30:00-03:00', '2027-01-04T08:30:00-03:00', '2027-01-11T08:30:00-03:00'], // el 25 es Navidad: primer seguimiento el lunes 28 · 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, equipo del Comité de la Mujer:', trato: 'ustedes', idea: 'regalar cupos a empresarias del Comité' },
    fuenteEmail: 'https://www.camarapuertomontt.cl/contacto/',
    asunto: 'Para el Comité de la Mujer: retiro de mujeres en Frutillar, 23 de enero',
    html: plantilla({
      saludo: 'Hola, Margarita y equipo del Comité de la Mujer de la Cámara de Comercio:',
      foto: 'yurt-bosque.jpg',
      alt: 'Yurt entre los árboles del bosque del sur, donde se hace el retiro',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido: que la gente venga al sur no solo a mirarlo, sino a vivir algo que la cambie por dentro.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Pensé en ustedes porque el Comité nació este año para reunir y fortalecer a las mujeres que emprenden y lideran en Puerto Montt, y este retiro se hace a menos de una hora de ahí. Es un día para que empresarias de la región se den una pausa, vuelvan al cuerpo y se conecten entre ellas desde un lugar distinto al de las reuniones de trabajo.',
        'Por eso les propongo <strong>comprar un grupo de cupos a precio preferencial para regalarlos</strong> a empresarias del Comité, o hacer del retiro una actividad del Comité con un grupo de cupos reservados. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos.',
        '¿Conversamos? Me encantaría contarles más por teléfono, cuando les acomode.',
      ],
    }),
  },
  {
    clave: 'chilemujeres',
    organizacion: 'Fundación ChileMujeres',
    para: 'contacto@chilemujeres.cl',
    enviarEl: '2026-12-23T13:30:00-03:00', // tercera ronda: hoy mismo, aprobado por la usuaria
    seguimientosEl: ['2026-12-28T08:30:00-03:00', '2027-01-04T08:30:00-03:00', '2027-01-11T08:30:00-03:00'], // el 25 es Navidad: primer seguimiento el lunes 28 · 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, equipo de ChileMujeres:', trato: 'ustedes', idea: 'regalar cupos a mujeres de sus programas' },
    fuenteEmail: 'https://www.chilemujeres.cl/',
    asunto: 'Un beneficio de bienestar para mujeres trabajadoras: retiro en Frutillar',
    html: plantilla({
      saludo: 'Hola, equipo de Fundación ChileMujeres:',
      foto: 'circulo.jpg',
      alt: 'Círculo de mujeres sentadas en el suelo de madera alrededor de un altar',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido: que la gente venga al sur no solo a mirarlo, sino a vivir algo que la cambie por dentro.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Pensé en ustedes porque trabajan por las oportunidades laborales de las mujeres y junto a empresas que quieren cuidar a sus colaboradoras. Muchas mujeres trabajadoras sostienen su trabajo, su casa y los cuidados, y casi nunca se regalan un día para ellas. Este retiro es justamente eso, en comunidad y en la naturaleza del sur.',
        'Por eso les propongo <strong>comprar un grupo de cupos a precio preferencial para regalarlos</strong> a mujeres de sus programas, o de proponerlo a las empresas con que trabajan como un beneficio de bienestar para sus colaboradoras. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos.',
        '¿Conversamos? Me encantaría contarles más por teléfono, cuando les acomode.',
      ],
    }),
  },
  {
    clave: 'cholchol',
    organizacion: 'Fundación Chol-Chol',
    para: 'info@cholchol.org',
    enviarEl: '2026-12-23T13:30:00-03:00', // tercera ronda: hoy mismo, aprobado por la usuaria
    seguimientosEl: ['2026-12-28T08:30:00-03:00', '2027-01-04T08:30:00-03:00', '2027-01-11T08:30:00-03:00'], // el 25 es Navidad: primer seguimiento el lunes 28 · 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, equipo de Chol-Chol:', trato: 'ustedes', idea: 'regalar cupos a las artesanas con que trabajan' },
    fuenteEmail: 'https://www.cholchol.org/',
    asunto: 'Un día de cuidado para las artesanas: retiro de mujeres en Frutillar',
    html: plantilla({
      saludo: 'Hola, equipo de Fundación Chol-Chol:',
      foto: 'yurt-bosque.jpg',
      alt: 'Yurt entre los árboles del bosque del sur, donde se hace el retiro',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido: que la gente venga al sur no solo a mirarlo, sino a vivir algo que la cambie por dentro.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Pensé en ustedes porque acompañan a artesanas y tejedoras mapuche de La Araucanía, mujeres que crean con las manos y sostienen a sus familias y su cultura. Este retiro tiene mucho de eso: círculo de mujeres, cuerpo y arte terapia, en la naturaleza del sur. Sería un regalo hermoso para mujeres que casi nunca tienen un día solo para ellas.',
        'Por eso les propongo <strong>comprar un grupo de cupos a precio preferencial para regalarlos</strong> a artesanas y tejedoras con las que trabajan. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos.',
        '¿Conversamos? Me encantaría contarles más por teléfono, cuando les acomode.',
      ],
    }),
  },
  {
    clave: 'mujer-levantate',
    organizacion: 'Fundación Mujer Levántate',
    para: 'contacto@mujerlevantate.cl',
    enviarEl: '2026-12-23T13:30:00-03:00', // tercera ronda: hoy mismo, aprobado por la usuaria
    seguimientosEl: ['2026-12-28T08:30:00-03:00', '2027-01-04T08:30:00-03:00', '2027-01-11T08:30:00-03:00'], // el 25 es Navidad: primer seguimiento el lunes 28 · 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, equipo de Mujer Levántate:', trato: 'ustedes', idea: 'regalar cupos a mujeres de su programa' },
    fuenteEmail: 'https://www.mujerlevantate.cl/',
    asunto: 'Un día para volver a empezar: retiro de mujeres en Frutillar',
    html: plantilla({
      saludo: 'Hola, equipo de Fundación Mujer Levántate:',
      foto: 'flor-blanca.jpg',
      alt: 'Flores blancas entre hojas verdes del bosque',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido: que la gente venga al sur no solo a mirarlo, sino a vivir algo que la cambie por dentro.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Pensé en ustedes porque acompañan a mujeres que están volviendo a empezar después de la cárcel, un camino que pide mucha fuerza. Este retiro les regala un día de cuidado, en un círculo de mujeres que no juzga, con cuerpo, arte y la naturaleza del sur, para reconectar con su propio valor y llevarse un recuerdo de lo que quieren para su vida.',
        'Por eso les propongo <strong>comprar un grupo de cupos a precio preferencial para regalarlos</strong> a mujeres de su programa de acompañamiento, como reconocimiento a su proceso. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos.',
        '¿Conversamos? Me encantaría contarles más por teléfono, cuando les acomode.',
      ],
    }),
  },
  {
    clave: 'fundacion-care',
    organizacion: 'Fundación CARE',
    para: 'contacto@fundacioncare.cl',
    enviarEl: '2026-12-23T13:30:00-03:00', // tercera ronda: hoy mismo, aprobado por la usuaria
    seguimientosEl: ['2026-12-28T08:30:00-03:00', '2027-01-04T08:30:00-03:00', '2027-01-11T08:30:00-03:00'], // el 25 es Navidad: primer seguimiento el lunes 28 · 3 seguimientos; si responde, poner detener: true
    detener: false,
    seguimiento: { saludo: 'Hola de nuevo, equipo de Fundación CARE:', trato: 'ustedes', idea: 'regalar cupos a pacientes o cuidadoras' },
    fuenteEmail: 'https://www.fundacioncare.cl/contactanos/',
    asunto: 'Un día de cuidado para pacientes y cuidadoras: retiro de mujeres en Frutillar',
    html: plantilla({
      saludo: 'Hola, equipo de Fundación CARE:',
      foto: 'flor-blanca.jpg',
      alt: 'Flores blancas entre hojas verdes del bosque',
      parrafos: [
        'Soy Bernardita Mir, fundadora de Luma Arte, una empresa que busca impulsar viajes con sentido: que la gente venga al sur no solo a mirarlo, sino a vivir algo que la cambie por dentro.',
        `El <strong>sábado 23 de enero</strong> hacemos nuestro primer <strong>Retiro de mujeres en Frutillar</strong>. ${RETIRO}`,
        'Pensé en ustedes porque acompañan a pacientes con cáncer y a sus familias, y porque saben que el cáncer también se vive en el ánimo, el de quien lo tiene y el de quien cuida. Este retiro les regala a esas mujeres un día para habitar el cuerpo con suavidad, con arte, agua tibia y un círculo que sostiene, en la naturaleza del sur.',
        'Por eso les propongo <strong>comprar un grupo de cupos a precio preferencial para regalarlos</strong> a pacientes, sobrevivientes o mujeres que acompañan a un familiar con cáncer. Para grupos de 3 cupos o más, el valor sería de <strong>$98.000 por cupo</strong> (el valor normal va de $115.000 a $150.000). Quedan {cupos} cupos. Si alguna de ellas está en tratamiento, lo conversamos antes para que pueda vivir el día a su ritmo.',
        '¿Conversamos? Me encantaría contarles más por teléfono, cuando les acomode.',
      ],
    }),
  },
];

// Tres seguimientos cortitos, como respuesta al primer correo. Sin foto y sin copia oculta,
// para que se lean como un correo personal. Cada uno sale solo si el anterior ya salió y si la
// organización no respondió (detener: true). Si no responden ninguno, la cadena termina sola.
const TEL = '<a href="tel:+56982243411" style="color:#211f18">+56 9 8224 3411</a>';
const WEB = `<a href="${LANDING}" style="color:#54582f">lumaarte.com/experiencias</a>`;

export function seguimientoDe(a, n = 1) {
  const { saludo, trato, idea } = a.seguimiento;
  const tu = trato === 'tu';
  const textos = {
    1: [
      saludo,
      `¿${tu ? 'Alcanzaste' : 'Alcanzaron'} a leer mi propuesta del retiro de mujeres en Frutillar, el sábado 23 de enero? Si ${tu ? 'te' : 'les'} resuena la idea de ${idea}, ${tu ? 'llámame' : 'llámenme'} y lo conversamos: ${TEL}.`,
      `Quedan {cupos} cupos. Aquí ${tu ? 'puedes' : 'pueden'} ver el retiro: ${WEB}`,
    ],
    2: [
      saludo,
      `${tu ? 'Te' : 'Les'} escribo otra vez por si mi correo se perdió entre las fiestas. La idea es simple: ${idea} para el retiro del sábado 23 de enero en Frutillar, a $98.000 por cupo desde 3 cupos.`,
      `Si ${tu ? 'te interesa' : 'les interesa'}, ${tu ? 'llámame' : 'llámenme'}: ${TEL}. Todo el detalle está en ${WEB}`,
    ],
    3: [
      saludo.replace('Hola de nuevo, ', 'Hola, '),
      `Este es mi último correo sobre el retiro, para no llenar${tu ? 'te' : 'les'} la bandeja. Quedan {cupos} cupos para el sábado 23 de enero en Frutillar.`,
      `Si más adelante ${tu ? 'quieres' : 'quieren'} conversar sobre ${idea}, en este retiro o en uno próximo, mi número es ${TEL}. ¡Lindo comienzo de año!`,
    ],
  };
  const html = `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#fdfcf8">
<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#211f18;padding:28px 24px">
  ${textos[n].map(p => `<p style="${P}">${p}</p>`).join('\n  ')}
  <p style="font-size:16px;line-height:1.75;margin:0">Un abrazo,<br><em>Berni</em><br><span style="font-size:14px;color:rgba(33,31,24,.7)">Bernardita Mir · Luma Arte</span></p>
</div>
</body></html>`;
  // La clave del primero se mantiene como ':seguimiento' (puede haber salido ya con ese nombre)
  const clave = n === 1 ? `${a.clave}:seguimiento` : `${a.clave}:seguimiento${n}`;
  return { clave, organizacion: a.organizacion, para: a.para, asunto: `Re: ${a.asunto}`, html, copia: false };
}

export function alianzaPorClave(clave) {
  return ALIANZAS.find(a => a.clave === clave) ?? null;
}
