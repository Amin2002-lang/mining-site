import prisma from "@/lib/prisma";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { sendVerificationEmail } from "@/lib/mail";

export async function POST(request) {
  try {
    const { email, password, firstName, lastName } = await request.json();

    if (!email || !password) {
      return new Response(JSON.stringify({ error: "Email et mot de passe requis" }), {
        status: 400,
      });
    }

    // 1. Vérifier existence
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return new Response(JSON.stringify({ error: "Cet email est déjà utilisé" }), { status: 409 });
    }

    // 2. Générer Token de vérification
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Créer User (Non vérifié par défaut)
    // Note: emailVerified est null par défaut grâce au schéma
    const user = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        firstName: firstName || "",
        lastName: lastName || "",
        role: "Editor",
        verificationToken: verificationToken
      },
    });

    // 4. Envoyer Email (Async sans bloquer, ou bloquant pour être sûr ?)
    // Mieux vaut bloquer un peu pour attraper l'erreur SMTP si la config est mauvaise
    try {
      await sendVerificationEmail(email, verificationToken);
    } catch (emailError) {
      console.error("Erreur envoi email:", emailError);
      // On pourrait supprimer le user si l'email part pas, mais pour l'instant on laisse
      // et on renvoie un warning.
      return new Response(JSON.stringify({
        message: "Compte créé, mais erreur lors de l'envoi de l'email. Contactez l'admin.",
        warning: true
      }), { status: 201 });
    }

    return new Response(JSON.stringify({
      message: "Inscription réussie ! Veuillez vérifier vos emails pour activer votre compte.",
    }), { status: 201 });

  } catch (error) {
    console.error("Register error:", error);
    return new Response(JSON.stringify({ error: "Erreur serveur" }), { status: 500 });
  }
}
