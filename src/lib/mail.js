import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

export const sendVerificationEmail = async (email, token) => {
    // L'URL de vérification (adapter localhost par le vrai domaine en prod)
    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const confirmLink = `${appUrl}/verify-email?token=${token}`;

    await transporter.sendMail({
        from: '"UMG Admin" <no-reply@umg.bf>',
        to: email,
        subject: "Activez votre compte UMG",
        html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 10px;">
        <h2 style="color: #f59e0b; text-align: center;">Bienvenue chez UMG</h2>
        <p>Bonjour,</p>
        <p>Merci de vous être inscrit sur l'espace administration.</p>
        <p>Pour activer votre compte et accéder au tableau de bord, veuillez cliquer sur le bouton ci-dessous :</p>
        
        <div style="text-align: center; margin: 30px 0;">
          <a href="${confirmLink}" style="background-color: #f59e0b; color: #000; padding: 12px 24px; text-decoration: none; font-weight: bold; border-radius: 5px;">
            Vérifier mon email
          </a>
        </div>
        
        <p style="color: #64748b; font-size: 12px;">Si le bouton ne fonctionne pas, copiez ce lien : <br>${confirmLink}</p>
      </div>
    `,
    });
};
