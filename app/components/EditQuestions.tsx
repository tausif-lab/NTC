import React, { useState } from 'react';
import { X } from 'lucide-react';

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
  option0Text?: string;
  option1Text?: string;
  option2Text?: string;
  option3Text?: string;
  option0Image?: string;
  option1Image?: string;
  option2Image?: string;
  option3Image?: string;
  correctAnswers?: number[];
  explanationText?: string;
  questionImage?: string;
  explanationImage?: string;
};

type EditQuestionModalProps = {
  question: Question | null;
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
};

const EditQuestionModal: React.FC<EditQuestionModalProps> = ({ question, isOpen, onClose, onSuccess }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const [formData, setFormData] = useState({
  questionId: question?.questionId || '',
  selectedclass: question?.selectedclass || '',
  selectedsubject: question?.selectedsubject || '',
});

// Add useEffect to update form when question changes
React.useEffect(() => {
  if (question) {
    setFormData({
      questionId: question.questionId,
      selectedclass: question.selectedclass,
      selectedsubject: question.selectedsubject,
    });
    
    setDetailsFormData({
      topic: question.topic || '',
      examType: question.examType || '',
      examYear: question.examYear || '',
      difficulty: question.difficulty || '',
      isGraphical: question.isGraphical || '',
      timeTaking: question.timeTaking || '',
      expectedTimeMin: question.expectedTimeMin || 0,
      expectedTimeSec: question.expectedTimeSec || 0,
      correctMarks: question.correctMarks || 0,
      negativeMarks: question.negativeMarks || 0,
      isFormulaBased: question.isFormulaBased || '',
      questionType: question.questionType || '',
    });
    
    {/*setContentFormData({
  questionText: question.questionText || '',
  options: [
    { text: question.option0Text || '', image: null },
    { text: question.option1Text || '', image: null },
    { text: question.option2Text || '', image: null },
    { text: question.option3Text || '', image: null }
  ],
  correctAnswers: question.correctAnswers || [],
  explanationText: question.explanationText || '',
  explanationImage: null,
  explanationFile: null,
  solutionVideo: null,
});*/}
   setContentFormData({
      questionText: question.questionText || '',
      questionImage: null,
      questionImagePreview: question.questionImage || '', // Load existing image
      options: [
        { text: question.option0Text || '', image: null, imagePreview: question.option0Image || '' },
        { text: question.option1Text || '', image: null, imagePreview: question.option1Image || '' },
        { text: question.option2Text || '', image: null, imagePreview: question.option2Image || '' },
        { text: question.option3Text || '', image: null, imagePreview: question.option3Image || '' }
      ],
      correctAnswers: question.correctAnswers || [],
      explanationText: question.explanationText || '',
      explanationImage: null,
      explanationImagePreview: question.explanationImage || '',
      explanationFile: null,
      solutionVideo: null,
    });


     // Add current subject to subjects list if not already there
    if (question.selectedsubject && !subjects.includes(question.selectedsubject)) {
      setSubjects(prev => [...prev, question.selectedsubject]);
    }
    
    // Add current topic to topics list if not already there
    if (question.topic && !topics.includes(question.topic)) {
      setTopics(prev => [...prev, question.topic]);
    }
    
    // Add current examType to examTypes list if not already there
    if (question.examType && !examTypes.includes(question.examType)) {
      setExamTypes(prev => [...prev, question.examType]);
    }

  }
}, [question]);
 

  const [detailsFormData, setDetailsFormData] = useState({
    topic: question?.topic || '',
    examType: question?.examType || '',
    examYear: question?.examYear || '',
    difficulty: question?.difficulty || '',
    isGraphical: question?.isGraphical || '',
    timeTaking: question?.timeTaking || '',
    expectedTimeMin: question?.expectedTimeMin || 0,
    expectedTimeSec: question?.expectedTimeSec || 0,
    correctMarks: question?.correctMarks || 0,
    negativeMarks: question?.negativeMarks || 0,
    isFormulaBased: question?.isFormulaBased || '',
    questionType: question?.questionType || '',
  });
  const [contentFormData, setContentFormData] = useState({
  questionText: question?.questionText || '',
  questionImage: null as File | null,
  questionImagePreview: question?.questionImage || '', // Add preview URL
  options: [
    { text: '', image: null as File | null, imagePreview: '' },
    { text: '', image: null as File | null, imagePreview: '' },
    { text: '', image: null as File | null, imagePreview: '' },
    { text: '', image: null as File | null, imagePreview: '' }
  ],
  correctAnswers: [] as number[],
  explanationText: '',
  explanationImage: null as File | null,
  explanationImagePreview: '', // Add preview URL
  explanationFile: null as File | null,
  solutionVideo: null as File | null,
});
{/*
  const [contentFormData, setContentFormData] = useState({
    questionText: question?.questionText || '',
    options: [
      { text: '', image: null },
      { text: '', image: null },
      { text: '', image: null },
      { text: '', image: null }
    ],
    correctAnswers: [] as number[],
    explanationText: '',
    explanationImage: null as File | null,
    explanationFile: null as File | null,
    solutionVideo: null as File | null,
  });
*/}
  const [subjects, setSubjects] = useState<string[]>([]);
  const [newSubject, setNewSubject] = useState('');
  const [topics, setTopics] = useState<string[]>([]);
  const [newTopic, setNewTopic] = useState('');
  const [examTypes, setExamTypes] = useState<string[]>([]);
  const [newExamType, setNewExamType] = useState('');

  const classes = ['6', '7', '8', '9', '10', '11', '12', 'Dropper'];
  const difficulties = ['Easy', 'Medium', 'Difficult'];
  const timeTakingOptions = ['Short', 'Medium', 'Lengthy'];
  const questionTypes = [
    'Single answer type question',
    'More than one correct answer',
    'Assertion-reason type question',
    'Integer based question',
    'True-false question',
    'Theory question',
    'Match the column type question',
    'Case based or paragraph type question',
    'Fill in the blanks type question'
  ];

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSubject.trim() && !subjects.includes(newSubject)) {
      setSubjects([...subjects, newSubject.trim()]);
      setFormData({ ...formData, selectedsubject: newSubject.trim() });
      setNewSubject('');
    }
  };

  const handleAddTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTopic.trim() && !topics.includes(newTopic)) {
      setTopics([...topics, newTopic.trim()]);
      setDetailsFormData({ ...detailsFormData, topic: newTopic.trim() });
      setNewTopic('');
    }
  };

  const handleAddExamType = (e: React.FormEvent) => {
    e.preventDefault();
    if (newExamType.trim() && !examTypes.includes(newExamType)) {
      setExamTypes([...examTypes, newExamType.trim()]);
      setDetailsFormData({ ...detailsFormData, examType: newExamType.trim() });
      setNewExamType('');
    }
  };

  const handleOptionTextChange = (index: number, text: string) => {
    const newOptions = [...contentFormData.options];
    newOptions[index].text = text;
    setContentFormData({ ...contentFormData, options: newOptions });
  };

  const toggleCorrectAnswer = (index: number) => {
    const newCorrectAnswers = contentFormData.correctAnswers.includes(index)
      ? contentFormData.correctAnswers.filter(i => i !== index)
      : [...contentFormData.correctAnswers, index];
    setContentFormData({ ...contentFormData, correctAnswers: newCorrectAnswers });
  };

  const handleQuestionImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      setContentFormData({
        ...contentFormData,
        questionImage: file,
        questionImagePreview: e.target?.result as string,
      });
    };
    reader.readAsDataURL(file);
  }
};

