import React from 'react';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function ClientLayout({ children }) {
  return (
    <>
      <NavBar />
      <main>{children}</main>
      <Footer />
    </>
  );
}