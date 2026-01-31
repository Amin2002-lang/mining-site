import prisma from "../../../lib/prisma";

// GET → toutes les news
export async function GET() {
  const news = await prisma.news.findMany({ include: { images: true } });
  return new Response(JSON.stringify(news), { status: 200 });
}

// POST → ajouter une news
export async function POST(request) {
  try {
    const body = await request.json();

    const created = await prisma.news.create({
      data: {
        title: body.title,
        content: body.content,
        images: body.images?.length
          ? {
              create: body.images.map((image) => ({
                url: image.url,
                name: image.name || null,
                category: image.category || null,
                description: image.description || null,
              })),
            }
          : undefined, // If no images are provided, omit the field
      },
    });

    return new Response(JSON.stringify(created), { status: 201 });
  } catch (error) {
    console.error("Error creating news:", error);
    return new Response(JSON.stringify({ error: "Failed to create news" }), { status: 500 });
  }
}

// PATCH → modifier une news
export async function PATCH(request) {
  const body = await request.json();
  const updated = await prisma.news.update({
    where: { id: body.id },
    data: {
      title: body.title,
      content: body.content,
     
    },
  });
  return new Response(JSON.stringify(updated), { status: 200 });
}

// DELETE → supprimer une news
export async function DELETE(request) {
  const url = new URL(request.url);
  const id = parseInt(url.searchParams.get("id"));

  if (!id) {
    return new Response(JSON.stringify({ error: "ID requis" }), { status: 400 });
  }

  await prisma.news.delete({ where: { id } });
  return new Response(JSON.stringify({ message: "News supprimée" }), { status: 200 });
}
