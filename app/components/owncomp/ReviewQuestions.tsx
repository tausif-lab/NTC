"use client";

import React, { useState, useEffect } from 'react';
import axios from 'axios';

type Question = {
  _id: string;
  questionId: number;
  selectedclass: string;
  selectedsubject: string;
  topic: string;
  examType: string;
  examYear: string;
  difficulty: string;
  questionText: string;
  approvalStatus: string;


  isGraphical: string;
  timeTaking: string;
  expectedTimeMin: number;
  expectedTimeSec: number;
  correctMarks: number;
  negativeMarks: number;
  isFormulaBased: string;
  questionType: string;
};

type ReviewQuestionsProps = {
  status: 'pending' | 'approved' | 'rejected';
  onPreview: (question: Question) => void;
  onShowDetails: (question: Question) => void;
  onApprove?: (questionId: number) => void;
  onReject?: (questionId: number) => void;
};

const ReviewQuestions: React.FC<ReviewQuestionsProps> = ({
  status,
  onPreview,
  onShowDetails,
  onApprove,
  onReject
}) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuestions();
  }, [status]);

  const fetchQuestions = async () => {
  try {
    const response = await axios.get(
      `/api/owner/questions?status=${status}`
    );
    setQuestions(response.data.questions);
  } finally {
    setLoading(false);
  }
};

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-xl font-bold text-gray-600">Loading questions...</div>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-2xl font-bold text-gray-400">{status === 'pending' ? 'No pending questions for review' : status === 'approved' ? 'No approved questions' : 'No rejected questions'}</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {questions.map((question) => (
        <div key={question._id} className="bg-white border-2 border-gray-200 rounded-xl p-6 hover:border-red-600 transition-all shadow-lg">
          <div className="flex justify-between items-center">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-800">Question ID: #{question.questionId}</h3>
              <div className="mt-2 flex gap-4 text-sm text-gray-600">
                <span className="font-semibold">Class: {question.selectedclass}</span>
                <span className="font-semibold">Subject: {question.selectedsubject}</span>
                <span className="font-semibold">Topic: {question.topic || 'N/A'}</span>
              </div>
              <p className="mt-3 text-gray-700 line-clamp-2">{question.questionText}</p>
            </div>

            <div className="flex gap-2 ml-4">
              <button
                onClick={() => onPreview(question)}
                className="px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors uppercase text-sm"
              >
                Preview
              </button>
              <button
                onClick={() => onShowDetails(question)}
                className="px-4 py-2 bg-gray-600 text-white font-bold rounded-lg hover:bg-gray-700 transition-colors uppercase text-sm"
              >
                Details
              </button>
             
              {/* APPROVE button */}
{status === 'pending' && (
  <button
    onClick={() => onApprove?.(question.questionId)}
    className="px-4 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors uppercase text-sm"
  >
    ✓ Approve
  </button>
)}

{/* REJECT button */}
{(status === 'pending' || status === 'approved') && (
  <button
    onClick={() => onReject?.(question.questionId)}
    className="px-4 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors uppercase text-sm"
  >
    ✕ Reject
  </button>
)}


            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ReviewQuestions;