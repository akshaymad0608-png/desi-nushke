import React from 'react';
import { SEO_DATA, EXPANSION_PLAN } from '../data';
import { TrendingUp, Map, Target } from 'lucide-react';

export const SeoPlan: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-blue-600">
        <h1 className="text-3xl font-bold mb-2">Project Blueprint & SEO Strategy</h1>
        <p className="text-gray-600 mb-8">Generated Strategy for "Desi Health Sutra"</p>

        {/* Keywords Section */}
        <div className="mb-12">
          <h2 className="flex items-center text-2xl font-bold text-gray-800 mb-6">
            <Target className="mr-2 text-blue-600" />
            20 Low-Competition Hinglish Keywords
          </h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Keyword</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Difficulty</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Volume</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {SEO_DATA.keywords.map((k, idx) => (
                  <tr key={idx}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{k.keyword}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600">{k.difficulty}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{k.volume}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Metadata Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
           <div className="bg-blue-50 p-6 rounded-lg">
             <h3 className="font-bold text-blue-800 mb-2">Homepage SEO Title</h3>
             <p className="text-blue-900 font-mono text-sm">{SEO_DATA.homepageTitle}</p>
           </div>
           <div className="bg-green-50 p-6 rounded-lg">
             <h3 className="font-bold text-green-800 mb-2">Homepage Meta Description</h3>
             <p className="text-green-900 font-mono text-sm">{SEO_DATA.homepageDesc}</p>
           </div>
        </div>

        {/* Content Plan */}
        <div className="mb-12">
           <h2 className="flex items-center text-2xl font-bold text-gray-800 mb-6">
            <TrendingUp className="mr-2 text-desi-green" />
            90-Day Content Expansion Plan
          </h2>
          <div className="space-y-4">
             {EXPANSION_PLAN.map((item, idx) => (
               <div key={idx} className="border border-gray-200 rounded-lg p-4">
                 <h4 className="font-bold text-lg text-desi-clay mb-2">{item.week}</h4>
                 <div className="flex flex-wrap gap-2">
                   {item.topics.map((t, i) => (
                     <span key={i} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">{t}</span>
                   ))}
                 </div>
               </div>
             ))}
          </div>
        </div>

        {/* Clusters */}
         <div>
           <h2 className="flex items-center text-2xl font-bold text-gray-800 mb-6">
            <Map className="mr-2 text-purple-600" />
            Keyword Clusters
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(SEO_DATA.clusters).map(([key, values]) => (
              <div key={key} className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-bold border-b pb-2 mb-2">{key}</h4>
                <ul className="list-disc pl-4 text-sm text-gray-600 space-y-1">
                  {values.map((v, i) => <li key={i}>{v}</li>)}
                </ul>
              </div>
            ))}
          </div>
         </div>

      </div>
    </div>
  );
};
