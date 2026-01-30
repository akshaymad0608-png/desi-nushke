import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ARTICLES, CATEGORIES } from '../data';
import { AdUnit } from '../components/AdUnit';

export const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const category = CATEGORIES.find(c => c.slug === slug);

  if (!category) return <div className="p-20 text-center">Category not found</div>;

  const categoryArticles = ARTICLES.filter(a => a.category === category.name);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-hindi text-desi-green mb-4">{category.name}</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">{category.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categoryArticles.map((article) => (
          <div key={article.id} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition">
            <img src={article.imageUrl} alt={article.title} className="w-full h-48 object-cover" />
            <div className="p-6">
              <Link to={`/article/${article.slug}`}>
                <h3 className="text-xl font-bold mb-2 hover:text-desi-green">{article.title}</h3>
              </Link>
              <p className="text-gray-600 text-sm mb-4 line-clamp-3">{article.excerpt}</p>
              <Link to={`/article/${article.slug}`} className="text-desi-green font-bold text-sm hover:underline">
                Read Full Article &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>

      {categoryArticles.length === 0 && (
        <div className="text-center py-20 bg-gray-50 rounded-xl">
          <p className="text-gray-500">Abhi is category mein articles aane baaki hain. Stay tuned!</p>
        </div>
      )}

      <AdUnit slot="category-bottom" />
    </div>
  );
};
