import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Limpieza (por si vuelves a correr el seed)
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.variant.deleteMany();
  await prisma.image.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.personalizationTemplate.deleteMany();

  const artistas = await prisma.category.create({
    data: { nombre: "Artistas", slug: "artistas", tipo: "ARTISTA", orden: 1 },
  });

  const cine = await prisma.category.create({
    data: { nombre: "Cine & TV", slug: "cine-tv", tipo: "CINE_TV", orden: 2 },
  });

  const deportes = await prisma.category.create({
    data: { nombre: "Deportistas", slug: "deportistas", tipo: "DEPORTES", orden: 3 },
  });

  const miniCd = await prisma.category.create({
    data: { nombre: "Mini CD", slug: "mini-cd", tipo: "MINI_CD", orden: 4 },
  });

  const soyNoticia = await prisma.category.create({
    data: { nombre: "Soy Noticia", slug: "soy-noticia", tipo: "PERSONALIZADO", orden: 5 },
  });

  // Subcategorías de Cine & TV
  const peliculas = await prisma.category.create({
    data: { nombre: "Películas", slug: "peliculas", tipo: "CINE_TV", orden: 1, parentId: cine.id },
  });
  const series = await prisma.category.create({
    data: { nombre: "Series", slug: "series", tipo: "CINE_TV", orden: 2, parentId: cine.id },
  });
  const animes = await prisma.category.create({
    data: { nombre: "Animes", slug: "animes", tipo: "CINE_TV", orden: 3, parentId: cine.id },
  });

  // Subcategorías de Deportistas
  const futbol = await prisma.category.create({
    data: { nombre: "Futbolistas", slug: "futbol", tipo: "DEPORTES", orden: 1, parentId: deportes.id },
  });
  const basketball = await prisma.category.create({
    data: { nombre: "NBA", slug: "basketball", tipo: "DEPORTES", orden: 2, parentId: deportes.id },
  });
  const ufc = await prisma.category.create({
    data: { nombre: "UFC", slug: "ufc", tipo: "DEPORTES", orden: 3, parentId: deportes.id },
  });
  const formula1 = await prisma.category.create({
    data: { nombre: "Fórmula 1", slug: "formula1", tipo: "DEPORTES", orden: 4, parentId: deportes.id },
  });
  const tenis = await prisma.category.create({
    data: { nombre: "Tenisistas", slug: "tenis", tipo: "DEPORTES", orden: 5, parentId: deportes.id },
  });

  // --- Productos ---

  await prisma.product.create({
    data: {
      nombre: "Travis Scott - Utopia",
      slug: "travis-scott-utopia",
      descripcion: "Cuadro estilo álbum con detalles de Spotify.",
      destacado: true,
      categoryId: artistas.id,
      images: {
        create: [{ url: "/placeholder/travis-scott.jpg", orden: 1 }],
      },
      variants: {
        create: [
          { tamano: "T20x30", precio: 45000, stock: 20 },
          { tamano: "T28x35", precio: 65000, stock: 15 },
          { tamano: "T35x45", precio: 85000, stock: 10 },
        ],
      },
    },
  });

  await prisma.product.create({
    data: {
      nombre: "Bad Bunny - Un Verano Sin Ti",
      slug: "bad-bunny-un-verano-sin-ti",
      descripcion: "Cuadro estilo álbum con detalles de Spotify.",
      destacado: true,
      categoryId: artistas.id,
      images: {
        create: [{ url: "/placeholder/bad-bunny.jpg", orden: 1 }],
      },
      variants: {
        create: [
          { tamano: "T20x30", precio: 45000, stock: 20 },
          { tamano: "T28x35", precio: 65000, stock: 15 },
        ],
      },
    },
  });

  await prisma.product.create({
    data: {
      nombre: "Scarface",
      slug: "scarface",
      descripcion: "Poster estilo revista de la película Scarface.",
      genero: "Clásicos",
      destacado: true,
      categoryId: peliculas.id,
      images: {
        create: [{ url: "/placeholder/scarface.jpg", orden: 1 }],
      },
      variants: {
        create: [
          { tamano: "T20x30", precio: 45000, stock: 20 },
          { tamano: "T28x35", precio: 65000, stock: 12 },
        ],
      },
    },
  });

  await prisma.product.create({
    data: {
      nombre: "Breaking Bad",
      slug: "breaking-bad",
      descripcion: "Cuadro con los personajes principales de la serie.",
      genero: "Clásicos",
      destacado: true,
      categoryId: series.id,
      images: {
        create: [{ url: "/placeholder/breaking-bad.jpg", orden: 1 }],
      },
      variants: {
        create: [
          { tamano: "T20x30", precio: 45000, stock: 18 },
          { tamano: "T35x45", precio: 85000, stock: 10 },
        ],
      },
    },
  });

  await prisma.product.create({
    data: {
      nombre: "Stephen Curry",
      slug: "stephen-curry",
      descripcion: "Cuadro con estadísticas y trayectoria del jugador.",
      destacado: true,
      categoryId: basketball.id,
      images: {
        create: [{ url: "/placeholder/curry.jpg", orden: 1 }],
      },
      variants: {
        create: [
          { tamano: "T20x30", precio: 45000, stock: 25 },
          { tamano: "T35x45", precio: 85000, stock: 8 },
        ],
      },
    },
  });

  await prisma.product.create({
    data: {
      nombre: "Cristiano Ronaldo - Trayectoria",
      slug: "cristiano-ronaldo-trayectoria",
      descripcion: "Cuadro con la trayectoria y logros del jugador.",
      destacado: true,
      categoryId: futbol.id,
      images: {
        create: [{ url: "/placeholder/cristiano.jpg", orden: 1 }],
      },
      variants: {
        create: [
          { tamano: "T20x30", precio: 45000, stock: 22 },
          { tamano: "T35x45", precio: 85000, stock: 9 },
        ],
      },
    },
  });

  await prisma.product.create({
    data: {
      nombre: "Blonde - Frank Ocean",
      slug: "blonde-frank-ocean",
      descripcion: "Mini CD estilo llavero.",
      destacado: true,
      categoryId: miniCd.id,
      images: {
        create: [{ url: "/placeholder/blonde.jpg", orden: 1 }],
      },
      variants: {
        create: [{ tamano: "T20x30", precio: 34900, stock: 30 }],
      },
    },
  });

  await prisma.product.create({
    data: {
      nombre: "Diseño personalizado ejemplo",
      slug: "personalizado-ejemplo",
      descripcion: "Ejemplo de diseño 100% personalizado.",
      destacado: false,
      categoryId: soyNoticia.id,
      images: {
        create: [{ url: "/placeholder/personalizado.jpg", orden: 1 }],
      },
      variants: {
        create: [{ tamano: "T28x35", precio: 65000, stock: 12 }],
      },
    },
  });


  // --- Plantillas de personalización ---

  await prisma.personalizationTemplate.createMany({
    data: [
      {
        slug: "artista-banda",
        titulo: "Cuadro de Artista / Banda",
        subtitulo: "Escoge tu Artista o Banda",
        descripcion: "Personalízalo con tus canciones y álbumes favoritos!",
        formato: "CUADRO",
        categoria: "MUSICA",
        precio: 66500,
        precioOferta: 58900,
        precios: [
          { tamano: "20x30", precio: 66500, precioOferta: 58900 },
          { tamano: "28x35", precio: 76500, precioOferta: 68900 },
          { tamano: "35x45", precio: 96500, precioOferta: 88900 },
          { tamano: "40x50", precio: 116500, precioOferta: 108900 },
          { tamano: "50x70", precio: 156500, precioOferta: 148900 },
        ],
        orden: 1,
        campos: [
          { name: "nombreArtista", label: "Nombre del artista o banda", required: true },
          { name: "canciones", label: "Tus canciones favoritas (separadas por coma)", required: true },
          { name: "albumes", label: "Sus mejores álbumes", required: false },
        ],
      },
      {
        slug: "album-musical",
        titulo: "Cuadro de Álbum Musical",
        subtitulo: "Escoge tu Álbum",
        descripcion: "Puedes escoger el álbum que tú quieras de cualquier artista!",
        formato: "CUADRO",
        categoria: "MUSICA",
        precio: 66500,
        precioOferta: 58900,
        precios: [
          { tamano: "20x30", precio: 66500, precioOferta: 58900 },
          { tamano: "28x35", precio: 76500, precioOferta: 68900 },
          { tamano: "35x45", precio: 96500, precioOferta: 88900 },
          { tamano: "40x50", precio: 116500, precioOferta: 108900 },
          { tamano: "50x70", precio: 156500, precioOferta: 148900 },
        ],
        orden: 2,
        campos: [
          { name: "nombreArtista", label: "Nombre del artista o banda", required: true },
          { name: "nombreAlbum", label: "Nombre del álbum", required: true },
        ],
      },
      {
        slug: "diskito-album",
        titulo: "Diskito de Álbum",
        subtitulo: "Escoge tu Diskito Álbum",
        descripcion: "Con el álbum que tú quieras de cualquier artista! Llavero mini CD personalizado con chip NFC.",
        formato: "DISKITO_NFC",
        categoria: "MUSICA",
        precio: 44900,
        precioOferta: 34900,
        precios: [
          { tamano: "20x30", precio: 66500, precioOferta: 58900 },
          { tamano: "28x35", precio: 76500, precioOferta: 68900 },
          { tamano: "35x45", precio: 96500, precioOferta: 88900 },
          { tamano: "40x50", precio: 116500, precioOferta: 108900 },
          { tamano: "50x70", precio: 156500, precioOferta: 148900 },
        ],
        orden: 3,
        campos: [
          { name: "nombreArtista", label: "Nombre del artista o banda", required: true },
          { name: "nombreAlbum", label: "Nombre del álbum", required: true },
        ],
      },
      {
        slug: "pelicula-serie",
        titulo: "Cuadro de Película o Serie",
        subtitulo: "Escoge tu Película o Serie",
        descripcion: "Poster cinematográfico personalizado con ficha técnica, sinopsis y elenco principal.",
        formato: "CUADRO",
        categoria: "CINE_ANIME",
        precio: 66500,
        precioOferta: 58900,
        precios: [
          { tamano: "20x30", precio: 66500, precioOferta: 58900 },
          { tamano: "28x35", precio: 76500, precioOferta: 68900 },
          { tamano: "35x45", precio: 96500, precioOferta: 88900 },
          { tamano: "40x50", precio: 116500, precioOferta: 108900 },
          { tamano: "50x70", precio: 156500, precioOferta: 148900 },
        ],
        orden: 4,
        campos: [
          { name: "titulo", label: "Título de la película o serie", required: true },
          { name: "escenaDetalles", label: "Escena o detalles que quieres incluir", required: false },
        ],
      },
      {
        slug: "anime",
        titulo: "Cuadro de Anime",
        subtitulo: "Escoge tu Anime",
        descripcion: "Poster de tu anime con ficha técnica, sinopsis e información.",
        formato: "CUADRO",
        categoria: "CINE_ANIME",
        precio: 66500,
        precioOferta: 58900,
        precios: [
          { tamano: "20x30", precio: 66500, precioOferta: 58900 },
          { tamano: "28x35", precio: 76500, precioOferta: 68900 },
          { tamano: "35x45", precio: 96500, precioOferta: 88900 },
          { tamano: "40x50", precio: 116500, precioOferta: 108900 },
          { tamano: "50x70", precio: 156500, precioOferta: 148900 },
        ],
        orden: 5,
        campos: [
          { name: "titulo", label: "Nombre del anime", required: true },
          { name: "personajes", label: "Personajes que quieres incluir", required: false },
        ],
      },
      {
        slug: "cancion",
        titulo: "Cuadro de Canción",
        subtitulo: "Escoge tu Canción",
        descripcion: "Convierte tu canción favorita en un cuadro con letra y portada de alta calidad.",
        formato: "CUADRO",
        categoria: "MUSICA",
        precio: 66500,
        precioOferta: 58900,
        precios: [
          { tamano: "20x30", precio: 66500, precioOferta: 58900 },
          { tamano: "28x35", precio: 76500, precioOferta: 68900 },
          { tamano: "35x45", precio: 96500, precioOferta: 88900 },
          { tamano: "40x50", precio: 116500, precioOferta: 108900 },
          { tamano: "50x70", precio: 156500, precioOferta: 148900 },
        ],
        orden: 6,
        campos: [
          { name: "artista", label: "Artista", required: true },
          { name: "cancion", label: "Nombre de la canción", required: true },
        ],
      },
      {
        slug: "videojuego",
        titulo: "Cuadro Videojuegos",
        subtitulo: "Escoge tu Videojuego",
        descripcion: "Poster con información, ficha técnica y detalles de tus juegos y sagas favoritas.",
        formato: "CUADRO",
        categoria: "VIDEOJUEGOS",
        precio: 66500,
        precioOferta: 58900,
        precios: [
          { tamano: "20x30", precio: 66500, precioOferta: 58900 },
          { tamano: "28x35", precio: 76500, precioOferta: 68900 },
          { tamano: "35x45", precio: 96500, precioOferta: 88900 },
          { tamano: "40x50", precio: 116500, precioOferta: 108900 },
          { tamano: "50x70", precio: 156500, precioOferta: 148900 },
        ],
        orden: 7,
        campos: [
          { name: "titulo", label: "Nombre del videojuego", required: true },
        ],
      },
      {
        slug: "videojuego-caratula",
        titulo: "Cuadro Videojuego Carátula",
        subtitulo: "Escoge tu Videojuego Carátula",
        descripcion: "Poster con carátula original, ficha técnica y detalles de tus juegos y sagas favoritas.",
        formato: "CUADRO",
        categoria: "VIDEOJUEGOS",
        precio: 66500,
        precioOferta: 58900,
        precios: [
          { tamano: "20x30", precio: 66500, precioOferta: 58900 },
          { tamano: "28x35", precio: 76500, precioOferta: 68900 },
          { tamano: "35x45", precio: 96500, precioOferta: 88900 },
          { tamano: "40x50", precio: 116500, precioOferta: 108900 },
          { tamano: "50x70", precio: 156500, precioOferta: 148900 },
        ],
        orden: 8,
        campos: [
          { name: "titulo", label: "Nombre del videojuego", required: true },
        ],
      },
      {
        slug: "deportistas",
        titulo: "Cuadro Deportistas",
        subtitulo: "Escoge tu Deportista",
        descripcion: "Fútbol, NBA, UFC con la biografía y datos de tu deportista!",
        formato: "CUADRO",
        categoria: "DEPORTES",
        precio: 66500,
        precioOferta: 58900,
        precios: [
          { tamano: "20x30", precio: 66500, precioOferta: 58900 },
          { tamano: "28x35", precio: 76500, precioOferta: 68900 },
          { tamano: "35x45", precio: 96500, precioOferta: 88900 },
          { tamano: "40x50", precio: 116500, precioOferta: 108900 },
          { tamano: "50x70", precio: 156500, precioOferta: 148900 },
        ],
        orden: 9,
        campos: [
          { name: "nombreDeportista", label: "Nombre del deportista", required: true },
          { name: "logros", label: "Logros o momentos destacados", required: false },
        ],
      },
      {
        slug: "diskito-personalizado",
        titulo: "Diskito Personalizado",
        subtitulo: "Escoge tu Diskito Personalizado",
        descripcion: "Elige cada foto de tu diskito y regala una playlist, dedica una canción y un hermoso recuerdo!",
        formato: "DISKITO_NFC",
        categoria: "PAREJAS_MOMENTOS",
        precio: 44900,
        precioOferta: 34900,
        precios: [
          { tamano: "20x30", precio: 66500, precioOferta: 58900 },
          { tamano: "28x35", precio: 76500, precioOferta: 68900 },
          { tamano: "35x45", precio: 96500, precioOferta: 88900 },
          { tamano: "40x50", precio: 116500, precioOferta: 108900 },
          { tamano: "50x70", precio: 156500, precioOferta: 148900 },
        ],
        orden: 10,
        campos: [
          { name: "dedicatoria", label: "Dedicatoria o mensaje", required: false },
          { name: "cancion", label: "Canción que quieres dedicar", required: false },
        ],
      },
      {
        slug: "imagen-personalizada",
        titulo: "Cuadro de Imagen Personalizada",
        subtitulo: "Escoge tu Imagen",
        descripcion: "Convierte tu álbum favorito en un cuadro con tracklist y portada de alta calidad.",
        formato: "CUADRO",
        categoria: "MUSICA",
        precio: 66500,
        precioOferta: 58900,
        precios: [
          { tamano: "20x30", precio: 66500, precioOferta: 58900 },
          { tamano: "28x35", precio: 76500, precioOferta: 68900 },
          { tamano: "35x45", precio: 96500, precioOferta: 88900 },
          { tamano: "40x50", precio: 116500, precioOferta: 108900 },
          { tamano: "50x70", precio: 156500, precioOferta: 148900 },
        ],
        orden: 11,
        campos: [
          { name: "referencia", label: "Cuéntanos qué imagen o álbum quieres", required: true },
        ],
      },
    ],
  });

  console.log("Seed completado");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });