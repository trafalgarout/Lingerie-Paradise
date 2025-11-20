
import React, { useEffect } from 'react';

interface AdUnitProps {
  slot: string;
  format?: string;
  responsive?: string;
  style?: React.CSSProperties;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export const AdUnit: React.FC<AdUnitProps> = ({ slot, format, responsive, style, className }) => {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.error('AdSense error:', e);
    }
  }, []);

  return (
    <div className={`w-full flex justify-center items-center overflow-hidden py-8 ${className || ''}`}>
      <div className="w-full max-w-7xl mx-auto bg-white/5 rounded-lg p-2 border border-white/5">
        <span className="text-[10px] text-gray-600 uppercase tracking-widest block text-center mb-2">Advertisement</span>
        <ins
          className="adsbygoogle"
          style={{ display: 'block', ...style }}
          data-ad-client="ca-pub-6865939387108271"
          data-ad-slot={slot}
          data-ad-format={format}
          data-full-width-responsive={responsive}
        />
      </div>
    </div>
  );
};
