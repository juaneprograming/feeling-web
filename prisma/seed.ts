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