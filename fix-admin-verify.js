const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const email = 'admin@umg.bf';

    // Mettre à jour l'admin pour le considérer comme vérifié
    await prisma.user.update({
        where: { email: email },
        data: {
            emailVerified: new Date(), // Validé maintenant
            verificationToken: null
        },
    });

    console.log(`Compte ${email} validé manuellement !`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
