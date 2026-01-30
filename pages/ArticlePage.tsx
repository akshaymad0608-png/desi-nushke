import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ARTICLES, CATEGORIES } from '../data';
import { Disclaimer } from '../components/Disclaimer';
import { AdUnit } from '../components/AdUnit';
import { Clock, Calendar, User, Tag } from 'lucide-react';

export const ArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = ARTICLES.find(a => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return <div className="p-20 text-center">Article not found. <Link to="/" className="text-desi-green underline">Go Home</Link></div>;
  }

  // Find related articles
  const relatedArticles = ARTICLES.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2">
          
          {/* Breadcrumb */}
          <nav className="text-sm text-gray-500 mb-4">
            <Link to="/" className="hover:underline">Home</Link> &gt; 
            <Link to={`/category/${CATEGORIES.find(c => c.name === article.category)?.slug}`} className="hover:underline mx-1">{article.category}</Link> &gt; 
            <span className="text-gray-800 ml-1 truncate">{article.title}</span>
          </nav>

          <h1 className="text-3xl md:text-4xl font-bold font-hindi text-gray-900 mb-4 leading-tight">{article.title}</h1>
          
          <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-center"><Calendar className="h-4 w-4 mr-1"/> {article.date}</div>
            <div className="flex items-center"><Clock className="h-4 w-4 mr-1"/> {article.readTime}</div>
            <div className="flex items-center"><User className="h-4 w-4 mr-1"/> {article.author}</div>
          </div>

          <img src={article.imageUrl} alt={article.title} className="w-full h-80 object-cover rounded-xl mb-8 shadow-sm" />

          <Disclaimer />

          {/* Article Body */}
          <article className="prose prose-lg prose-green max-w-none text-gray-700 font-sans" dangerouslySetInnerHTML={{ __html: article.content }} />

          <AdUnit slot="in-article-bottom" />

          {/* Tags */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h4 className="text-sm font-bold text-gray-400 uppercase mb-3">Topics</h4>
            <div className="flex flex-wrap gap-2">
              {article.tags.map(tag => (
                <span key={tag} className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-desi-lightGreen text-desi-green">
                  <Tag className="h-3 w-3 mr-1" /> {tag}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <h3 className="font-bold text-lg mb-4 text-desi-green">About Desi Health Sutra</h3>
             <p className="text-sm text-gray-600 mb-4">
               Humara mission hai aapko Ayurveda aur desi nuskho ke zariye ek healthy lifestyle jeene mein madad karna.
             </p>
             <Link to="/page/about" className="text-xs font-bold text-desi-clay hover:underline">Read More &rarr;</Link>
          </div>

          <AdUnit slot="sidebar-top" format="rectangle" />

          <div className="bg-desi-cream p-6 rounded-xl">
            <h3 className="font-bold text-lg mb-4">Related Articles</h3>
            <div className="space-y-4">
              {relatedArticles.length > 0 ? relatedArticles.map(rel => (
                <Link key={rel.id} to={`/article/${rel.slug}`} className="block group">
                  <h4 className="text-sm font-bold group-hover:text-desi-green transition mb-1">{rel.title}</h4>
                  <p className="text-xs text-gray-500">{rel.readTime}</p>
                </Link>
              )) : <p className="text-sm text-gray-500">More articles coming soon!</p>}
            </div>
          </div>

          {/* Affiliate Section Placeholder */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-lg mb-4 text-desi-green">Desi Essentials</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                 <div className="w-2 h-2 bg-desi-turmeric rounded-full"></div>
                 <span className="text-gray-600 cursor-pointer hover:text-black">Copper Water Bottle</span>
              </li>
              <li className="flex items-center gap-2">
                 <div className="w-2 h-2 bg-desi-turmeric rounded-full"></div>
                 <span className="text-gray-600 cursor-pointer hover:text-black">Organic Turmeric Powder</span>
              </li>
              <li className="flex items-center gap-2">
                 <div className="w-2 h-2 bg-desi-turmeric rounded-full"></div>
                 <span className="text-gray-600 cursor-pointer hover:text-black">Natural Yoga Mats</span>
              </li>
            </ul>
             <p className="mt-3 text-[10px] text-gray-400 italic">Sponsored Links</p>
          </div>

        </div>
      </div>
    </div>
  );
};
