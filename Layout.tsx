import React from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen font-sans">
      <Navbar />
      <main className="flex-grow bg-desi-cream">
        {children}
      </main>
      <Footer />
    </div>
  );
};
