import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-desi-clay text-white pt-10 pb-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Column 1 */}
          <div>
            <h3 className="text-lg font-bold font-hindi mb-4">Desi Health Sutra</h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              Humara maqsad hai Ayurveda aur traditional Indian wellness ko aasan bhasha mein aap tak pahunchana. 
              Parampara ka gyaan, aaj ke lifestyle ke liye.
            </p>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-desi-turmeric">Home</Link></li>
              <li><Link to="/page/about" className="hover:text-desi-turmeric">About Us</Link></li>
              <li><Link to="/page/contact" className="hover:text-desi-turmeric">Contact Us</Link></li>
              <li><Link to="/seo-plan" className="hover:text-desi-turmeric text-yellow-300">Webmaster Plan (SEO)</Link></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-lg font-bold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/page/disclaimer" className="hover:text-desi-turmeric">Disclaimer</Link></li>
              <li><Link to="/page/privacy" className="hover:text-desi-turmeric">Privacy Policy</Link></li>
              <li><Link to="/page/terms" className="hover:text-desi-turmeric">Terms of Use</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-600 text-center text-sm text-gray-300">
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="h-4 w-4 text-red-400 fill-current" /> for a Healthy India.
          </p>
          <p className="mt-2">&copy; {new Date().getFullYear()} Desi Health Sutra. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
