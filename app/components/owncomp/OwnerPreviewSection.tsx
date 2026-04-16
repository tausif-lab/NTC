"use client";

import React from 'react';
import { X } from 'lucide-react';

type Question = {
  questionId: number;
  questionText: string;
  questionImage: string | null;
  option0Text: string;
  option0Image: string | null;
  option1Text: string;
  option1Image: string | null;
  option2Text: string;
  option2Image: string | null;
  option3Text: string;
  option3Image: string | null;
  correctAnswers: number[];
  examType: string;
  examYear: string;
  
};

type OwnerPreviewSectionProps = {
  question: Question | null;
  onClose: () => void;
};

const OwnerPreviewSection: React.FC<OwnerPreviewSectionProps> = ({ question, onClose }) => {
  if (!question) return null;

  const options = [
    { text: question.option0Text, image: question.option0Image },
    { text: question.option1Text, image: question.option1Image },
    { text: question.option2Text, image: question.option2Image },
    { text: question.option3Text, image: question.option3Image }
  ];

  return (
    <div className="fixed inset-0 bg-white/80 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b-4 border-red-600 p-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">Question Preview</h2>
          <button onClick={onClose} className="text-red-600 font-bold hover:bg-red-50 px-4 py-2 rounded-lg transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-8">
          <div className="border-2 border-gray-300 rounded-xl p-8 bg-gray-50">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-red-600 uppercase tracking-wider">Preview</h3>
              <span className="text-sm font-bold text-black">Question ID: #{question.questionId}</span>
            </div>

            <div className="bg-white border-2 border-gray-400 rounded-lg p-8 shadow-lg" style={{ fontFamily: 'Times New Roman, serif' }}>
              <div className="flex justify-between items-start mb-6">
                <div className="flex-1">
                  <div className="flex items-baseline gap-3">
                    <span className="text-black font-bold">Q{question.questionId}.</span>
                    <div className="flex-1">
                      <p className="text-black leading-relaxed" style={{ textAlign: 'justify' }}>
                        {question.questionText}
                      </p>
                    </div>
                  </div>
                </div>

                {(question.examType || question.examYear) && (
                  <div className="ml-4 text-right text-sm border-l-2 border-gray-300 pl-4">
                    {question.examType && <div className="font-bold text-black">{question.examType}</div>}
                    {question.examYear && <div className="text-black">{question.examYear}</div>}
                  </div>
                )}
              </div>

              {question.questionImage && (
                <div className="mb-6 flex justify-center">
                  <img src={question.questionImage} alt="Question" className="max-w-full max-h-64 object-contain border border-gray-300" />
                </div>
              )}

              <div className="space-y-4 ml-8">
                {options.map((option, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="font-bold text-black mt-1">({String.fromCharCode(97 + index)})</span>
                    <div className="flex-1">
                      <p className="text-black leading-relaxed">{option.text}</p>
                      {option.image && (
                        <div className="mt-2">
                          <img src={option.image} alt={`Option ${String.fromCharCode(65 + index)}`} className="max-w-xs max-h-32 object-contain border border-gray-300" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {Array.isArray(question.correctAnswers) && question.correctAnswers.length > 0 && (

                <div className="mt-6 pt-4 border-t border-gray-300">
                  <p className="text-sm text-green-700 font-semibold">
                    ✓ Correct Answer(s): {question.correctAnswers.map(i => String.fromCharCode(65 + i)).join(', ')}
                  </p>
                </div>
              )}

              

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerPreviewSection;