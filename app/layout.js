import "./globals.css";

export const metadata = {
  title: "UMG",
  description: "Site officiel de UMG",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>
        {children}
      </body>
    </html>
  );
}
