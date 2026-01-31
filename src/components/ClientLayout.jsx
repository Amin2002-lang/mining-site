'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  // Masquer NavBar et Footer si on est dans l'admin dashboard ou sur login/register
  const hideLayout = pathname?.startsWith('/admin-dashboard') || pathname === '/login' || pathname === '/register' || pathname === '/verify-email';

  if (hideLayout) {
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