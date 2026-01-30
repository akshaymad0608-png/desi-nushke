import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES, ARTICLES } from '../data';
import { AdUnit } from '../components/AdUnit';
import * as Icons from 'lucide-react';
import { Disclaimer } from '../components/Disclaimer';

export const Home: React.FC = () => {
  return (
    <div className="space-y-12">
      
      {/* Hero Section */}
      <section className="relative bg-desi-green text-white py-20 rounded-b-3xl shadow-xl overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-hindi mb-4">Parampara se Wellness tak</h1>
          <p className="text-xl md:text-2xl text-desi-lightGreen mb-8 max-w-2xl mx-auto">
            Ayurveda, Desi Nuskhe aur Healthy Lifestyle ka anokha sangam. Simple Hinglish mein.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/category/ayurveda-basics" className="bg-desi-turmeric text-desi-green font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition transform hover:scale-105">
              Start Reading
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4">
        
        <Disclaimer />

        {/* Categories Grid */}
        <section className="py-8">
          <h2 className="text-3xl font-bold text-desi-green mb-8 text-center font-hindi">Explore Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {CATEGORIES.map((cat) => {
              // Dynamic Icon Loading
              const IconComponent = (Icons as any)[cat.icon.charAt(0).toUpperCase() + cat.icon.slice(1)] || Icons.HelpCircle;
              
              return (
                <Link key={cat.id} to={`/category/${cat.slug}`} className="group bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition border border-transparent hover:border-desi-green">
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-desi-lightGreen p-4 rounded-full mb-4 group-hover:bg-desi-green transition">
                      <IconComponent className="h-8 w-8 text-desi-green group-hover:text-white transition" />
                    </div>
                    <h3 className="font-bold text-lg mb-2">{cat.name}</h3>
                    <p className="text-sm text-gray-500">{cat.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <AdUnit slot="homepage-middle" label="Sponsored" />

        {/* Featured Articles */}
        <section className="py-8">
          <h2 className="text-3xl font-bold text-desi-green mb-8 font-hindi">Latest Articles</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ARTICLES.slice(0, 6).map((article) => (
              <div key={article.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition">
                <img src={article.imageUrl} alt={article.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="text-xs font-bold text-desi-clay mb-2 uppercase tracking-wide">{article.category}</div>
                  <Link to={`/article/${article.slug}`}>
                    <h3 className="text-xl font-bold mb-2 hover:text-desi-green line-clamp-2">{article.title}</h3>
                  </Link>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.excerpt}</p>
                  <div className="flex justify-between items-center text-xs text-gray-400">
                    <span>{article.readTime}</span>
                    <span>{article.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <AdUnit slot="homepage-bottom" format="rectangle" />
      </div>
    </div>
  );
};
