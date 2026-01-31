'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  // Masquer NavBar et Footer pour l'admin dashboard ET les pages d'auth
  const isExcluded =
    pathname?.startsWith('/admin-dashboard') ||
    pathname === '/login' ||
    pathname === '/register' ||
    pathname === '/verify-email';

  if (isExcluded) {
    return <main className="bg-slate-50 min-h-screen">{children}</main>;
  }

  return (
    <>
      <NavBar />
      <main>{children}</main>
      <Footer />
    </>
  );
}