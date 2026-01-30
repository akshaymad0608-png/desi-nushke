import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Disclaimer } from '../components/Disclaimer';

export const LegalPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const renderContent = () => {
    switch (slug) {
      case 'about':
        return (
          <>
            <h1 className="text-3xl font-bold mb-6 text-desi-green">About Us</h1>
            <p className="mb-4">Welcome to <strong>Desi Health Sutra</strong>. Humara mission hai bharatiya parampara aur Ayurveda ke gyaan ko aasan shabdon mein aap tak pahunchana.</p>
            <p className="mb-4">Humare content ka focus hai lifestyle diseases ko prevent karna through natural habits, kitchen ingredients, aur sahi dinacharya.</p>
            <p>Hum koi medical advice nahi dete. Humara uddeshya sirf educational awareness hai.</p>
          </>
        );
      case 'disclaimer':
        return (
          <>
             <h1 className="text-3xl font-bold mb-6 text-desi-green">Disclaimer</h1>
             <div className="p-6 bg-red-50 border border-red-200 rounded text-red-800">
               <strong className="block mb-2 text-lg">MEDICAL DISCLAIMER</strong>
               <p className="mb-2">The content provided on Desi Health Sutra is strictly for educational and informational purposes only.</p>
               <ul className="list-disc pl-5 space-y-2">
                 <li>We are NOT doctors or medical professionals.</li>
                 <li>Do not use this information to diagnose or treat any medical condition.</li>
                 <li>Always consult a qualified Doctor or Vaidya before trying any home remedy.</li>
                 <li>Pregnant women, children, and people with chronic illnesses should be extra cautious.</li>
               </ul>
             </div>
          </>
        );
      case 'privacy':
        return (
          <>
            <h1 className="text-3xl font-bold mb-6 text-desi-green">Privacy Policy</h1>
            <p className="mb-4">At Desi Health Sutra, accessible from our website, one of our main priorities is the privacy of our visitors.</p>
            <h2 className="text-xl font-bold mb-2">Cookies and Web Beacons</h2>
            <p className="mb-4">Like any other website, Desi Health Sutra uses "cookies". These cookies are used to store information including visitors' preferences, and the pages on the website that the visitor accessed or visited.</p>
            <h2 className="text-xl font-bold mb-2">Google DoubleClick DART Cookie</h2>
            <p className="mb-4">Google is one of a third-party vendor on our site. It also uses cookies, known as DART cookies, to serve ads to our site visitors.</p>
          </>
        );
       case 'contact':
        return (
          <>
            <h1 className="text-3xl font-bold mb-6 text-desi-green">Contact Us</h1>
            <p className="mb-4">Humein aapse sunkar khushi hogi! Agar aapke paas koi sujhaav (suggestions) ya sawal hain, toh humein likhein.</p>
            <div className="bg-gray-100 p-6 rounded-lg">
              <p><strong>Email:</strong> namaste@desihealthsutra.com</p>
              <p><strong>Address:</strong> Digital India Wellness Hub, New Delhi</p>
            </div>
          </>
        );
      default:
        return <h1>Page Not Found</h1>;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        {renderContent()}
      </div>
      {slug !== 'disclaimer' && <Disclaimer />}
    </div>
  );
};
