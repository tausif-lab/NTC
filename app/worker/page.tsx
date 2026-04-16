"use client";

import React, { useState } from 'react';
import axios from "axios";
import { 
  LayoutDashboard, 
  CheckCircle2, 
  XCircle, 
  PlusSquare, 
  Edit, 
  Search,
  Menu,
  Bell
} from 'lucide-react';

// Importing your specific components from the provided page.tsx logic
import BasicQuestionForm from '../components/BasicQuestionForm';
import DetailedQuestionForm from '../components/DetailedQuestionForm';
import QuestionContentForm from '../components/QuestionContentForm';
import ReviewQuestions from '../components/QueStatus';
import OwnerPreviewSection from '../components/owncomp/OwnerPreviewSection';
import QuestionDetails from '../components/owncomp/QuestionDetails';
import EditQuestionModal  from '../components/EditQuestions'
import QuestionStatusManager  from '../components/EditSectionQues';




// --- Types from your page.tsx ---
type QuestionForm = {
  selectedclass: string[];
  selectedsubject: string;
  questionId: number | string;
};
type QuestionContentFormData = {
  questionId: number | string;
  questionText: string;
  questionImage: File | null;
  options: { text: string; image: File | null; }[];
  correctAnswers: number[];
  explanationText: string;
  explanationImage: File | null;
  explanationFile: File | null;
  solutionVideo: File | null;
};
type QuestionDetailsForm = {
  selectedchapter : string,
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
};

