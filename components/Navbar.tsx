import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Leaf } from 'lucide-react';
import { CATEGORIES } from '../data';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-desi-green text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-desi-turmeric" />
              <div>
                <h1 className="text-xl font-bold font-hindi tracking-wide">Desi Health Sutra</h1>
                <p className="text-[10px] text-desi-lightGreen tracking-wider uppercase">Parampara se Wellness tak</p>
              </div>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className="hover:bg-green-700 px-3 py-2 rounded-md text-sm font-medium transition">Home</Link>
              {CATEGORIES.map((cat) => (
                 <Link key={cat.id} to={`/category/${cat.slug}`} className="hover:bg-green-700 px-3 py-2 rounded-md text-sm font-medium transition">
                   {cat.name}
                 </Link>
              ))}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-green-700 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-green-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
             <Link to="/" onClick={() => setIsOpen(false)} className="block hover:bg-green-700 px-3 py-2 rounded-md text-base font-medium">Home</Link>
             {CATEGORIES.map((cat) => (
                 <Link key={cat.id} to={`/category/${cat.slug}`} onClick={() => setIsOpen(false)} className="block hover:bg-green-700 px-3 py-2 rounded-md text-base font-medium">
                   {cat.name}
                 </Link>
              ))}
          </div>
        </div>
      )}
    </nav>
  );
};
