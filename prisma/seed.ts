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
  data: { nombre: "Cine & TV", slug: "cine-tv", tipo: "CINE_TV" as const, orden: 2 },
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
      nombre: "Scarface",
      slug: "scarface",
      descripcion: "Poster estilo revista de la película Scarface.",
      destacado: true,
      categoryId: cine.id,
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
      nombre: "Stephen Curry",
      slug: "stephen-curry",
      descripcion: "Cuadro con estadísticas y trayectoria del jugador.",
      destacado: true,
      categoryId: deportes.id,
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