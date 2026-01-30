import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './Layout';
import { Home } from './pages/Home';
import { ArticlePage } from './pages/ArticlePage';
import { CategoryPage } from './pages/CategoryPage';
import { LegalPage } from './pages/LegalPage';
import { SeoPlan } from './pages/SeoPlan';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/article/:slug" element={<ArticlePage />} />
          <Route path="/category/:slug" element={<CategoryPage />} />
          <Route path="/page/:slug" element={<LegalPage />} />
          <Route path="/seo-plan" element={<SeoPlan />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
