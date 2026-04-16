import React from 'react';

const InstituteHeader: React.FC = () => {
  return (
    <div className="w-full max-w-4xl mx-auto px-6 py-2 bg-white text-center font-sans">
      
      {/* Main Heading */}
      <h5 className="text-2xl md:text-4xl font-extrabold text-red-600 italic tracking-tight mb-2">
        NEET IIT CLASSES, NTC
      </h5>

      <div className="text-black">
        
        {/* Tagline */}
        <p className="text-base md:text-lg font-medium mb-1">
          An ideal institute for
        </p>
        
        {/* Exam Types */}
        <div className="text-base md:text-xl font-bold flex justify-center items-center gap-3 md:gap-6 mb-2">
          <span>J E E</span>
          <span className="font-light text-gray-400">|</span>
          <span>A I P M T</span>
          <span className="font-light text-gray-400">|</span>
          <span>Foundation</span>
        </div>

        {/* Classes */}
        <div className="text-sm md:text-lg font-semibold flex justify-center items-center gap-3 mb-3">
          <span>7<sup>th</sup> - 8<sup>th</sup></span>
          <span className="font-light text-gray-400">|</span>
          <span>9<sup>th</sup> - 10<sup>th</sup></span>
          <span className="font-light text-gray-400">|</span>
          <span>11<sup>th</sup> - 12<sup>th</sup></span>
        </div>

        {/* Address */}
        <div className="border-t border-black pt-2 mt-2">
          <p className="text-xs md:text-sm font-bold uppercase tracking-wide">
            Head Office: HIG-456, SEC-1 DDU NAGAR RAIPUR Ph. 07566482112
          </p>
        </div>

      </div>
    </div>
  );
};

export default InstituteHeader;
