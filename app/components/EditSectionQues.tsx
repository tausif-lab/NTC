import React, { useState, useEffect } from 'react';
import { Edit2, ChevronDown, ChevronUp } from 'lucide-react';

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
  approvalStatus: 'pending' | 'approved' | 'rejected';
  isGraphical: string;
  timeTaking: string;
  expectedTimeMin: number;
  expectedTimeSec: number;
  correctMarks: number;
  negativeMarks: number;
  isFormulaBased: string;
  questionType: string;
};

type QuestionStatusManagerProps = {
  onEditQuestion?: (question: Question) => void;
};

const QuestionStatusManager: React.FC<QuestionStatusManagerProps> = ({ onEditQuestion }) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');

  useEffect(() => {
  fetchQuestions(filter === 'all' ? undefined : filter);
}, [filter]);

 

 {/* const fetchQuestions = async () => {
  try {
    setLoading(true);
    // FIX: Add status query parameter - fetch all questions by fetching each status separately
    // OR change to fetch without status filter first
    
    // OPTION 1: Fetch all statuses (if backend supports it)
   const response = await fetch('/api/owner/questions?status=pending');
 
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    setQuestions(data.questions || []);
  } catch (error) {
    console.error('Error fetching questions:', error);
    setQuestions([]); // Set empty array on error
  } finally {
    setLoading(false);
  }
};*/}
    const fetchQuestions = async (statusFilter?: string) => {
  try {
    setLoading(true);
    
    // If no specific status, fetch all questions (don't add status param)
    // If status provided, fetch only that status
    const url = statusFilter && statusFilter !== 'all' 
      ? `/api/worker/QuestionDetail?status=${statusFilter}`
      : '/api/worker/QuestionDetail';
    
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    setQuestions(data.questions || []);
  } catch (error) {
    console.error('Error fetching questions:', error);
    setQuestions([]);
  } finally {
    setLoading(false);
  }
};
  const filteredQuestions = filter === 'all' 
    ? questions 
    : questions.filter(q => q.approvalStatus === filter);

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'approved':
        return '✓';
      case 'rejected':
        return '✗';
      default:
        return '○';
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
        <p className="text-2xl font-bold text-gray-400">No questions available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4">
      {/* Filter Bar */}
      <div className="flex gap-2 flex-wrap">
        {(['all', 'pending', 'approved', 'rejected'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg font-bold uppercase text-sm transition-all ${
              filter === status
                ? 'bg-red-600 text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {status === 'all' ? 'All Questions' : `${status.charAt(0).toUpperCase()}${status.slice(1)}`}
          </button>
        ))}
        <div className="ml-auto text-sm font-semibold text-gray-600">
          {filteredQuestions.length} Question{filteredQuestions.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        {filteredQuestions.map((question) => (
          <div key={question._id} className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-red-400 transition-all shadow-md">
            {/* Question Header */}
            <div className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-lg font-bold text-gray-800">Question #{question.questionId}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border-2 ${getStatusBadgeColor(question.approvalStatus || 'pending')}`}>
                      {getStatusIcon(question.approvalStatus || 'pending')} {(question.approvalStatus || 'pending').toUpperCase()}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm mb-3">
                    <div>
                      <p className="text-gray-500 text-xs font-semibold">CLASS</p>
                      <p className="text-gray-800 font-bold">{question.selectedclass}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs font-semibold">SUBJECT</p>
                      <p className="text-gray-800 font-bold">{question.selectedsubject}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs font-semibold">TOPIC</p>
                      <p className="text-gray-800 font-bold">{question.topic || 'N/A'}</p>
                    </div>
                    <div>
                      <p className="text-gray-500 text-xs font-semibold">DIFFICULTY</p>
                      <p className="text-gray-800 font-bold">{question.difficulty || 'N/A'}</p>
                    </div>
                  </div>

                  <p className="text-gray-700 text-sm line-clamp-2 mb-2">{question.questionText || 'No question text'}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setExpandedId(expandedId === question._id ? null : question._id)}
                    className="px-3 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                    title="Toggle details"
                  >
                    {expandedId === question._id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  <button
                    onClick={() => onEditQuestion?.(question)}
                    className="px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2 uppercase text-sm"
                  >
                    <Edit2 size={16} />
                    Edit
                  </button>
                </div>
              </div>
            </div>

            {/* Expanded Details */}
            {expandedId === question._id && (
              <div className="bg-gray-50 border-t-2 border-gray-200 p-5 grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-500 text-xs font-semibold">EXAM TYPE</p>
                  <p className="text-gray-800 font-medium">{question.examType || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-semibold">EXAM YEAR</p>
                  <p className="text-gray-800 font-medium">{question.examYear || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-semibold">QUESTION TYPE</p>
                  <p className="text-gray-800 font-medium">{question.questionType || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-semibold">TIME TAKING</p>
                  <p className="text-gray-800 font-medium">{question.timeTaking || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-semibold">CORRECT MARKS</p>
                  <p className="text-gray-800 font-medium">{question.correctMarks}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-semibold">NEGATIVE MARKS</p>
                  <p className="text-gray-800 font-medium">{question.negativeMarks}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-semibold">EXPECTED TIME</p>
                  <p className="text-gray-800 font-medium">{question.expectedTimeMin}m {question.expectedTimeSec}s</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-semibold">GRAPHICAL</p>
                  <p className="text-gray-800 font-medium">{question.isGraphical || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs font-semibold">FORMULA BASED</p>
                  <p className="text-gray-800 font-medium">{question.isFormulaBased || 'N/A'}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredQuestions.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-400 font-semibold">No questions with status "{filter}"</p>
        </div>
      )}
    </div>
  );
};

export default QuestionStatusManager;