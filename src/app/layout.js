import ClientLayout from "../components/ClientLayout";
import "./globals.css";

export const metadata = {
  title: "UMG",
  description: "Site officiel de UMG",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="icon" href="/img/log.png" type="image/png" />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
