"use client";

import React from 'react';

type QuestionForm = {
  selectedclass: string[];
  selectedsubject: string;
  questionId: number | string;
};

type BasicQuestionFormProps = {
  formData: QuestionForm;
  setFormData: React.Dispatch<React.SetStateAction<QuestionForm>>;
  subjects: string[];
  setSubjects: React.Dispatch<React.SetStateAction<string[]>>;
  newSubject: string;
  setNewSubject: React.Dispatch<React.SetStateAction<string>>;
  onSubmit: () => void;
  onClose: () => void;
  saveMessage: { type: 'success' | 'error', text: string } | null;
};
const classSubjectMapping: Record<string, string[]> = {
  '6': ['Maths', 'Science', 'Social Science'],
  '7': ['Maths', 'Science', 'Social Science'],
  '8': ['Maths', 'Science', 'Social Science'],
  '9': ['Maths', 'Physics', 'Chemistry', 'Biology'],
  '10': ['Maths', 'Physics', 'Chemistry', 'Biology'],
  '11': ['Maths', 'Physics', 'Chemistry', 'Biology'],
  '12': ['Maths', 'Physics', 'Chemistry', 'Biology'],
  'Dropper': ['Maths', 'Physics', 'Chemistry', 'Biology'],
};

const BasicQuestionForm: React.FC<BasicQuestionFormProps> = ({
  formData,
  setFormData,
  subjects,
  setSubjects,
  newSubject,
  setNewSubject,
  onSubmit,
  onClose,
  saveMessage
}) => {
  const classes = ['6', '7', '8', '9', '10', '11', '12', 'Dropper'];

  const getAvailableSubjects = (): string[] => {
    if (formData.selectedclass.length === 0) return subjects;
    
    // Get subjects common to all selected classes
    const subjectsArrays = formData.selectedclass.map((cls: string) => classSubjectMapping[cls] || []);
    
    // Find intersection of all subject arrays
    if (subjectsArrays.length === 0) return subjects;
    
    const commonSubjects = subjectsArrays[0].filter((subject: string) => 
      subjectsArrays.every((arr: string[]) => arr.includes(subject))
    );
    
    // Combine predefined subjects with custom subjects (remove duplicates)
    return [...new Set([...commonSubjects, ...subjects])];
  };

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSubject.trim() !== '' && !subjects.includes(newSubject)) {
      setSubjects([...subjects, newSubject.trim()]);
      setFormData({ ...formData, selectedsubject: newSubject.trim() });
      setNewSubject('');
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-10 border-t-8 border-red-600">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Question Details</h2>
        <button onClick={onClose} className="text-red-600 font-bold hover:bg-red-50 px-4 py-2 rounded-lg transition-colors">
          ✕ Close
        </button>
      </div>

      <div className="space-y-10">
        {/* Question ID Field */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Enter the Unique Question Id
          </label>
          <div className="flex gap-2 mb-4">
            <input 
              type="number"
              value={formData.questionId}
              onChange={(e) => setFormData({ ...formData, questionId: Number(e.target.value) })}
              placeholder="Enter the Unique Question Id..."
              className="flex-1 p-4 border-2 border-black text-black rounded-xl focus:border-red-600 outline-none transition-all font-medium"
            />
          </div>
        </div>

       
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Select Class (Multiple Selection Allowed)
          </label>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {classes.map((cls) => (
              <button
                key={cls}
                onClick={() => {
                  const isSelected = formData.selectedclass.includes(cls);
                  if (isSelected) {
                    setFormData({ 
                      ...formData, 
                      selectedclass: formData.selectedclass.filter(c => c !== cls),
                      selectedsubject: '' // Reset subject when class changes
                    });
                  } else {
                    setFormData({ 
                      ...formData, 
                      selectedclass: [...formData.selectedclass, cls],
                      selectedsubject: '' // Reset subject when class changes
                    });
                  }
                }}
                className={`py-3 rounded-xl font-bold border-2 transition-all ${
                  formData.selectedclass.includes(cls)
                    ? 'bg-red-600 border-red-600 text-white' 
                    : 'border-gray-100 text-gray-500 hover:border-red-200'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>
          {formData.selectedclass.length > 0 && (
            <p className="mt-2 text-sm text-gray-500 italic">
              Selected Classes: <span className="text-red-600 font-bold">{formData.selectedclass.join(', ')}</span>
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Select Subject
          </label>
          
          {formData.selectedclass.length === 0 ? (
            <div className="p-4 bg-gray-50 rounded-xl text-center text-gray-500 font-medium">
              Please select at least one class first
            </div>
          ) : (
            <>
              <select
                value={formData.selectedsubject}
                className="w-full p-4 border-2 border-black text-black rounded-xl focus:border-red-600 focus:outline-none text-lg font-medium transition-all bg-white"
                onChange={(e) => setFormData({ ...formData, selectedsubject: e.target.value })}
              >
                <option value="">-- Select Subject --</option>
                {getAvailableSubjects().map((sub) => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
              
              {formData.selectedsubject && (
                <p className="mt-2 text-sm text-gray-500 italic">
                  Selected: <span className="text-red-600 font-bold">{formData.selectedsubject}</span>
                </p>
              )}
            </>
          )}
        </div>

        {/* Add New Subject Option */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Add New Subject (Optional)
          </label>
          <div className="flex gap-2 mb-4">
            <input 
              type="text"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              placeholder="Type new subject name..."
              className="flex-1 p-4 border-2 border-black text-black rounded-xl focus:border-red-600 outline-none transition-all font-medium"
            />
            <button 
              onClick={handleAddSubject}
              className="px-6 bg-gray-900 text-white font-bold rounded-xl hover:bg-red-600 transition-colors uppercase text-sm tracking-widest"
            >
              Add +
            </button>
          </div>
        </div>

        {/* Save Message */}
        {saveMessage && (
          <div className={`p-4 rounded-xl font-bold text-center ${
            saveMessage.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {saveMessage.text}
          </div>
        )}

        {/* Submit Button */}
        <button 
          className="w-full bg-red-600 text-white py-5 rounded-2xl text-xl font-black uppercase tracking-widest hover:bg-red-700 shadow-xl shadow-red-100 transition-transform active:scale-95" 
          onClick={onSubmit}
        >
          Save and Continue
        </button>
      </div>
    </div>
  );
};

export default BasicQuestionForm;