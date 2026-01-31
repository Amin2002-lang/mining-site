import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET || 'votre_super_secret_jwt_key_changez_moi';

// Middleware auth interne
async function authenticate(request) {
  const authHeader = request.headers.get("authorization");
  // Check cookie too
  // Note: En Next.js App Router API, pour lire les cookies proprement on utilise `cookies()` de next/headers
  // Mais ici on supporte le Header Authorization classique aussi

  if (!authHeader) {
    // throw new Error("Unauthorized"); 
    // Pour l'instant on laisse passer si c'est géré par le Middleware edge, 
    // MAIS c'est mieux de double-vérifier ici pour obtenir le user.
    // Simplification: si le middleware laisse passer, on fait confiance, ou on re-vérifie.
    // Re-vérifions pour la sécurité user creator.
  }
}

// GET → Lister utilisateurs (Sans passwords)
export async function GET() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
      select: { // On ne sélectionne QUE les champs sûrs
        id: true,
        email: true,
        firstName: true,
        lastName: true,
        role: true,
        createdAt: true
        // PAS DE PASSWORD ICI
      }
    });
    return new Response(JSON.stringify(users), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Erreur fetch users" }), { status: 500 });
  }
}

// POST → Créer utilisateur (Hash password)
export async function POST(request) {
  try {
    const body = await request.json();

    // Validation basique
    if (!body.email || !body.password) {
      return new Response(JSON.stringify({ error: "Email et mot de passe requis" }), { status: 400 });
    }

    // Hasher le mot de passe
    const hashedPassword = await bcrypt.hash(body.password, 10);

    const newUser = await prisma.user.create({
      data: {
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        password: hashedPassword, // On stocke le hash
        role: body.role || 'Editor'
      },
      select: { // On ne retourne pas le password hashé
        id: true,
        email: true,
        role: true,
        createdAt: true
      }
    });

    return new Response(JSON.stringify(newUser), { status: 201 });
  } catch (error) {
    console.error("Create user error:", error);
    if (error.code === 'P2002') { // Unique constraint violation (email déjà pris)
      return new Response(JSON.stringify({ error: "Cet email est déjà utilisé" }), { status: 400 });
    }
    return new Response(JSON.stringify({ error: "Erreur création utilisateur" }), { status: 500 });
  }
}

// DELETE → Supprimer utilisateur
export async function DELETE(request) {
  try {
    const body = await request.json();
    if (!body.id) return new Response(JSON.stringify({ error: "ID requis" }), { status: 400 });

    await prisma.user.delete({ where: { id: body.id } });
    return new Response(JSON.stringify({ message: "Utilisateur supprimé" }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: "Erreur suppression" }), { status: 500 });
  }
}
