import ClientLayout from "../components/ClientLayout";
import "./globals.css";
import { Bebas_Neue, Inter } from "next/font/google";

export const metadata = {
  title: "UMG",
  description: "Site officiel de UMG",
};

const bebas = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/img/log.png" type="image/png" />
      </head>
      <body className={`${bebas.variable} ${inter.variable}`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}