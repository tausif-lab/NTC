"use client";

import React from 'react';
import { X } from 'lucide-react';

type Question = {
  questionId: number;
  selectedclass: string;
  selectedsubject: string;
  topic: string;
  examType: string;
  examYear: string;
  difficulty: string;
  isGraphical: string;
  timeTaking: string;
  expectedTimeMin: number;
  expectedTimeSec: number;
  correctMarks: number;
  negativeMarks: number;
  isFormulaBased: string;
  questionType: string;
   explanationText?: string;
  explanationImage?: string[];   // image paths
  explanationFile?: string[];    // pdf/doc paths
  solutionVideo?: string[];
};

type QuestionDetailsProps = {
  question: Question | null;
  onClose: () => void;
};

const QuestionDetails: React.FC<QuestionDetailsProps> = ({ question, onClose }) => {
  if (!question) return null;

  return (
    <div className="fixed inset-0 bg-white/80 flex items-center justify-center z-50 p-4">

      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border-t-8 border-red-600">
        <div className="sticky top-0 bg-white p-6 flex justify-between items-center border-b-2 border-gray-200">
          <h2 className="text-3xl font-bold text-gray-800">Question Details</h2>
          <button onClick={onClose} className="text-red-600 font-bold hover:bg-red-50 px-4 py-2 rounded-lg transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-black text-red-600 uppercase tracking-wider mb-2">Question ID</label>
              <p className="text-xl font-bold text-gray-800">#{question.questionId}</p>
            </div>

            <div>
              <label className="block text-xs font-black text-red-600 uppercase tracking-wider mb-2">Class</label>
              <p className="text-xl font-bold text-gray-800">{question.selectedclass}</p>
            </div>

            <div>
              <label className="block text-xs font-black text-red-600 uppercase tracking-wider mb-2">Subject</label>
              <p className="text-xl font-bold text-gray-800">{question.selectedsubject}</p>
            </div>

            <div>
              <label className="block text-xs font-black text-red-600 uppercase tracking-wider mb-2">Topic</label>
              <p className="text-xl font-bold text-gray-800">{question.topic || 'N/A'}</p>
            </div>

            <div>
              <label className="block text-xs font-black text-red-600 uppercase tracking-wider mb-2">Exam Type</label>
              <p className="text-xl font-bold text-gray-800">{question.examType || 'N/A'}</p>
            </div>

            <div>
              <label className="block text-xs font-black text-red-600 uppercase tracking-wider mb-2">Exam Year</label>
              <p className="text-xl font-bold text-gray-800">{question.examYear || 'N/A'}</p>
            </div>

            <div>
              <label className="block text-xs font-black text-red-600 uppercase tracking-wider mb-2">Difficulty</label>
              <p className="text-xl font-bold text-gray-800">{question.difficulty}</p>
            </div>

            <div>
              <label className="block text-xs font-black text-red-600 uppercase tracking-wider mb-2">Question Type</label>
              <p className="text-lg font-bold text-gray-800">{question.questionType}</p>
            </div>

            <div>
              <label className="block text-xs font-black text-red-600 uppercase tracking-wider mb-2">Is Graphical?</label>
              <p className="text-xl font-bold text-gray-800">{question.isGraphical}</p>
            </div>

            <div>
              <label className="block text-xs font-black text-red-600 uppercase tracking-wider mb-2">Time Taking</label>
              <p className="text-xl font-bold text-gray-800">{question.timeTaking}</p>
            </div>

            <div>
              <label className="block text-xs font-black text-red-600 uppercase tracking-wider mb-2">Expected Time</label>
              <p className="text-xl font-bold text-gray-800">{question.expectedTimeMin}m {question.expectedTimeSec}s</p>
            </div>

            <div>
              <label className="block text-xs font-black text-red-600 uppercase tracking-wider mb-2">Marks</label>
              <p className="text-xl font-bold text-gray-800">+{question.correctMarks} / {question.negativeMarks}</p>
            </div>

            <div>
              <label className="block text-xs font-black text-red-600 uppercase tracking-wider mb-2">Formula Based?</label>
              <p className="text-xl font-bold text-gray-800">{question.isFormulaBased}</p>
            </div>




            {/* Explanation Section */}
<div className="mt-10 space-y-6">
  <h3 className="text-2xl font-bold text-gray-800 border-b pb-2">
    Explanation
  </h3>

  {/* Explanation Text */}
  {question.explanationText && (
    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
      {question.explanationText}
    </p>
  )}

  {/* Explanation Images */}
  {question.explanationImage && question.explanationImage.length > 0 && (
    <div className="grid grid-cols-2 gap-4">
      {question.explanationImage.map((img, i) => (
        <img
          key={i}
          src={img}
          alt={`Explanation ${i + 1}`}
          className="rounded-xl border shadow-sm"
        />
      ))}
    </div>
  )}

  {/* Solution Videos */}
  {question.solutionVideo && question.solutionVideo.length > 0 && (
    <div className="space-y-4">
      {question.solutionVideo.map((video, i) => (
        <video
          key={i}
          controls
          className="w-full rounded-xl border"
        >
          <source src={video} type="video/mp4" />
        </video>
      ))}
    </div>
  )}

  {/* Explanation Files */}
  {question.explanationFile && question.explanationFile.length > 0 && (
    <div className="space-y-2">
      {question.explanationFile.map((file, i) => (
        <a
          key={i}
          href={file}
          target="_blank"
          className="block text-blue-600 underline font-medium"
        >
          📄 Download Solution File {i + 1}
        </a>
      ))}
    </div>
  )}
</div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionDetails;