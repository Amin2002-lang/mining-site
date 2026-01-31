const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    // Trouver le dernier utilisateur créé non vérifié
    const lastUser = await prisma.user.findFirst({
        where: { emailVerified: null },
        orderBy: { createdAt: 'desc' }
    });

    if (!lastUser) {
        console.log("Aucun utilisateur en attente de validation trouvé.");
        return;
    }

    console.log(`Utilisateur trouvé : ${lastUser.email}`);

    // Le valider
    await prisma.user.update({
        where: { id: lastUser.id },
        data: {
            emailVerified: new Date(),
            verificationToken: null
        },
    });

    console.log(`✅ Compte ${lastUser.email} activé avec succès ! Vous pouvez vous connecter.`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
