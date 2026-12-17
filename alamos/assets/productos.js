/* Catálogo compartido por los 3 prototipos de Mueblería Álamos.
   Fuente: catálogo de WhatsApp Business del cliente (dic 2026).
   OJO: el catálogo del cliente NO tiene precios. Los precios de abajo son de
   REFERENCIA para el prototipo y se deben confirmar con el cliente. */
window.ALAMOS = {
  marca: {
    nombre: "Mueblería Álamos",
    grupo: "Grupo A&F",
    lema: "Expertos en salas de lujo, diseños personalizados para cada cliente.",
    whatsapp: "573105248755",
    telefonos: ["310 524 8755", "310 524 8748"],
    correo: "comercialmueblesalamosa.f@gmail.com",
    direccion: "Calle 10 # 14-60, local 25, barrio San Bosco",
    instagram: "muebles_alamos_a.f",
    instagramUrl: "https://www.instagram.com/muebles_alamos_a.f/",
    facebook: "Muebles Alamos A. F",
    colores: { navy: "#14213D", navyProfundo: "#0B1530", dorado: "#C9A24B", doradoClaro: "#E6C77A", marfil: "#F7F3EA", arena: "#EDE6D6", grafito: "#2B2B2B" }
  },
  categorias: [
    { id: "salas", nombre: "Salas" },
    { id: "sofacamas", nombre: "Sofá camas" },
    { id: "alcobas", nombre: "Alcobas" },
    { id: "comedores", nombre: "Comedores" },
    { id: "mesas", nombre: "Mesas de centro" }
  ],
  productos: [
    {
      id: "sala-moca", nombre: "Sala Moca", categoria: "salas", precio: 4890000, destacado: true,
      corto: "Sala modular espumada, cómoda al 100% y vanguardista.",
      descripcion: "Nuestra sala Moca modular, espumada en cada uno de sus laterales, pensada para darte una comodidad al 100%. Módulos que se reorganizan según tu espacio, con tapizado suave y líneas vanguardistas.",
      detalles: ["Diseño modular: arma la forma que quieras", "Espumado en todos los laterales", "Tapizado y color a elección", "Fabricada a la medida de tu espacio"],
      fotos: ["sala-moca-1.jpg"]
    },
    {
      id: "cama-lujo-espejos", nombre: "Cama de lujo con espejos y pieseros", categoria: "alcobas", precio: 3650000, destacado: true,
      corto: "Cabecero capitoneado con detalles en espejo y pieseros a juego.",
      descripcion: "Cama de lujo con cabecero y laterales en cuadros capitoneados, acabados en espejo y pieseros a juego. Una pieza protagonista para una alcoba elegante.",
      detalles: ["Cabecero capitoneado en cuadros", "Detalles en espejo", "Incluye pieseros a juego", "Disponible en sencilla, doble, queen y king"],
      fotos: ["cama-de-lujo-con-espejos-y-pieseros-1.jpg"]
    },
    {
      id: "sofa-cama", nombre: "Sofá cama", categoria: "sofacamas", precio: 2290000,
      corto: "De sofá a cama en segundos, con espaldar acanalado.",
      descripcion: "Sofá cama de espaldar acanalado que se despliega en una cama cómoda en segundos. Ideal para salas, estudios y cuartos de huéspedes.",
      detalles: ["Mecanismo de despliegue fácil", "Espaldar acanalado", "Cojines decorativos incluidos", "Tela y color a elección"],
      fotos: ["sofa-cama-1.jpg", "sofa-cama-2.jpg", "sofa-cama-3.jpg"]
    },
    {
      id: "sofa-poltrona", nombre: "Sofá poltrona 3 puestos", categoria: "salas", precio: 2890000, destacado: true,
      corto: "Estilo clásico capitoneado de brazos enrollados, 3 puestos.",
      descripcion: "Sofá poltrona de tres puestos con capitoneado clásico y brazos enrollados. Un diseño atemporal que eleva cualquier sala.",
      detalles: ["3 puestos", "Capitoneado artesanal", "Brazos enrollados estilo clásico", "Patas en madera"],
      fotos: ["sofa-poltrona-3-puesto-1.jpg", "sofa-poltrona-3-puesto-2.jpg", "sofa-poltrona-3-puesto-3.jpg"]
    },
    {
      id: "sofa-media-luna", nombre: "Sofá media luna", categoria: "salas", precio: 3190000, destacado: true,
      corto: "Curvas suaves y tapizado envolvente, tendencia en diseño.",
      descripcion: "Sofá de forma curva tipo media luna, con tapizado envolvente. La pieza de tendencia para salas modernas y espacios abiertos.",
      detalles: ["Forma curva orgánica", "Disponible en terciopelo o bouclé", "Varios colores", "Fabricado a la medida"],
      fotos: ["sofa-media-luna-1.jpg", "sofa-media-luna-2.jpg", "sofa-media-luna-3.jpg"]
    },
    {
      id: "nocheros", nombre: "Nocheros", categoria: "alcobas", precio: 420000,
      corto: "Mesas de noche en varios estilos: patas en madera, espejo y más.",
      descripcion: "Línea de nocheros con cajones, en acabados blancos, madera y espejo. Escoge el estilo que combine con tu alcoba.",
      detalles: ["Varios modelos y acabados", "Cajones con correderas", "Opción con espejo", "Precio por unidad"],
      fotos: ["nocheros-1.jpg", "nocheros-2.jpg", "nocheros-3.jpg", "nocheros-4.jpg", "nocheros-5.jpg", "nocheros-6.jpg", "nocheros-7.jpg", "nocheros-8.jpg", "nocheros-9.jpg", "nocheros-10.jpg"]
    },
    {
      id: "mesas-centro", nombre: "Mesas de centro", categoria: "mesas", precio: 690000,
      corto: "Mármol, dorado, vidrio y madera: la mesa que completa tu sala.",
      descripcion: "Colección de mesas de centro con acabados tipo mármol, detalles dorados, vidrio y madera. Diseños redondos, octagonales y cuadrados.",
      detalles: ["Varios diseños", "Acabados tipo mármol y dorado", "Opciones con vidrio", "Precio desde"],
      fotos: ["mesas-de-centro-5.jpg", "mesas-de-centro-1.jpg", "mesas-de-centro-3.jpg", "mesas-de-centro-4.jpg", "mesas-de-centro-6.jpg", "mesas-de-centro-7.jpg", "mesas-de-centro-8.jpg", "mesas-de-centro-9.jpg"]
    },
    {
      id: "sofa-katar", nombre: "Sofá Katar", categoria: "sofacamas", precio: 2490000, destacado: true,
      corto: "Sofá cama reclinable en terciopelo con espaldar ajustable.",
      descripcion: "Sofá Katar en terciopelo capitoneado, con espaldar y brazos reclinables que lo convierten en cama o chaise. Comodidad y versatilidad en una sola pieza.",
      detalles: ["Espaldar reclinable en varias posiciones", "Se convierte en cama", "Terciopelo capitoneado", "Patas metálicas"],
      fotos: ["sofa-katar-1.jpg", "sofa-katar-3.jpg", "sofa-katar-4.jpg", "sofa-katar-9.jpg", "sofa-katar-5.jpg", "sofa-katar-6.jpg", "sofa-katar-8.jpg", "sofa-katar-10.jpg"]
    },
    {
      id: "comedores-flor-morada", nombre: "Línea de comedores Flor Morada", categoria: "comedores", precio: 3290000, destacado: true,
      corto: "Comedores de 4 y 6 puestos con sillas tapizadas y madera.",
      descripcion: "Línea de comedores Flor Morada: mesas redondas y ovaladas con sobre tipo mármol o madera, y sillas tapizadas de diseño envolvente.",
      detalles: ["4 o 6 puestos", "Sobre tipo mármol o madera", "Sillas tapizadas", "Base en madera"],
      fotos: ["linea-de-comedores-flor-morada-1.jpg", "linea-de-comedores-flor-morada-2.jpg", "linea-de-comedores-flor-morada-3.jpg", "linea-de-comedores-flor-morada-4.jpg", "linea-de-comedores-flor-morada-5.jpg", "linea-de-comedores-flor-morada-6.jpg"]
    },
    {
      id: "linea-sofa-camas", nombre: "Línea sofá camas", categoria: "sofacamas", precio: 2790000,
      corto: "Sofá camas en L y rectos, con cama auxiliar y baúl.",
      descripcion: "Línea de sofá camas en L y rectos, con cama auxiliar extraíble y opciones con baúl. Perfectos para aprovechar el espacio sin perder estilo.",
      detalles: ["Modelos en L y rectos", "Cama auxiliar extraíble", "Opciones con baúl", "Varios colores"],
      fotos: ["linea-sofa-camas-6.jpg", "linea-sofa-camas-1.jpg", "linea-sofa-camas-2.jpg", "linea-sofa-camas-7.jpg", "linea-sofa-camas-4.jpg", "linea-sofa-camas-5.jpg"]
    }
  ]
};
window.ALAMOS.formatoCOP = function (n) { return "$" + Math.round(n).toLocaleString("es-CO"); };
window.ALAMOS.foto = function (f) { return "assets/img/" + f; };
window.ALAMOS.waLink = function (texto) { return "https://wa.me/" + window.ALAMOS.marca.whatsapp + "?text=" + encodeURIComponent(texto); };
