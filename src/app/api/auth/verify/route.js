import prisma from "@/lib/prisma";

export async function POST(request) {
    try {
        const { token } = await request.json();

        if (!token) {
            return new Response(JSON.stringify({ error: "Token manquant" }), { status: 400 });
        }

        // Chercher le user avec ce token
        const user = await prisma.user.findFirst({
            where: { verificationToken: token },
        });

        if (!user) {
            return new Response(JSON.stringify({ error: "Lien invalide ou expiré" }), { status: 400 });
        }

        // Valider le user
        await prisma.user.update({
            where: { id: user.id },
            data: {
                emailVerified: new Date(),
                verificationToken: null, // On consomme le token (sécurité)
            },
        });

        return new Response(JSON.stringify({ message: "Email vérifié avec succès" }), { status: 200 });

    } catch (error) {
        console.error("Verification error:", error);
        return new Response(JSON.stringify({ error: "Erreur serveur" }), { status: 500 });
    }
}
