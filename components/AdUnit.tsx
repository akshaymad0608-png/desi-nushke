import React from 'react';

interface AdUnitProps {
  slot: string;
  format?: 'auto' | 'fluid' | 'rectangle';
  label?: string;
}

export const AdUnit: React.FC<AdUnitProps> = ({ slot, format = 'auto', label = 'Advertisement' }) => {
  return (
    <div className="w-full my-6 flex flex-col items-center justify-center bg-gray-100 border border-gray-200 rounded min-h-[100px] p-4 text-center">
      <span className="text-xs text-gray-400 uppercase tracking-widest mb-2">{label}</span>
      <div className="text-gray-400 text-sm">
        Google AdSense Space <br/>
        <span className="text-xs">(Slot: {slot} | Format: {format})</span>
      </div>
    </div>
  );
};
