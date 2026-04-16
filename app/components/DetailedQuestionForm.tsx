"use client";

import React, { useState, useEffect } from 'react';

type QuestionDetailsForm = {
  selectedchapter: string;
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

type DetailedQuestionFormProps = {
  detailsFormData: QuestionDetailsForm;
  setDetailsFormData: React.Dispatch<React.SetStateAction<QuestionDetailsForm>>;
  topics: string[];
  setTopics: React.Dispatch<React.SetStateAction<string[]>>;
  newTopic: string;
  setNewTopic: React.Dispatch<React.SetStateAction<string>>;
  examTypes: string[];
  setExamTypes: React.Dispatch<React.SetStateAction<string[]>>;
  newExamType: string;
  setNewExamType: React.Dispatch<React.SetStateAction<string>>;
  onSubmit: () => void;
  onBack: () => void;
  selectedSubject: string;
  saveMessage: { type: 'success' | 'error', text: string } | null;
};

const DetailedQuestionForm: React.FC<DetailedQuestionFormProps> = ({
  detailsFormData,
  setDetailsFormData,
  topics,
  setTopics,
  newTopic,
  setNewTopic,
  examTypes,
  setExamTypes,
  newExamType,
  setNewExamType,
  onSubmit,
  onBack,
  selectedSubject,
  saveMessage
}) => {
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

  const [newChapter, setNewChapter] = useState('');

  {/*const subjectChapterMapping: Record<string, string[]> = {
    'Physics': ['Electrostatics', 'Electric Potential', 'Current Electricity', 'Magnetism', 'Electromagnetic Induction', 'Optics', 'Modern Physics', 'Thermodynamics', 'Mechanics', 'Waves'],
    'Chemistry': ['Atomic Structure', 'Chemical Bonding', 'Thermodynamics', 'Equilibrium', 'Electrochemistry', 'Organic Chemistry', 'Coordination Compounds', 'Surface Chemistry'],
    'Maths': ['Sets and Relations', 'Functions', 'Algebra', 'Calculus', 'Differentiation', 'Integration', 'Differential Equations', 'Vectors', 'Matrices', 'Probability', 'Statistics', 'Trigonometry'],
    'Biology': ['Cell Biology', 'Genetics', 'Evolution', 'Plant Physiology', 'Human Physiology', 'Ecology', 'Biotechnology', 'Reproduction'],
    'Science': ['Matter', 'Force and Motion', 'Energy', 'Light', 'Sound', 'Electricity', 'Living Organisms', 'Environment'],
    'Social Science': ['History', 'Geography', 'Civics', 'Economics'],
  };*/}
  const subjectChapterMapping: { [key: string]: string[] } = {
  Physics: [
    'Mechanics',
    'Thermodynamics',
    'Optics',
    'Electricity and Magnetism',
    'Modern Physics',
    'Waves and Sound'
  ],
  Chemistry: [
    'Physical Chemistry',
    'Organic Chemistry',
    'Inorganic Chemistry',
    'Chemical Bonding',
    'Thermodynamics',
    'Electrochemistry'
  ],
  Maths: [
    'Algebra',
    'Calculus',
    'Trigonometry',
    'Coordinate Geometry',
    'Vectors',
    'Probability and Statistics'
  ],
  Biology: [
    'Cell Biology',
    'Genetics',
    'Evolution',
    'Ecology',
    'Human Physiology',
    'Plant Physiology'
  ],
  SST: [
    'History',
    'Geography',
    'Political Science',
    'Economics',
    'Sociology',
    'Civics'
  ]
};
useEffect(() => {
  if (selectedSubject && detailsFormData.selectedchapter) {
    const availableTopics = chapterTopicMapping[selectedSubject]?.[detailsFormData.selectedchapter] || [];
    setTopics(availableTopics);
  } else {
    setTopics([]);
  }
}, [selectedSubject, detailsFormData.selectedchapter]);

{/*
  const chapterTopicMapping: Record<string, string[]> = {
    // Physics topics
    'Electrostatics': ['Electric Charge', 'Coulombs Law', 'Electric Field', 'Gauss Law', 'Electric Dipole'],
    'Electric Potential': ['Potential Energy', 'Potential Difference', 'Equipotential Surfaces', 'Capacitance'],
    'Optics': ['Reflection', 'Refraction', 'Lenses', 'Mirrors', 'Wave Optics', 'Ray Optics'],
    'Mechanics': ['Kinematics', 'Laws of Motion', 'Work Energy Power', 'Rotational Motion', 'Gravitation'],
    
    // Maths topics
    'Integration': ['Indefinite Integration', 'Definite Integration', 'Integration by Parts', 'Integration by Substitution'],
    'Differentiation': ['Limits', 'Derivatives', 'Chain Rule', 'Product Rule', 'Quotient Rule'],
    'Algebra': ['Quadratic Equations', 'Polynomials', 'Sequences and Series', 'Complex Numbers'],
    
    // Chemistry topics
    'Atomic Structure': ['Atomic Models', 'Quantum Numbers', 'Electronic Configuration', 'Periodic Table'],
    'Organic Chemistry': ['Hydrocarbons', 'Functional Groups', 'Nomenclature', 'Isomerism', 'Reactions'],
    
    // Add more as needed...
  };*/}

  const chapterTopicMapping: { [key: string]: { [key: string]: string[] } } = {
  Physics: {
    'Mechanics': ['Kinematics', 'Laws of Motion', 'Work Energy Power', 'Rotational Motion', 'Gravitation'],
    'Thermodynamics': ['Heat Transfer', 'Laws of Thermodynamics', 'Kinetic Theory', 'Thermal Properties'],
    'Optics': ['Ray Optics', 'Wave Optics', 'Optical Instruments'],
    'Electricity and Magnetism': ['Electrostatics', 'Current Electricity', 'Magnetism', 'Electromagnetic Induction'],
    'Modern Physics': ['Dual Nature', 'Atoms', 'Nuclei', 'Semiconductors'],
    'Waves and Sound': ['Wave Motion', 'Sound Waves', 'Doppler Effect']
  },
  Chemistry: {
    'Physical Chemistry': ['Atomic Structure', 'Chemical Equilibrium', 'Ionic Equilibrium', 'Thermodynamics'],
    'Organic Chemistry': ['Hydrocarbons', 'Haloalkanes', 'Alcohols Phenols Ethers', 'Carbonyl Compounds'],
    'Inorganic Chemistry': ['Periodic Table', 'Chemical Bonding', 'Coordination Compounds', 's-block Elements'],
    'Chemical Bonding': ['Ionic Bonding', 'Covalent Bonding', 'Metallic Bonding', 'Molecular Orbital Theory'],
    'Thermodynamics': ['First Law', 'Second Law', 'Gibbs Free Energy', 'Entropy'],
    'Electrochemistry': ['Redox Reactions', 'Electrochemical Cells', 'Conductance', 'Batteries']
  },
  Maths: {
    'Algebra': ['Complex Numbers', 'Quadratic Equations', 'Sequences and Series', 'Binomial Theorem'],
    'Calculus': ['Limits', 'Derivatives', 'Integration', 'Differential Equations'],
    'Trigonometry': ['Trigonometric Ratios', 'Identities', 'Equations', 'Inverse Trigonometric Functions'],
    'Coordinate Geometry': ['Straight Lines', 'Circles', 'Parabola', 'Ellipse', 'Hyperbola'],
    'Vectors': ['Vector Algebra', 'Scalar and Vector Products', '3D Geometry'],
    'Probability and Statistics': ['Probability', 'Statistics', 'Permutations and Combinations']
  },
  Biology: {
    'Cell Biology': ['Cell Structure', 'Cell Division', 'Biomolecules', 'Cell Cycle'],
    'Genetics': ['Mendelian Genetics', 'Molecular Basis', 'DNA Replication', 'Gene Expression'],
    'Evolution': ['Origin of Life', 'Natural Selection', 'Adaptation', 'Speciation'],
    'Ecology': ['Ecosystem', 'Biodiversity', 'Environmental Issues', 'Population Ecology'],
    'Human Physiology': ['Digestion', 'Respiration', 'Circulation', 'Excretion', 'Nervous System'],
    'Plant Physiology': ['Photosynthesis', 'Respiration', 'Plant Growth', 'Mineral Nutrition']
  },
  SST: {
    'History': ['Ancient India', 'Medieval India', 'Modern India', 'World History'],
    'Geography': ['Physical Geography', 'Human Geography', 'Indian Geography', 'World Geography'],
    'Political Science': ['Indian Constitution', 'Political Theory', 'Government Systems', 'International Relations'],
    'Economics': ['Microeconomics', 'Macroeconomics', 'Indian Economy', 'Development'],
    'Sociology': ['Social Institutions', 'Social Change', 'Social Stratification', 'Culture'],
    'Civics': ['Rights and Duties', 'Democracy', 'Governance', 'Justice']
  }
};

  const handleAddTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTopic.trim() !== '' && !topics.includes(newTopic)) {
      setTopics([...topics, newTopic.trim()]);
      setDetailsFormData({ ...detailsFormData, topic: newTopic.trim() });
      setNewTopic('');
    }
  };

  const handleAddExamType = (e: React.FormEvent) => {
    e.preventDefault();
    if (newExamType.trim() !== '' && !examTypes.includes(newExamType)) {
      setExamTypes([...examTypes, newExamType.trim()]);
      setDetailsFormData({ ...detailsFormData, examType: newExamType.trim() });
      setNewExamType('');
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-10 border-t-8 border-red-600">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 tracking-tight">Additional Question Details</h2>
        <button onClick={onBack} className="text-red-600 font-bold hover:bg-red-50 px-4 py-2 rounded-lg transition-colors">
          ← Back
        </button>
      </div>

      <div className="space-y-10">
        {/* Chapter Selection */}
       {/* <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Select Chapter
          </label>
          {!selectedSubject ? (
            <div className="p-4 bg-gray-50 rounded-xl text-center text-gray-500 font-medium">
              Please select a subject first
            </div>
          ) : (
            <select
              value={selectedChapter}
              className="w-full p-4 border-2 border-black text-black rounded-xl focus:border-red-600 focus:outline-none text-lg font-medium transition-all bg-white"
              onChange={(e) => {
                setSelectedChapter(e.target.value);
                setDetailsFormData({ ...detailsFormData, topic: '' }); // Reset topic when chapter changes
              }}
            >
              <option value="">-- Select Chapter --</option>
              {(subjectChapterMapping[selectedSubject] || []).map((chapter) => (
                <option key={chapter} value={chapter}>{chapter}</option>
              ))}
            </select>
          )}
        </div>*/}
{/* Chapter Selection */}
<div>
  <label className="block text-sm font-bold text-gray-700 mb-2">
    Chapter <span className="text-red-600">*</span>
  </label>
  <select
    value={detailsFormData.selectedchapter}
    onChange={(e) => setDetailsFormData({ ...detailsFormData, selectedchapter: e.target.value, topic: '' })}
    className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:border-red-600 focus:ring-2 focus:ring-red-100 outline-none transition-all"
    required
  >
    <option value="">Select Chapter</option>
    {subjectChapterMapping[selectedSubject]?.map((chapter) => (
      <option key={chapter} value={chapter}>{chapter}</option>
    ))}
  </select>
</div>

       

        {/* Topic Selection - Updated */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Select Topic
          </label>
          {!detailsFormData.selectedchapter ? (
            <div className="p-4 bg-gray-50 rounded-xl text-center text-gray-500 font-medium">
              Please select a chapter first
            </div>
          ) : (
            <select
              value={detailsFormData.topic}
              className="w-full p-4 border-2 border-black text-black rounded-xl focus:border-red-600 focus:outline-none text-lg font-medium transition-all bg-white"
              onChange={(e) => setDetailsFormData({ ...detailsFormData, topic: e.target.value })}
            >
              <option value="">-- Select Topic --</option>
              {/* Predefined topics from chapter */}
              {(chapterTopicMapping[selectedSubject] as { [key: string]: string[] })?.[detailsFormData.selectedchapter]?.map((topic: string) => (
                <option key={topic} value={topic}>{topic}</option>
              ))}
              {/* Custom topics added by user */}
              {topics.filter(t => !(chapterTopicMapping[selectedSubject] as { [key: string]: string[] })?.[detailsFormData.selectedchapter]?.includes(t)).map((topic: string) => (
                <option key={topic} value={topic}>{topic} (Custom)</option>
              ))}
            </select>
          )}
          {detailsFormData.topic && (
            <p className="mt-2 text-sm text-gray-500 italic">
              Selected: <span className="text-red-600 font-bold">{detailsFormData.topic}</span>
            </p>
          )}
        </div>

        {/* Add New Topic Option */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Add New Topic (Optional)
          </label>
          <div className="flex gap-2 mb-4">
            <input 
              type="text"
              value={newTopic}
              onChange={(e) => setNewTopic(e.target.value)}
              placeholder="Type new topic name..."
              className="flex-1 p-4 border-2 border-black text-black rounded-xl focus:border-red-600 outline-none transition-all font-medium"
            />
            <button 
              onClick={handleAddTopic}
              className="px-6 bg-gray-900 text-white font-bold rounded-xl hover:bg-red-600 transition-colors uppercase text-sm tracking-widest"
            >
              Add +
            </button>
          </div>
        </div>

        {/* Exam Type & Year */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Select Previous Year Type
          </label>
          <div className="flex gap-2 mb-4">
            <input 
              type="text"
              value={newExamType}
              onChange={(e) => setNewExamType(e.target.value)}
              placeholder="Type new exam type..."
              className="flex-1 p-4 border-2 border-black text-black rounded-xl focus:border-red-600 outline-none transition-all font-medium"
            />
            <button 
              onClick={handleAddExamType}
              className="px-6 bg-gray-900 text-white font-bold rounded-xl hover:bg-red-600 transition-colors uppercase text-sm tracking-widest"
            >
              Add +
            </button>
          </div>
          <select
            value={detailsFormData.examType}
            className="w-full p-4 border-2 border-black text-black rounded-xl focus:border-red-600 focus:outline-none text-lg font-medium transition-all bg-white mb-4"
            onChange={(e) => setDetailsFormData({ ...detailsFormData, examType: e.target.value })}
          >
            <option value="">-- Select Exam Type --</option>
            {examTypes.map((exam) => (
              <option key={exam} value={exam}>{exam}</option>
            ))}
          </select>
          <input 
            type="text"
            value={detailsFormData.examYear}
            onChange={(e) => setDetailsFormData({ ...detailsFormData, examYear: e.target.value })}
            placeholder="Enter year (e.g., 2024)"
            className="w-full p-4 border-2 border-black text-black rounded-xl focus:border-red-600 outline-none transition-all font-medium"
          />
        </div>

        {/* Difficulty Level */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Select Difficulty Level
          </label>
          <div className="grid grid-cols-3 gap-2">
            {difficulties.map((diff) => (
              <button
                key={diff}
                onClick={() => setDetailsFormData({ ...detailsFormData, difficulty: diff })}
                className={`py-3 rounded-xl font-bold border-2 transition-all ${
                  detailsFormData.difficulty === diff 
                    ? 'bg-red-600 border-red-600 text-white' 
                    : 'border-gray-100 text-gray-500 hover:border-red-200'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* Is Graphical */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Is the question graphical?
          </label>
          <div className="grid grid-cols-2 gap-2">
            {['Yes', 'No'].map((option) => (
              <button
                key={option}
                onClick={() => setDetailsFormData({ ...detailsFormData, isGraphical: option })}
                className={`py-3 rounded-xl font-bold border-2 transition-all ${
                  detailsFormData.isGraphical === option 
                    ? 'bg-red-600 border-red-600 text-white' 
                    : 'border-gray-100 text-gray-500 hover:border-red-200'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Time Taking */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Time Taking
          </label>
          <div className="grid grid-cols-3 gap-2">
            {timeTakingOptions.map((time) => (
              <button
                key={time}
                onClick={() => setDetailsFormData({ ...detailsFormData, timeTaking: time })}
                className={`py-3 rounded-xl font-bold border-2 transition-all ${
                  detailsFormData.timeTaking === time 
                    ? 'bg-red-600 border-red-600 text-white' 
                    : 'border-gray-100 text-gray-500 hover:border-red-200'
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Expected Time */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Expected Time to Solve
          </label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-2">Minutes</label>
              <input 
                type="number"
                min="0"
                value={detailsFormData.expectedTimeMin}
                onChange={(e) => setDetailsFormData({ ...detailsFormData, expectedTimeMin: Number(e.target.value) })}
                className="w-full p-4 border-2 border-black text-black rounded-xl focus:border-red-600 outline-none transition-all font-medium"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-2">Seconds</label>
              <input 
                type="number"
                min="0"
                max="59"
                value={detailsFormData.expectedTimeSec}
                onChange={(e) => setDetailsFormData({ ...detailsFormData, expectedTimeSec: Number(e.target.value) })}
                className="w-full p-4 border-2 border-black text-black rounded-xl focus:border-red-600 outline-none transition-all font-medium"
              />
            </div>
          </div>
        </div>

        {/* Marks */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
              Expected Marks (Correct)
            </label>
            <input 
              type="number"
              value={detailsFormData.correctMarks}
              onChange={(e) => setDetailsFormData({ ...detailsFormData, correctMarks: Number(e.target.value) })}
              placeholder="e.g., 4"
              className="w-full p-4 border-2 border-black text-black rounded-xl focus:border-red-600 outline-none transition-all font-medium"
            />
          </div>
          <div>
            <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
              Negative Marks (Wrong)
            </label>
            <input 
              type="number"
              step="0.1"
              value={detailsFormData.negativeMarks}
              onChange={(e) => setDetailsFormData({ ...detailsFormData, negativeMarks: Number(e.target.value) })}
              placeholder="e.g., -1"
              className="w-full p-4 border-2 border-black text-black rounded-xl focus:border-red-600 outline-none transition-all font-medium"
            />
          </div>
        </div>

        {/* Is Formula Based */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Is the question formula based?
          </label>
          <div className="grid grid-cols-2 gap-2">
            {['Yes', 'No'].map((option) => (
              <button
                key={option}
                onClick={() => setDetailsFormData({ ...detailsFormData, isFormulaBased: option })}
                className={`py-3 rounded-xl font-bold border-2 transition-all ${
                  detailsFormData.isFormulaBased === option 
                    ? 'bg-red-600 border-red-600 text-white' 
                    : 'border-gray-100 text-gray-500 hover:border-red-200'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Question Type */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-4">
            Select Type of Question
          </label>
          <select
            value={detailsFormData.questionType}
            className="w-full p-4 border-2 border-black text-black rounded-xl focus:border-red-600 focus:outline-none text-lg font-medium transition-all bg-white"
            onChange={(e) => setDetailsFormData({ ...detailsFormData, questionType: e.target.value })}
          >
            <option value="">-- Select Question Type --</option>
            {questionTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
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
          Save Question Details
        </button>
      </div>
    </div>
  );
};

export default DetailedQuestionForm;