const WorkerDashboard = () => {
  // --- Sidebar Navigation State ---
  const [activeTab, setActiveTab] = useState<'pending' | 'accepted' | 'rejected' | 'add' | 'edit'>('add');
  const [previewModal, setPreviewModal] = useState<any>(null);
const [detailsModal, setDetailsModal] = useState<any>(null);
  // --- Logic & State from your original page.tsx ---
  const [view, setView] = useState<'add' | 'details'| 'content'>('add');
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const [selectedQuestion, setSelectedQuestion] = useState<any>(null);
  const [editOpen, setEditOpen] = useState(false);
  
  const [subjects, setSubjects] = useState(['Physics', 'Chemistry', 'Maths', 'Biology', 'SST']);
  const [newSubject, setNewSubject] = useState('');
  const [topics, setTopics] = useState(['Mechanics', 'Thermodynamics', 'Optics', 'Electricity']);
  const [newTopic, setNewTopic] = useState('');
  const [examTypes, setExamTypes] = useState(['JEE Mains', 'NEET', 'JEE Adv.', 'Boards' ]);
  const [newExamType, setNewExamType] = useState('');
  
  const [formData, setFormData] = useState<QuestionForm>({
    selectedclass: [], selectedsubject: '', questionId: '',
  });

  const [detailsFormData, setDetailsFormData] = useState<QuestionDetailsForm>({
    selectedchapter: '',topic: '', examType: '', examYear: '', difficulty: '', isGraphical: '',
    timeTaking: '', expectedTimeMin: 0, expectedTimeSec: 0, correctMarks: 0,
    negativeMarks: 0, isFormulaBased: '', questionType: '',
  });
  
  const [contentFormData, setContentFormData] = useState<QuestionContentFormData>({
    questionId: '', questionText: '', questionImage: null,
    options: [{ text: '', image: null }, { text: '', image: null }, { text: '', image: null }, { text: '', image: null }],
    correctAnswers: [], explanationText: '', explanationImage: null, explanationFile: null, solutionVideo: null,
  }); 

  // --- API Functions from your original page.tsx ---
  const savequestionId = async () => {
    try {
      await axios.post('/api/worker', formData);
      setSaveMessage({ type: 'success', text: 'Question ID saved successfully!' });
      setTimeout(() => { setSaveMessage(null); setView('details'); }, 2000);
    } catch (error: any) {
      setSaveMessage({ type: 'error', text: error.response?.data?.message || 'Error saving question.' });
      setTimeout(() => setSaveMessage(null), 3000);
    }
  };

  const saveQuestionDetails = async () => {
    try {
      const completeData = { ...formData, ...detailsFormData };
      await axios.post('/api/worker/detail', completeData);
      setSaveMessage({ type: 'success', text: 'Question details saved successfully!' });
      setTimeout(() => {
        setSaveMessage(null);
        setContentFormData({ ...contentFormData, questionId: formData.questionId });
        setView('content');
      }, 2000);
    } catch (error: any) {
      setSaveMessage({ type: 'error', text: error.response?.data?.message || 'Error saving details.' });
      setTimeout(() => setSaveMessage(null), 3000);
    }
  };

  const submitQuestionForApproval = async () => {
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('questionId', String(contentFormData.questionId));
      formDataToSend.append('questionText', contentFormData.questionText);
      formDataToSend.append('correctAnswers', JSON.stringify(contentFormData.correctAnswers));
      formDataToSend.append('explanationText', contentFormData.explanationText);
      
      contentFormData.options.forEach((opt, i) => formDataToSend.append(`option${i}Text`, opt.text));
      if (contentFormData.questionImage) formDataToSend.append('questionImage', contentFormData.questionImage);
      if (contentFormData.explanationImage) formDataToSend.append('explanationImage', contentFormData.explanationImage);
      
      await axios.post('/api/worker/content', formDataToSend, { headers: { 'Content-Type': 'multipart/form-data' } });
      
      setSaveMessage({ type: 'success', text: 'Question submitted for approval!' });
      setTimeout(() => {
        setSaveMessage(null);
        // Reset Logic
        setView('add');
        setFormData({ selectedclass: [], selectedsubject: '', questionId: '' });
        setDetailsFormData({
          selectedchapter: '',topic: '', examType: '', examYear: '', difficulty: '', isGraphical: '',
          timeTaking: '', expectedTimeMin: 0, expectedTimeSec: 0, correctMarks: 0,
          negativeMarks: 0, isFormulaBased: '', questionType: '',
        });
        setContentFormData({
          questionId: '', questionText: '', questionImage: null,
          options: [{ text: '', image: null }, { text: '', image: null }, { text: '', image: null }, { text: '', image: null }],
          correctAnswers: [], explanationText: '', explanationImage: null, explanationFile: null, solutionVideo: null,
        });
      }, 2000);
    } catch (error: any) {
      setSaveMessage({ type: 'error', text: 'Error submitting question.' });
      setTimeout(() => setSaveMessage(null), 3000);
    }
  };

  const handlePreview = (question: any) => {
    console.log('Preview question:', question);
    // Add your preview modal/logic here
  };

  const handleShowDetails = (question: any) => {
    console.log('Show details for question:', question);
    // Add your details modal/logic here
  };

  const handleApprove = (questionId: number) => {
    console.log('Approve question:', questionId);
    // Add your approve logic here
  };

  const handleReject = (questionId: number) => {
    console.log('Reject question:', questionId);
    // Add your reject logic here
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {/* --- Sidebar Section --- */}
      <aside className="w-72 bg-white border-r-2 border-red-100 flex flex-col shrink-0">
        <div className="h-20 flex items-center px-8 border-b-2 border-red-100">
          <h1 className="text-3xl font-extrabold text-red-600 italic tracking-tighter">NTC</h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <p className="px-4 text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Dashboard Menu</p>
          {[
            { id: 'pending', label: 'Pending Questions', icon: LayoutDashboard },
            { id: 'accepted', label: 'Accepted Questions', icon: CheckCircle2 },
            { id: 'rejected', label: 'Rejected Questions', icon: XCircle },
            { id: 'add', label: 'Add Question', icon: PlusSquare },
            { id: 'edit', label: 'Edit Question', icon: Edit },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id as any);
                if (item.id === 'add') {
                  setView('add');
                }
                if (item.id === 'edit') {
                  // Additional logic if needed
                }
              }}
              className={`w-full flex items-center px-4 py-3.5 text-sm font-bold rounded-xl transition-all ${
                activeTab === item.id ? 'bg-red-600 text-white shadow-lg shadow-red-200' : 'text-gray-500 hover:bg-red-50 hover:text-red-600'
              }`}
            >
              <item.icon size={20} className="mr-3" />
              {item.label}
            </button>
            
          ))}
        </nav>
      </aside>

      {/* --- Main Content Section --- */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b-2 border-red-100 flex items-center justify-between px-10">
          <div className="relative w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search Question ID..." 
              className="w-full pl-12 pr-4 py-2.5 bg-gray-50 border-2 border-gray-100 rounded-full focus:border-red-600 focus:bg-white outline-none transition-all font-medium"
            />
          </div>
          <div className="flex items-center gap-4">
            <span className="bg-red-50 text-red-600 px-4 py-2 rounded-lg font-bold text-sm border border-red-100">
              NTC Working Dashboard
            </span>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto p-8">
          {activeTab === 'add' ? (
            <div className="max-w-4xl mx-auto">
              {view === 'add' ? (
                <BasicQuestionForm
                  formData={formData} setFormData={setFormData}
                  subjects={subjects} setSubjects={setSubjects}
                  newSubject={newSubject} setNewSubject={setNewSubject}
                  onSubmit={savequestionId} onClose={() => setActiveTab('add')}
                  saveMessage={saveMessage}
                />
              ) : view === 'details' ? (
                <DetailedQuestionForm
                  detailsFormData={detailsFormData} setDetailsFormData={setDetailsFormData}
                  selectedSubject={formData.selectedsubject}
                 
                  topics={topics} setTopics={setTopics}
                  newTopic={newTopic} setNewTopic={setNewTopic}
                  examTypes={examTypes} setExamTypes={setExamTypes}
                  newExamType={newExamType} setNewExamType={setNewExamType}
                  onSubmit={saveQuestionDetails} onBack={() => setView('add')}
                  saveMessage={saveMessage}
                />
              ) : (
                <QuestionContentForm
                  contentFormData={contentFormData} setContentFormData={setContentFormData}
                  onSubmit={submitQuestionForApproval} onBack={() => setView('details')}
                  saveMessage={saveMessage} examType={detailsFormData.examType} examYear={detailsFormData.examYear}
                />
              )}
            </div>
          ) : activeTab === 'pending' || activeTab === 'accepted' || activeTab === 'rejected' ? (
            <div className="max-w-6xl mx-auto">
              <ReviewQuestions
                status={activeTab === 'pending' ? 'pending' : activeTab === 'accepted' ? 'approved' : 'rejected'}
                onPreview={ setPreviewModal}
                onShowDetails={setDetailsModal}
                onApprove={handleApprove}
                onReject={handleReject}
              />
            </div>
          ) : activeTab === 'edit' ? (
          // NEW: Show QuestionStatusManager when Edit tab is clicked
           <div className="max-w-6xl mx-auto">
           <QuestionStatusManager 
           onEditQuestion={(question) => {
            setSelectedQuestion(question);
            setEditOpen(true);
          }}
          />
         </div>
          ) :  (
            /* Black Placeholder for other sections */
            <div className="h-full w-full bg-black rounded-4xl flex items-center justify-center p-12 text-center">
              <div>
                <h2 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">{activeTab} Section</h2>
                <p className="text-gray-500 font-medium">This module is currently being optimized for the NTC Dashboard.</p>
              </div>
            </div>


             
          )}





          
        </main>
      
      {/* Modals */}
      <OwnerPreviewSection question={previewModal} onClose={() => setPreviewModal(null)} />
      <QuestionDetails question={detailsModal} onClose={() => setDetailsModal(null)} />
        

      <EditQuestionModal 
      question={selectedQuestion} 
      isOpen={editOpen}
      onClose={() => setEditOpen(false)}
     onSuccess={() => {/* refresh list */}}
     />

      </div>
    </div>
  );
};

export default WorkerDashboard;