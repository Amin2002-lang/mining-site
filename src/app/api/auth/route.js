import prisma from "@/lib/prisma";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { cookies } from 'next/headers';

const SECRET_KEY = process.env.JWT_SECRET || 'votre_super_secret_jwt_key_changez_moi'; // Secret key for JWT

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return new Response(JSON.stringify({ error: "Email et mot de passe requis" }), {
        status: 400,
      });
    }

    // 1. Chercher l'utilisateur par email
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return new Response(JSON.stringify({ error: "Identifiants invalides" }), {
        status: 401,
      });
    }

    // VERIFICATION EMAIL REQUISE
    if (!user.emailVerified) {
      return new Response(JSON.stringify({
        error: "Veuillez vérifier votre email avant de vous connecter."
      }), { status: 403 });
    }

    // 2. Vérifier le mot de passe (hash)
    // Si c'est le tout premier admin créé sans hash, on peut gérer un fallback, 
    // mais ici on assume qu'on va recréer un user propre ou que la BD est vide.
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return new Response(JSON.stringify({ error: "Identifiants invalides" }), {
        status: 401,
      });
    }

    // 3. Créer le token
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
        name: `${user.firstName || ''} ${user.lastName || ''}`.trim()
      },
      SECRET_KEY,
      { expiresIn: "24h" }
    );

    // 4. Définir le Cookie (HttpOnly pour sécurité max)
    const cookieStore = await cookies();
    cookieStore.set('token', token, {
      httpOnly: true, // Inaccessible via JS client (XSS protection)
      secure: process.env.NODE_ENV === 'production', // HTTPS only en prod
      sameSite: 'strict',
      maxAge: 60 * 60 * 24, // 24h
      path: '/',
    });

    // On renvoie aussi le token et user info pour le state client (non-sensible)
    return new Response(JSON.stringify({
      message: "Connexion réussie",
      user: {
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role
      },
      token // Facultatif si on utilise uniquement les cookies, mais utile pour mon composant fetchWithAuth actuel
    }), { status: 200 });

  } catch (err) {
    console.error("Login error:", err);
    return new Response(JSON.stringify({ error: "Erreur serveur" }), {
      status: 500,
    });
  }
}
