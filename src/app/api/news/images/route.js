import prisma from "../../../../lib/prisma"; // Corrected import path


// GET → récupérer toutes les images (ou filtrer par newsId)
export async function GET(request) {
  const url = new URL(request.url);
  const newsId = url.searchParams.get("newsId");

  const images = await prisma.image.findMany({
    where: newsId ? { newsId: parseInt(newsId) } : {},
    orderBy: { createdAt: "desc" }
  });
  return new Response(JSON.stringify(images), { status: 200 });
}

// POST → ajouter une image liée à un article
export async function POST(request) {
  const body = await request.json();
  const created = await prisma.image.create({
    data: {
      url: body.url,
      name: body.name || null,
      category: body.category,
      description: body.description || null,
      newsId: body.newsId ? parseInt(body.newsId) : null,
    },
  });
  return new Response(JSON.stringify(created), { status: 201 });
}

// DELETE → supprimer une image
export async function DELETE(request) {
  const url = new URL(request.url);
  const id = parseInt(url.searchParams.get("id"));

  if (!id) {
    return new Response(JSON.stringify({ error: "ID requis" }), { status: 400 });
  }

  await prisma.image.delete({ where: { id } });
  return new Response(JSON.stringify({ message: "Image supprimée" }), { status: 200 });
}

// PATCH → mettre à jour le nom d'une image
export async function PATCH(request) {
  const body = await request.json();
  const updated = await prisma.image.update({
    where: { id: body.id },
    data: {
      category: body.category,
      description: body.description,
    },
  });
  return new Response(JSON.stringify(updated), { status: 200 });
}
