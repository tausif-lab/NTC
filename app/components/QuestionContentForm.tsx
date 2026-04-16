"use client";

import React, { useState, useEffect } from 'react';
import { X, Upload, Image as ImageIcon, FileText, Video } from 'lucide-react';
import PreviewSection from './PreviewSection';

type QuestionContentForm = {
  questionId: number | string;
  questionText: string;
  questionImage: File | null;
  options: {
    text: string;
    image: File | null;
  }[];
  correctAnswers: number[];
  explanationText: string;
  explanationImage: File | null;
  explanationFile: File | null;
  solutionVideo: File | null;
};

type QuestionContentFormProps = {
  contentFormData: QuestionContentForm;
  setContentFormData: React.Dispatch<React.SetStateAction<QuestionContentForm>>;
  onSubmit: () => void;
  onBack: () => void;
  saveMessage: { type: 'success' | 'error', text: string } | null;
  examType: string;  // Add this
  examYear: string;  // Add this
};

const QuestionContentForm: React.FC<QuestionContentFormProps> = ({
  contentFormData,
  setContentFormData,
  onSubmit,
  onBack,
  saveMessage,
  examType,  // Add this
  examYear
}) => {
  const [questionImagePreview, setQuestionImagePreview] = useState<string | null>(null);
  const [optionImagePreviews, setOptionImagePreviews] = useState<(string | null)[]>([null, null, null, null]);
  const [explanationImagePreview, setExplanationImagePreview] = useState<string | null>(null);

  const [similarQuestions, setSimilarQuestions] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  useEffect(() => {
    const searchSimilarQuestions = async () => {
      if (contentFormData.questionText.trim().length < 3) {
        setSimilarQuestions([]);
        return;
      }

      setIsSearching(true);
      try {
        const response = await fetch('/api/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: contentFormData.questionText })
        });
        
        const results = await response.json();
        setSimilarQuestions(results);
        setShowSuggestions(true);
      } catch (error) {
        console.error('Error searching questions:', error);
        setSimilarQuestions([]);
      } finally {
        setIsSearching(false);
      }
    };

    const debounceTimer = setTimeout(searchSimilarQuestions, 500);
    return () => clearTimeout(debounceTimer);
  }, [contentFormData.questionText]);

  const handleQuestionImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setContentFormData({ ...contentFormData, questionImage: file });
      const reader = new FileReader();
      reader.onloadend = () => setQuestionImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const removeQuestionImage = () => {
    setContentFormData({ ...contentFormData, questionImage: null });
    setQuestionImagePreview(null);
  };

  const handleOptionImageUpload = (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const newOptions = [...contentFormData.options];
      newOptions[index].image = file;
      setContentFormData({ ...contentFormData, options: newOptions });

      const reader = new FileReader();
      reader.onloadend = () => {
        const newPreviews = [...optionImagePreviews];
        newPreviews[index] = reader.result as string;
        setOptionImagePreviews(newPreviews);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeOptionImage = (index: number) => {
    const newOptions = [...contentFormData.options];
    newOptions[index].image = null;
    setContentFormData({ ...contentFormData, options: newOptions });
    
    const newPreviews = [...optionImagePreviews];
    newPreviews[index] = null;
    setOptionImagePreviews(newPreviews);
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

  const handleExplanationImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setContentFormData({ ...contentFormData, explanationImage: file });
      const reader = new FileReader();
      reader.onloadend = () => setExplanationImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const removeExplanationImage = () => {
    setContentFormData({ ...contentFormData, explanationImage: null });
    setExplanationImagePreview(null);
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-10 border-t-8 border-red-600">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Question Content</h2>
        <button onClick={onBack} className="text-red-600 font-bold hover:bg-red-50 px-4 py-2 rounded-lg transition-colors">
          ← Back
        </button>
      </div>

      <div className="space-y-10">
        {/* Question ID Display */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Question ID
          </label>
          <div className="p-4 bg-gray-100 rounded-xl border-2 border-gray-300">
            <p className="text-2xl font-bold text-gray-800">#{contentFormData.questionId}</p>
          </div>
        </div>

        {/* Type Question */}
        {/* Type Question */}
<div className="relative">
  <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
    Type Question
  </label>
  <textarea
    value={contentFormData.questionText}
    onChange={(e) => setContentFormData({ ...contentFormData, questionText: e.target.value })}
    onFocus={() => setShowSuggestions(true)}
    placeholder="Enter your question here..."
    rows={4}
    className="w-full p-4 border-2 border-black text-black rounded-xl focus:border-red-600 outline-none transition-all font-medium resize-none"
  />

  {/* Similar Questions Suggestions */}
  {showSuggestions && contentFormData.questionText.trim().length >= 3 && (
    <div className="mt-2 bg-white border-2 border-gray-300 rounded-xl shadow-lg max-h-64 overflow-y-auto">
      {isSearching ? (
        <div className="p-4 text-center text-gray-500">Searching similar questions...</div>
      ) : similarQuestions.length > 0 ? (
        <>
          <div className="sticky top-0 bg-gray-50 px-4 py-2 border-b border-gray-200 flex justify-between items-center">
            <span className="text-xs font-bold text-gray-600">SIMILAR QUESTIONS FOUND</span>
            <button
              onClick={() => setShowSuggestions(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X size={16} />
            </button>
          </div>
          {similarQuestions.map((question, index) => (
            <div
              key={index}
              className="p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
              onClick={() => {
                // Optional: auto-fill or just show for reference
                setShowSuggestions(false);
              }}
            >
              <div className="flex items-start gap-2">
                <span className="text-xs font-bold text-red-600 mt-1">#{question.questionId}</span>
                <div className="flex-1">
                  <p className="text-sm text-gray-800 line-clamp-2">{question.questionText}</p>
                  <div className="flex gap-2 mt-1 text-xs text-gray-500">
                    <span>{question.selectedclass}</span>
                    <span>•</span>
                    <span>{question.selectedsubject}</span>
                    {question.examType && (
                      <>
                        <span>•</span>
                        <span>{question.examType}</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </>
      ) : (
        <div className="p-4 text-center text-gray-500">No similar questions found</div>
      )}
    </div>
  )}


          {/* Question Image Upload */}
          <div className="mt-4">
            <label className="block text-sm font-bold text-gray-600 mb-2">Upload Question Image (Optional)</label>
            {questionImagePreview ? (
              <div className="relative">
                <img src={questionImagePreview} alt="Question" className="w-full max-h-64 object-contain rounded-xl border-2 border-gray-300" />
                <button
                  onClick={removeQuestionImage}
                  className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-red-600 transition-all">
                <ImageIcon size={40} className="text-gray-400 mb-2" />
                <span className="text-sm text-gray-500">Click to upload image</span>
                <input type="file" accept="image/*" onChange={handleQuestionImageUpload} className="hidden" />
              </label>
            )}
          </div>
        </div>

        {/* Options */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Options (MCQ Format)
          </label>
          <div className="space-y-4">
            {contentFormData.options.map((option, index) => (
              <div key={index} className="border-2 border-gray-200 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-red-600 text-white font-bold px-3 py-1 rounded-lg">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <input
                    type="text"
                    value={option.text}
                    onChange={(e) => handleOptionTextChange(index, e.target.value)}
                    placeholder={`Enter option ${String.fromCharCode(65 + index)}...`}
                    className="flex-1 p-3 border-2 border-black text-black rounded-lg focus:border-red-600 outline-none transition-all font-medium"
                  />
                </div>

                {/* Option Image Upload */}
                {optionImagePreviews[index] ? (
                  <div className="relative mt-2">
                    <img src={optionImagePreviews[index]!} alt={`Option ${index + 1}`} className="w-full max-h-32 object-contain rounded-lg border-2 border-gray-300" />
                    <button
                      onClick={() => removeOptionImage(index)}
                      className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full hover:bg-red-700 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center w-full h-20 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-red-600 transition-all mt-2">
                    <ImageIcon size={24} className="text-gray-400 mr-2" />
                    <span className="text-sm text-gray-500">Upload image for option {String.fromCharCode(65 + index)}</span>
                    <input type="file" accept="image/*" onChange={(e) => handleOptionImageUpload(index, e)} className="hidden" />
                  </label>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Correct Answers */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Select Correct Answer(s)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {contentFormData.options.map((_, index) => (
              <button
                key={index}
                onClick={() => toggleCorrectAnswer(index)}
                className={`py-3 rounded-xl font-bold border-2 transition-all ${
                  contentFormData.correctAnswers.includes(index)
                    ? 'bg-green-600 border-green-600 text-white'
                    : 'border-gray-100 text-gray-500 hover:border-green-200'
                }`}
              >
                Option {String.fromCharCode(65 + index)}
              </button>
            ))}
          </div>
        </div>

        {/* Explanation */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Explanation
          </label>
          <textarea
            value={contentFormData.explanationText}
            onChange={(e) => setContentFormData({ ...contentFormData, explanationText: e.target.value })}
            placeholder="Type the explanation here..."
            rows={5}
            className="w-full p-4 border-2 border-black text-black rounded-xl focus:border-red-600 outline-none transition-all font-medium resize-none"
          />

          {/* Explanation Image */}
          <div className="mt-4">
            <label className="block text-sm font-bold text-gray-600 mb-2">Upload Screenshot/Image</label>
            {explanationImagePreview ? (
              <div className="relative">
                <img src={explanationImagePreview} alt="Explanation" className="w-full max-h-64 object-contain rounded-xl border-2 border-gray-300" />
                <button
                  onClick={removeExplanationImage}
                  className="absolute top-2 right-2 bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-red-600 transition-all">
                <ImageIcon size={40} className="text-gray-400 mb-2" />
                <span className="text-sm text-gray-500">Click to upload screenshot</span>
                <input type="file" accept="image/*" onChange={handleExplanationImageUpload} className="hidden" />
              </label>
            )}
          </div>

          {/* Explanation File */}
          <div className="mt-4">
            <label className="block text-sm font-bold text-gray-600 mb-2">Upload PDF or Other File</label>
            <label className="flex items-center justify-center w-full h-24 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-red-600 transition-all">
              <FileText size={32} className="text-gray-400 mr-3" />
              <div className="text-center">
                <span className="text-sm text-gray-500 block">
                  {contentFormData.explanationFile ? contentFormData.explanationFile.name : 'Click to upload PDF or file'}
                </span>
                {contentFormData.explanationFile && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      setContentFormData({ ...contentFormData, explanationFile: null });
                    }}
                    className="text-xs text-red-600 hover:underline mt-1"
                  >
                    Remove file
                  </button>
                )}
              </div>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setContentFormData({ ...contentFormData, explanationFile: file });
                }}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Video Solution */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Upload Video Solution
          </label>
          <label className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-red-600 transition-all">
            <Video size={40} className="text-gray-400 mr-3" />
            <div className="text-center">
              <span className="text-sm text-gray-500 block">
                {contentFormData.solutionVideo ? contentFormData.solutionVideo.name : 'Click to upload video'}
              </span>
              {contentFormData.solutionVideo && (
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setContentFormData({ ...contentFormData, solutionVideo: null });
                  }}
                  className="text-xs text-red-600 hover:underline mt-1"
                >
                  Remove video
                </button>
              )}
            </div>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setContentFormData({ ...contentFormData, solutionVideo: file });
              }}
              className="hidden"
            />
          </label>
        </div>
        {/* ADD PREVIEW SECTION HERE */}
        <PreviewSection
          questionId={contentFormData.questionId}
          questionText={contentFormData.questionText}
          questionImage={contentFormData.questionImage}
          options={contentFormData.options}
          correctAnswers={contentFormData.correctAnswers}
          examType={examType}
          examYear={examYear}
          questionImagePreview={questionImagePreview}
          optionImagePreviews={optionImagePreviews}
        />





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
          Send for Approval
        </button>
      </div>
    </div>
  );
};

export default QuestionContentForm;