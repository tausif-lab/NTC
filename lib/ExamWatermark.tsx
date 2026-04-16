import React from 'react';

const ExamWatermark: React.FC = () => {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
    {/*<div className="text-[#E0E0E0] opacity-10 font-bold" style={{ fontSize: '500px', lineHeight: '1' }}>*/}
    <div className="text-black opacity-10 font-bold" style={{ fontSize: '300px', lineHeight: '1' }}>
        NTC
      </div>
    </div>
  );
};

export default ExamWatermark;