// Add handler for option images
const handleOptionImageChange = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (event) => {
      const newOptions = [...contentFormData.options];
      newOptions[index].image = file;
      newOptions[index].imagePreview = event.target?.result as string;
      setContentFormData({ ...contentFormData, options: newOptions });
    };
    reader.readAsDataURL(file);
  }
};

// Add handler for explanation image
const handleExplanationImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      setContentFormData({
        ...contentFormData,
        explanationImage: file,
        explanationImagePreview: e.target?.result as string,
      });
    };
    reader.readAsDataURL(file);
  }
};

// Add handler to remove images
const removeQuestionImage = () => {
  setContentFormData({
    ...contentFormData,
    questionImage: null,
    questionImagePreview: '',
  });
};

const removeOptionImage = (index: number) => {
  const newOptions = [...contentFormData.options];
  newOptions[index].image = null;
  newOptions[index].imagePreview = '';
  setContentFormData({ ...contentFormData, options: newOptions });
};

const removeExplanationImage = () => {
  setContentFormData({
    ...contentFormData,
    explanationImage: null,
    explanationImagePreview: '',
  });
};

  const handleSubmit = async () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      return;
    }

    try {
      setSaving(true);
      setSaveMessage(null);

      const formDataToSend = new FormData();
      formDataToSend.append('questionId', String(formData.questionId));
      formDataToSend.append('selectedclass', formData.selectedclass);
      formDataToSend.append('selectedsubject', formData.selectedsubject);
      formDataToSend.append('topic', detailsFormData.topic);
      formDataToSend.append('examType', detailsFormData.examType);
      formDataToSend.append('examYear', detailsFormData.examYear);
      formDataToSend.append('difficulty', detailsFormData.difficulty);
      formDataToSend.append('isGraphical', detailsFormData.isGraphical);
      formDataToSend.append('timeTaking', detailsFormData.timeTaking);
      formDataToSend.append('expectedTimeMin', String(detailsFormData.expectedTimeMin));
      formDataToSend.append('expectedTimeSec', String(detailsFormData.expectedTimeSec));
      formDataToSend.append('correctMarks', String(detailsFormData.correctMarks));
      formDataToSend.append('negativeMarks', String(detailsFormData.negativeMarks));
      formDataToSend.append('isFormulaBased', detailsFormData.isFormulaBased);
      formDataToSend.append('questionType', detailsFormData.questionType);
      formDataToSend.append('questionText', contentFormData.questionText);
      formDataToSend.append('correctAnswers', JSON.stringify(contentFormData.correctAnswers));
      formDataToSend.append('explanationText', contentFormData.explanationText);

      contentFormData.options.forEach((opt, idx) => {
        formDataToSend.append(`option${idx}Text`, opt.text);
      });

      if (contentFormData.explanationImage) {
        formDataToSend.append('explanationImage', contentFormData.explanationImage);
      }
      if (contentFormData.explanationFile) {
        formDataToSend.append('explanationFile', contentFormData.explanationFile);
      }
      if (contentFormData.solutionVideo) {
        formDataToSend.append('solutionVideo', contentFormData.solutionVideo);
      }

      const response = await fetch('/api/worker/detail', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    questionId: formData.questionId,
    selectedclass: formData.selectedclass,
    selectedsubject: formData.selectedsubject,
    ...detailsFormData,
    questionText: contentFormData.questionText,
    correctAnswers: contentFormData.correctAnswers,
    explanationText: contentFormData.explanationText,
    option0Text: contentFormData.options[0]?.text || '',
    option1Text: contentFormData.options[1]?.text || '',
    option2Text: contentFormData.options[2]?.text || '',
    option3Text: contentFormData.options[3]?.text || '',
  })
});

        

      if (!response.ok) {
        throw new Error('Failed to update question');
      }

      setSaveMessage({ type: 'success', text: 'Question updated and sent for approval!' });
      setTimeout(() => {
        onClose();
        onSuccess?.();
      }, 2000);
    } catch (error) {
      setSaveMessage({ type: 'error', text: error instanceof Error ? error.message : 'Error updating question' });
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen || !question) return null;

  return (
    <div className="fixed inset-0 bg-white/80 text-black bg-opacity-50 z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl p-10 border-t-8 border-red-600 w-full max-w-2xl my-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            {currentStep === 1 && 'Question Details'}
            {currentStep === 2 && 'Additional Details'}
            {currentStep === 3 && 'Question Content'}
          </h2>
          <button onClick={onClose} className="text-red-600 font-bold hover:bg-red-50 px-4 py-2 rounded-lg">
            ✕ Close
          </button>
        </div>

        {/* Step Indicator */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3].map((step) => (
            <div
              key={step}
              className={`flex-1 h-2 rounded-full transition-all ${
                step <= currentStep ? 'bg-red-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        <div className="space-y-6 max-h-96 overflow-y-auto pr-4">
          {/* Step 1: Basic Details */}
          {currentStep === 1 && (
            <>
              <div>
                <label className="block text-xs font-black text-red-600 uppercase mb-2">Question ID</label>
                <input
                  type="number"
                  value={formData.questionId}
                  onChange={(e) => setFormData({ ...formData, questionId: Number(e.target.value) })}
                  className="w-full p-3 border-2 border-black rounded-lg focus:border-red-600 outline-none font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-red-600 uppercase mb-3">Select Class</label>
                <div className="grid grid-cols-4 gap-2">
                  {classes.map((cls) => (
                    <button
                      key={cls}
                      onClick={() => setFormData({ ...formData, selectedclass: cls })}
                      className={`py-2 rounded-lg font-bold border-2 transition-all ${
                        formData.selectedclass === cls
                          ? 'bg-red-600 border-red-600 text-white'
                          : 'border-gray-200 text-gray-600 hover:border-red-200'
                      }`}
                    >
                      {cls}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-red-600 uppercase mb-2">Select Subject</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newSubject}
                    onChange={(e) => setNewSubject(e.target.value)}
                    placeholder="Type new subject..."
                    className="flex-1 p-3 border-2 border-black rounded-lg focus:border-red-600 outline-none font-medium text-sm"
                  />
                  <button
                    onClick={handleAddSubject}
                    className="px-4 bg-gray-900 text-white font-bold rounded-lg hover:bg-red-600 transition-colors text-sm"
                  >
                    Add
                  </button>
                </div>
                <select
                  value={formData.selectedsubject}
                  onChange={(e) => setFormData({ ...formData, selectedsubject: e.target.value })}
                  className="w-full p-3 border-2 border-black rounded-lg focus:border-red-600 outline-none font-medium"
                >
                  <option value="">-- Select Subject --</option>
                  {subjects.map((sub) => (
                    <option key={sub} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>
            </>
          )}

          {/* Step 2: Additional Details */}
          {currentStep === 2 && (
            <>
              <div>
                <label className="block text-xs font-black text-red-600 uppercase mb-2">Topic</label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value)}
                    placeholder="Type new topic..."
                    className="flex-1 p-3 border-2 border-black rounded-lg focus:border-red-600 outline-none font-medium text-sm"
                  />
                  <button onClick={handleAddTopic} className="px-4 bg-gray-900 text-white font-bold rounded-lg hover:bg-red-600 text-sm">
                    Add
                  </button>
                </div>
                <select
                  value={detailsFormData.topic}
                  onChange={(e) => setDetailsFormData({ ...detailsFormData, topic: e.target.value })}
                  className="w-full p-3 border-2 border-black rounded-lg focus:border-red-600 outline-none font-medium"
                >
                  <option value="">-- Select Topic --</option>
                  {topics.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-red-600 uppercase mb-2">Difficulty</label>
                  <select
                    value={detailsFormData.difficulty}
                    onChange={(e) => setDetailsFormData({ ...detailsFormData, difficulty: e.target.value })}
                    className="w-full p-3 border-2 border-black rounded-lg focus:border-red-600 outline-none font-medium"
                  >
                    <option value="">-- Select --</option>
                    {difficulties.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black text-red-600 uppercase mb-2">Time Taking</label>
                  <select
                    value={detailsFormData.timeTaking}
                    onChange={(e) => setDetailsFormData({ ...detailsFormData, timeTaking: e.target.value })}
                    className="w-full p-3 border-2 border-black rounded-lg focus:border-red-600 outline-none font-medium"
                  >
                    <option value="">-- Select --</option>
                    {timeTakingOptions.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-black text-red-600 uppercase mb-2">Correct Marks</label>
                  <input
                    type="number"
                    value={detailsFormData.correctMarks}
                    onChange={(e) => setDetailsFormData({ ...detailsFormData, correctMarks: Number(e.target.value) })}
                    className="w-full p-3 border-2 border-black rounded-lg focus:border-red-600 outline-none font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-black text-red-600 uppercase mb-2">Negative Marks</label>
                  <input
                    type="number"
                    step="0.1"
                    value={detailsFormData.negativeMarks}
                    onChange={(e) => setDetailsFormData({ ...detailsFormData, negativeMarks: Number(e.target.value) })}
                    className="w-full p-3 border-2 border-black rounded-lg focus:border-red-600 outline-none font-medium"
                  />
                </div>
              </div>
            </>
          )}

          {/* Step 3: Content */}
          {currentStep === 3 && (
            <>
              <div>
                <label className="block text-xs font-black text-red-600 uppercase mb-2">Question Text</label>
                <textarea
                  value={contentFormData.questionText}
                  onChange={(e) => setContentFormData({ ...contentFormData, questionText: e.target.value })}
                  placeholder="Enter question..."
                  rows={3}
                  className="w-full p-3 border-2 border-black rounded-lg focus:border-red-600 outline-none font-medium resize-none"
                />
              </div>


              <div>
              <label className="block text-xs font-black text-red-600 uppercase mb-2">Question Image</label>
            <input
            type="file"
            accept="image/*"
           onChange={handleQuestionImageChange}
            className="w-full p-2 border-2 border-black rounded-lg"
            />
           {contentFormData.questionImagePreview && (
          <div className="mt-2 relative">
            <img src={contentFormData.questionImagePreview} alt="Question preview" className="max-h-40 rounded" />
           <button
           onClick={removeQuestionImage}
            className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full"
           >
          <X size={16} />
          </button>
         </div>
        )}
         </div>

              <div>
  <label className="block text-xs font-black text-red-600 uppercase mb-2">Options</label>
  {contentFormData.options.map((opt, idx) => (
    <div key={idx} className="mb-4 p-3 border-2 border-gray-200 rounded-lg">
      <div className="flex items-center gap-2 mb-2">
        <span className="bg-red-600 text-white px-2 py-1 rounded font-bold text-sm">
          {String.fromCharCode(65 + idx)}
        </span>
        <input
          type="text"
          value={opt.text}
          onChange={(e) => handleOptionTextChange(idx, e.target.value)}
          placeholder={`Option ${String.fromCharCode(65 + idx)}`}
          className="flex-1 p-2 border-2 border-black rounded-lg focus:border-red-600 outline-none font-medium text-sm"
        />
      </div>
      
      <div className="mb-2">
        <label className="text-xs text-gray-600 mb-1 block">Option Image</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => handleOptionImageChange(idx, e)}
          className="w-full p-2 border-2 border-black rounded-lg text-sm"
        />
        {opt.imagePreview && (
          <div className="mt-2 relative">
            <img src={opt.imagePreview} alt={`Option ${String.fromCharCode(65 + idx)}`} className="max-h-32 rounded" />
            <button
              onClick={() => removeOptionImage(idx)}
              className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full"
            >
              <X size={16} />
            </button>
          </div>
        )}
      </div>
    </div>
  ))}
  </div>

              <div>
                <label className="block text-xs font-black text-red-600 uppercase mb-2">Correct Answer(s)</label>
                <div className="grid grid-cols-4 gap-2">
                  {contentFormData.options.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => toggleCorrectAnswer(idx)}
                      className={`py-2 rounded-lg font-bold border-2 text-sm transition-all ${
                        contentFormData.correctAnswers.includes(idx)
                          ? 'bg-green-600 border-green-600 text-white'
                          : 'border-gray-200 text-gray-600 hover:border-green-200'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-red-600 uppercase mb-2">Explanation</label>
                <textarea
                  value={contentFormData.explanationText}
                  onChange={(e) => setContentFormData({ ...contentFormData, explanationText: e.target.value })}
                  placeholder="Type explanation..."
                  rows={3}
                  className="w-full p-3 border-2 border-black rounded-lg focus:border-red-600 outline-none font-medium resize-none"
                />
              </div>



               <div>
  <label className="block text-xs font-black text-red-600 uppercase mb-2">Explanation Text</label>
  <textarea
    value={contentFormData.explanationText}
    onChange={(e) => setContentFormData({ ...contentFormData, explanationText: e.target.value })}
    placeholder="Type explanation..."
    rows={3}
    className="w-full p-3 border-2 border-black rounded-lg focus:border-red-600 outline-none font-medium resize-none"
  />
  
  <label className="block text-xs font-black text-red-600 uppercase mb-2 mt-3">Explanation Image</label>
  <input
    type="file"
    accept="image/*"
    onChange={handleExplanationImageChange}
    className="w-full p-2 border-2 border-black rounded-lg"
  />
  {contentFormData.explanationImagePreview && (
    <div className="mt-2 relative">
      <img src={contentFormData.explanationImagePreview} alt="Explanation preview" className="max-h-40 rounded" />
      <button
        onClick={removeExplanationImage}
        className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full"
      >
        <X size={16} />
      </button>
    </div>
  )}
</div>
            </>
          )}
        </div>
            
        {/* Messages */}
        {saveMessage && (
          <div className={`mt-6 p-3 rounded-lg font-bold text-center text-sm ${
            saveMessage.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {saveMessage.text}
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-3 mt-8">
          {currentStep > 1 && (
            <button
              onClick={() => setCurrentStep(currentStep - 1)}
              className="flex-1 px-4 py-3 bg-gray-400 text-white font-bold rounded-lg hover:bg-gray-500 transition-colors"
            >
              ← Back
            </button>
          )}
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="flex-1 px-4 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 disabled:bg-red-400 transition-colors"
          >
            {saving ? 'Saving...' : currentStep === 3 ? 'Send for Approval' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditQuestionModal;