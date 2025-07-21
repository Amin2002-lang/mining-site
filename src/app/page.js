import React from 'react';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <NavBar />
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold">Bienvenue sur le site de UMG</h1>
        <p className="mt-4">Le site est en construction.</p>
      </div>
      <Footer />
      
    </>
  );
}
