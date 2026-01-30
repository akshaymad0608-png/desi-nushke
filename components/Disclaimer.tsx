import React from 'react';
import { AlertTriangle } from 'lucide-react';

export const Disclaimer: React.FC = () => {
  return (
    <div className="bg-desi-lightGreen border-l-4 border-desi-green p-4 my-6 rounded-r shadow-sm">
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <AlertTriangle className="h-5 w-5 text-desi-green" aria-hidden="true" />
        </div>
        <div className="ml-3">
          <h3 className="text-sm font-medium text-desi-green">Important Disclaimer</h3>
          <div className="mt-2 text-sm text-gray-700">
            <p>
              This content is for educational and informational purposes only. Do not consider this as medical advice.
              We do not claim to cure any disease. Please consult a qualified healthcare professional (Doctor/Vaidya)
              before trying any home remedies or changing your diet.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
