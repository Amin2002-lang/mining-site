import prisma from "@/lib/prisma";
import jwt from "jsonwebtoken";

// Fonction pour vérifier le token
async function authenticate(request) {
  const authHeader = request.headers.get("authorization");
  if (!authHeader) {
    throw new Error("Unauthorized"); // Pas de header Authorization
  }

  const token = authHeader.split(" ")[1]; // Bearer <token>
  if (!token) {
    throw new Error("Unauthorized"); // Pas de token
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded; // Retourne les infos décodées si nécessaire
  } catch (err) {
    throw new Error("Invalid token");
  }
}

// GET → Fetch images by category (protégé)
export async function GET(request) {
  try {
    const url = new URL(request.url);
    const category = url.searchParams.get("category");

    const images = await prisma.image.findMany({
      where: category ? { category } : {},
      orderBy: { createdAt: "desc" },
    });

    return new Response(JSON.stringify(images), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
    });
  }
}

// POST → Add a new image (protégé)
export async function POST(request) {
  try {
    await authenticate(request); // Vérifie le token

    const body = await request.json();
    const created = await prisma.image.create({
      data: {
        url: body.url,
        name: body.name || null,
        category: body.category,
        description: body.description || null,
      },
    });

    return new Response(JSON.stringify(created), { status: 201 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: err.message === "Unauthorized" ? 401 : 403,
    });
  }
}

// PATCH → Update image details (category, description)
export async function PATCH(request) {
  try {
    await authenticate(request);

    const body = await request.json();
    const { id, category, description, name } = body;

    if (!id) {
      return new Response(JSON.stringify({ error: "Image ID required" }), { status: 400 });
    }

    const updated = await prisma.image.update({
      where: { id: parseInt(id) }, // Assure id est un Int
      data: {
        category,
        description,
        name
      },
    });

    return new Response(JSON.stringify(updated), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: err.message === "Unauthorized" ? 401 : 500,
    });
  }
}
