"use client";

import React, { useState, useEffect } from "react";
import { Search, Filter, X } from "lucide-react";

type FilterOptions = {
  subjects: string[];
  chapters: string[];
  topics: string[];
  examTypes: string[];
  difficulties: string[];
  timeTakings: string[];
  years: string[];
};

type FilterState = {
  selectedclass: string;
  selectedsubject: string;
  selectedchapter: string;
  topic: string;
  examType: string;
  examYear: string;
  difficulty: string;
  timeTaking: string;
  searchText: string;
};

type QuestionFilterPanelProps = {
  onFilterChange: (filters: FilterState) => void;
  onSearch: () => void;
  isLoading?: boolean;
  filteredQuestions: Question[]; // ADD THIS
  pagination: {
    // ADD THIS
    currentPage: number;
    totalPages: number;
    totalQuestions: number;
    hasMore: boolean;
  };
  onPageChange: (page: number) => void; // ADD THIS
  onPreview: (question: Question) => void; // ADD THIS
  selectionMode?: boolean; // Enable multi-select
  onQuestionsSelected?: (questionIds: number[]) => void;
  selectedQuestionIds?: number[];
};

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
  selectedsubject: string;
  selectedchapter: string;
  topic: string;
  difficulty: string;
  timeTaking: string;
};
const CLASSES = ["6", "7", "8", "9", "10", "11", "12", "Dropper"];

// ==================== CONSTANTS ====================
// Add these constants after imports and before the component

// Class to Subject Mapping
const classSubjectMapping: Record<string, string[]> = {
  "6": ["Maths", "Science", "Social Science"],
  "7": ["Maths", "Science", "Social Science"],
  "8": ["Maths", "Science", "Social Science"],
  "9": ["Maths", "Physics", "Chemistry", "Biology"],
  "10": ["Maths", "Physics", "Chemistry", "Biology"],
  "11": ["Maths", "Physics", "Chemistry", "Biology"],
  "12": ["Maths", "Physics", "Chemistry", "Biology"],
  Dropper: ["Maths", "Physics", "Chemistry", "Biology"],
};

// Subject to Chapter Mapping
const subjectChapterMapping: { [key: string]: string[] } = {
  Physics: [
    "Mechanics",
    "Thermodynamics",
    "Optics",
    "Electricity and Magnetism",
    "Modern Physics",
    "Waves and Sound",
  ],
  Chemistry: [
    "Physical Chemistry",
    "Organic Chemistry",
    "Inorganic Chemistry",
    "Chemical Bonding",
    "Thermodynamics",
    "Electrochemistry",
  ],
  Maths: [
    "Algebra",
    "Calculus",
    "Trigonometry",
    "Coordinate Geometry",
    "Vectors",
    "Probability and Statistics",
  ],
  Biology: [
    "Cell Biology",
    "Genetics",
    "Evolution",
    "Ecology",
    "Human Physiology",
    "Plant Physiology",
  ],
  Science: [
    "Matter",
    "Force and Motion",
    "Energy",
    "Light",
    "Sound",
    "Electricity",
    "Living Organisms",
    "Environment",
  ],
  "Social Science": ["History", "Geography", "Civics", "Economics"],
  SST: [
    "History",
    "Geography",
    "Political Science",
    "Economics",
    "Sociology",
    "Civics",
  ],
};

// Chapter to Topic Mapping
const chapterTopicMapping: { [key: string]: { [key: string]: string[] } } = {
  Physics: {
    Mechanics: [
      "Kinematics",
      "Laws of Motion",
      "Work Energy Power",
      "Rotational Motion",
      "Gravitation",
    ],
    Thermodynamics: [
      "Heat Transfer",
      "Laws of Thermodynamics",
      "Kinetic Theory",
      "Thermal Properties",
    ],
    Optics: ["Ray Optics", "Wave Optics", "Optical Instruments"],
    "Electricity and Magnetism": [
      "Electrostatics",
      "Current Electricity",
      "Magnetism",
      "Electromagnetic Induction",
    ],
    "Modern Physics": ["Dual Nature", "Atoms", "Nuclei", "Semiconductors"],
    "Waves and Sound": ["Wave Motion", "Sound Waves", "Doppler Effect"],
  },
  Chemistry: {
    "Physical Chemistry": [
      "Atomic Structure",
      "Chemical Equilibrium",
      "Ionic Equilibrium",
      "Thermodynamics",
    ],
    "Organic Chemistry": [
      "Hydrocarbons",
      "Haloalkanes",
      "Alcohols Phenols Ethers",
      "Carbonyl Compounds",
    ],
    "Inorganic Chemistry": [
      "Periodic Table",
      "Chemical Bonding",
      "Coordination Compounds",
      "s-block Elements",
    ],
    "Chemical Bonding": [
      "Ionic Bonding",
      "Covalent Bonding",
      "Metallic Bonding",
      "Molecular Orbital Theory",
    ],
    Thermodynamics: ["First Law", "Second Law", "Gibbs Free Energy", "Entropy"],
    Electrochemistry: [
      "Redox Reactions",
      "Electrochemical Cells",
      "Conductance",
      "Batteries",
    ],
  },
  Maths: {
    Algebra: [
      "Complex Numbers",
      "Quadratic Equations",
      "Sequences and Series",
      "Binomial Theorem",
    ],
    Calculus: [
      "Limits",
      "Derivatives",
      "Integration",
      "Differential Equations",
    ],
    Trigonometry: [
      "Trigonometric Ratios",
      "Identities",
      "Equations",
      "Inverse Trigonometric Functions",
    ],
    "Coordinate Geometry": [
      "Straight Lines",
      "Circles",
      "Parabola",
      "Ellipse",
      "Hyperbola",
    ],
    Vectors: ["Vector Algebra", "Scalar and Vector Products", "3D Geometry"],
    "Probability and Statistics": [
      "Probability",
      "Statistics",
      "Permutations and Combinations",
    ],
  },
  Biology: {
    "Cell Biology": [
      "Cell Structure",
      "Cell Division",
      "Biomolecules",
      "Cell Cycle",
    ],
    Genetics: [
      "Mendelian Genetics",
      "Molecular Basis",
      "DNA Replication",
      "Gene Expression",
    ],
    Evolution: [
      "Origin of Life",
      "Natural Selection",
      "Adaptation",
      "Speciation",
    ],
    Ecology: [
      "Ecosystem",
      "Biodiversity",
      "Environmental Issues",
      "Population Ecology",
    ],
    "Human Physiology": [
      "Digestion",
      "Respiration",
      "Circulation",
      "Excretion",
      "Nervous System",
    ],
    "Plant Physiology": [
      "Photosynthesis",
      "Respiration",
      "Plant Growth",
      "Mineral Nutrition",
    ],
  },
  Science: {
    Matter: ["States of Matter", "Atoms and Molecules", "Structure of Atom"],
    "Force and Motion": ["Motion", "Force", "Gravitation"],
    Energy: ["Work and Energy", "Power", "Conservation of Energy"],
    Light: ["Reflection", "Refraction", "Human Eye"],
    Sound: ["Production of Sound", "Propagation of Sound", "Human Ear"],
    Electricity: ["Electric Current", "Electric Circuits", "Magnetic Effects"],
    "Living Organisms": ["Cell Structure", "Tissues", "Life Processes"],
    Environment: ["Natural Resources", "Pollution", "Ecosystem"],
  },
  "Social Science": {
    History: ["Ancient India", "Medieval India", "Modern India"],
    Geography: ["Earth", "Climate", "Natural Resources", "Agriculture"],
    Civics: ["Democracy", "Government", "Rights", "Constitution"],
    Economics: ["Economic Systems", "Money", "Globalization"],
  },
  SST: {
    History: [
      "Ancient India",
      "Medieval India",
      "Modern India",
      "World History",
    ],
    Geography: [
      "Physical Geography",
      "Human Geography",
      "Indian Geography",
      "World Geography",
    ],
    "Political Science": [
      "Indian Constitution",
      "Political Theory",
      "Government Systems",
      "International Relations",
    ],
    Economics: [
      "Microeconomics",
      "Macroeconomics",
      "Indian Economy",
      "Development",
    ],
    Sociology: [
      "Social Institutions",
      "Social Change",
      "Social Stratification",
      "Culture",
    ],
    Civics: ["Rights and Duties", "Democracy", "Governance", "Justice"],
  },
};

// Static Filter Options
const EXAM_TYPES = ["JEE Mains", "NEET", "JEE Adv.", "Boards"];
const DIFFICULTIES = ["Easy", "Medium", "Hard"];
const TIME_TAKING_OPTIONS = ["Short", "Medium", "Lengthy"];

const QuestionFilterPanel: React.FC<QuestionFilterPanelProps> = ({
  onFilterChange,
  onSearch,
  isLoading = false,
  filteredQuestions = [], // DEFAULT: empty array
  pagination = {
    // DEFAULT: pagination object
    currentPage: 1,
    totalPages: 1,
    totalQuestions: 0,
    hasMore: false,
  },
  onPageChange = () => {}, // DEFAULT: no-op function
  onPreview = () => {}, // DEFAULT: no-op function
  selectionMode = false,
  onQuestionsSelected,
  selectedQuestionIds = [],
}) => {
  // ==================== STATE INITIALIZATION ====================
  const [filters, setFilters] = useState<FilterState>({
    selectedclass: "",
    selectedsubject: "",
    selectedchapter: "",
    topic: "",
    examType: "",
    examYear: "",
    difficulty: "",
    timeTaking: "",
    searchText: "",
  });

  const [selectedQuestions, setSelectedQuestions] = useState<Set<number>>(
    new Set(selectedQuestionIds),
  );
  useEffect(() => {
    setSelectedQuestions(new Set(selectedQuestionIds));
  }, [selectedQuestionIds]); // new added
  const toggleQuestionSelection = (questionId: number) => {
    setSelectedQuestions((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const selectAll = () => {
    const allIds = filteredQuestions.map((q) => q.questionId);
    setSelectedQuestions(new Set(allIds));
  };

  const clearSelection = () => {
    setSelectedQuestions(new Set());
  };

  const [filterOptions, setFilterOptions] = useState<FilterOptions>({
    subjects: [],
    chapters: [],
    topics: [],
    examTypes: [],
    difficulties: [],
    timeTakings: [],
    years: [],
  });

  const [isLoadingOptions, setIsLoadingOptions] = useState(false);

  // Fetch filter options based on current selections
  const fetchFilterOptions = async () => {
    setIsLoadingOptions(true);
    try {
      // Initialize options from constants
      let subjects: string[] = [];
      let chapters: string[] = [];
      let topics: string[] = [];
      let examTypes: string[] = EXAM_TYPES;
      let difficulties: string[] = DIFFICULTIES;
      let timeTakings: string[] = TIME_TAKING_OPTIONS;
      let years: string[] = [];

      // Get subjects based on selected class
      if (filters.selectedclass) {
        subjects = classSubjectMapping[filters.selectedclass] || [];
      }

      // Get chapters based on selected subject
      if (filters.selectedsubject) {
        chapters = subjectChapterMapping[filters.selectedsubject] || [];
      }

      // Get topics based on selected subject and chapter
      if (filters.selectedsubject && filters.selectedchapter) {
        topics =
          chapterTopicMapping[filters.selectedsubject]?.[
            filters.selectedchapter
          ] || [];
      }

      // Fetch additional dynamic options from API (years, etc.)
      const params = new URLSearchParams();
      if (filters.selectedclass) params.append("class", filters.selectedclass);
      if (filters.selectedsubject)
        params.append("subject", filters.selectedsubject);
      if (filters.selectedchapter)
        params.append("chapter", filters.selectedchapter);

      const response = await fetch(`/api/filter/filter-options?${params}`);
      const data = await response.json();

      if (data.success) {
        // Merge API data with local constants
        // API should return years and any custom subjects/chapters/topics
        years = data.data.years || [];

        // Optionally merge with API-provided options (if any custom ones exist)
        if (data.data.subjects && data.data.subjects.length > 0) {
          subjects = [...new Set([...subjects, ...data.data.subjects])];
        }
        if (data.data.chapters && data.data.chapters.length > 0) {
          chapters = [...new Set([...chapters, ...data.data.chapters])];
        }
        if (data.data.topics && data.data.topics.length > 0) {
          topics = [...new Set([...topics, ...data.data.topics])];
        }
      }

      setFilterOptions({
        subjects: subjects.sort(),
        chapters: chapters.sort(),
        topics: topics.sort(),
        examTypes,
        difficulties,
        timeTakings,
        years: years.sort((a, b) => b.localeCompare(a)), // Latest first
      });
    } catch (error) {
      console.error("Failed to fetch filter options:", error);

      // Fallback to constants if API fails
      setFilterOptions({
        subjects: filters.selectedclass
          ? (classSubjectMapping[filters.selectedclass] || []).sort()
          : [],
        chapters: filters.selectedsubject
          ? (subjectChapterMapping[filters.selectedsubject] || []).sort()
          : [],
        topics:
          filters.selectedsubject && filters.selectedchapter
            ? (
                chapterTopicMapping[filters.selectedsubject]?.[
                  filters.selectedchapter
                ] || []
              ).sort()
            : [],
        examTypes: EXAM_TYPES,
        difficulties: DIFFICULTIES,
        timeTakings: TIME_TAKING_OPTIONS,
        years: [],
      });
    } finally {
      setIsLoadingOptions(false);
    }
  };

  // Fetch options when hierarchical filters change
  useEffect(() => {
    fetchFilterOptions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filters.selectedclass, filters.selectedsubject, filters.selectedchapter]);

  // Notify parent of filter changes
  useEffect(() => {
    onFilterChange(filters);
  }, [filters]);

  const updateFilter = (key: keyof FilterState, value: string) => {
    setFilters((prev) => {
      const newFilters = { ...prev, [key]: value };

      // Reset dependent filters on hierarchy change
      if (key === "selectedclass") {
        newFilters.selectedsubject = "";
        newFilters.selectedchapter = "";
        newFilters.topic = "";
      } else if (key === "selectedsubject") {
        newFilters.selectedchapter = "";
        newFilters.topic = "";
      } else if (key === "selectedchapter") {
        newFilters.topic = "";
      }

      return newFilters;
    });
  };

  const clearFilters = () => {
    setFilters({
      selectedclass: "",
      selectedsubject: "",
      selectedchapter: "",
      topic: "",
      examType: "",
      examYear: "",
      difficulty: "",
      timeTaking: "",
      searchText: "",
    });
  };

  const hasActiveFilters = Object.entries(filters).some(
    ([key, value]) => key !== "searchText" && value !== "",
  );

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 border-t-8 border-red-600">
      <div className="flex justify-between text-black items-center mb-6">
        <h2 className="text-3xl font-bold text-black flex items-center gap-3">
          <Filter size={32} className="text-red-600" />
          Filter Questions
        </h2>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-2 text-red-600 font-bold hover:bg-red-50 px-4 py-2 rounded-lg transition-colors"
          >
            <X size={20} />
            Clear All
          </button>
        )}
      </div>
      {/* Search Bar */}
      <div className="mb-6">
        <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-3">
          Search by Text
        </label>
        <div className="relative">
          <input
            type="text"
            value={filters.searchText}
            onChange={(e) => updateFilter("searchText", e.target.value)}
            placeholder="Search in questions, topics, chapters..."
            className="w-full p-4 pl-12 border-2 text-black border-gray-300 rounded-xl focus:border-red-600 outline-none transition-all"
          />
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 text-black"
            size={20}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Class Selection */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-3">
            Class
          </label>
          <select
            value={filters.selectedclass}
            onChange={(e) => updateFilter("selectedclass", e.target.value)}
            className="w-full p-4 border-2 text-black border-gray-300 rounded-xl focus:border-red-600 outline-none transition-all bg-white"
          >
            <option value="">-- Select Class --</option>
            {CLASSES.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        {/* Subject Selection */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-3">
            Subject
          </label>
          <select
            value={filters.selectedsubject}
            onChange={(e) => updateFilter("selectedsubject", e.target.value)}
            disabled={!filters.selectedclass || isLoadingOptions}
            className="w-full p-4 border-2 text-black border-gray-300 rounded-xl focus:border-red-600 outline-none transition-all bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">-- Select Subject --</option>
            {filterOptions.subjects.map((sub) => (
              <option key={sub} value={sub}>
                {sub}
              </option>
            ))}
          </select>
        </div>

        {/* Chapter Selection */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-3">
            Chapter
          </label>
          <select
            value={filters.selectedchapter}
            onChange={(e) => updateFilter("selectedchapter", e.target.value)}
            disabled={!filters.selectedsubject || isLoadingOptions}
            className="w-full p-4 border-2 text-black border-gray-300 rounded-xl focus:border-red-600 outline-none transition-all bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">-- Select Chapter --</option>
            {filterOptions.chapters.map((ch) => (
              <option key={ch} value={ch}>
                {ch}
              </option>
            ))}
          </select>
        </div>

        {/* Topic Selection */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-3">
            Topic
          </label>
          <select
            value={filters.topic}
            onChange={(e) => updateFilter("topic", e.target.value)}
            disabled={!filters.selectedchapter || isLoadingOptions}
            className="w-full p-4 border-2 text-black border-gray-300 rounded-xl focus:border-red-600 outline-none transition-all bg-white disabled:bg-gray-100 disabled:cursor-not-allowed"
          >
            <option value="">-- Select Topic --</option>
            {filterOptions.topics.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>

        {/* Exam Type */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-3">
            Exam Type
          </label>
          <select
            value={filters.examType}
            onChange={(e) => updateFilter("examType", e.target.value)}
            className="w-full p-4 border-2 text-black border-gray-300 rounded-xl focus:border-red-600 outline-none transition-all bg-white"
          >
            <option value="">-- All Exams --</option>
            {filterOptions.examTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Exam Year */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-3">
            Exam Year
          </label>
          <select
            value={filters.examYear}
            onChange={(e) => updateFilter("examYear", e.target.value)}
            className="w-full p-4 border-2 text-black border-gray-300 rounded-xl focus:border-red-600 outline-none transition-all bg-white"
          >
            <option value="">-- All Years --</option>
            {filterOptions.years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Difficulty */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-3">
            Difficulty
          </label>
          <select
            value={filters.difficulty}
            onChange={(e) => updateFilter("difficulty", e.target.value)}
            className="w-full p-4 border-2 text-black border-gray-300 rounded-xl focus:border-red-600 outline-none transition-all bg-white"
          >
            <option value="">-- All Levels --</option>
            {filterOptions.difficulties.map((diff) => (
              <option key={diff} value={diff}>
                {diff}
              </option>
            ))}
          </select>
        </div>

        {/* Time Taking */}
        <div>
          <label className="block text-xs font-black text-red-600 uppercase tracking-[0.2em] mb-3">
            Time Taking
          </label>
          <select
            value={filters.timeTaking}
            onChange={(e) => updateFilter("timeTaking", e.target.value)}
            className="w-full p-4 border-2 text-black border-gray-300 rounded-xl focus:border-red-600 outline-none transition-all bg-white"
          >
            <option value="">-- All Durations --</option>
            {filterOptions.timeTakings.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>
      </div>
      {/* ADD THIS SECTION - Bulk Selection Controls */}
      {selectionMode && filteredQuestions.length > 0 && (
        <div className="flex items-center justify-between gap-4 mb-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex gap-3">
            <button
              onClick={selectAll}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 font-medium text-sm"
            >
              Select All ({filteredQuestions.length})
            </button>
            <button
              onClick={clearSelection}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 font-medium text-sm"
              disabled={selectedQuestions.size === 0}
            >
              Clear
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600 font-medium">
              {selectedQuestions.size} selected
            </span>
            <button
              onClick={() =>
                onQuestionsSelected?.(Array.from(selectedQuestions))
              }
              className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 font-bold disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={selectedQuestions.size === 0}
            >
              Add {selectedQuestions.size} Questions to Section
            </button>
          </div>
        </div>
      )}
      .{/* Search Button */}
      <button
        onClick={onSearch}
        disabled={isLoading}
        className="w-full mt-8 bg-red-600 text-white py-5 rounded-2xl text-xl font-black uppercase tracking-widest hover:bg-red-700 shadow-xl shadow-red-100 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-3"
      >
        {isLoading ? (
          <>
            <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin" />
            Searching...
          </>
        ) : (
          <>
            <Search size={24} />
            Search Questions
          </>
        )}
      </button>
      {/* Results Section */}
      {filteredQuestions.length > 0 && (
        <div className="bg-gray-50 rounded-2xl p-6 mt-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-gray-800">
              Found {pagination.totalQuestions} Question
              {pagination.totalQuestions !== 1 ? "s" : ""}
            </h3>
            <span className="text-sm text-gray-500 font-medium">
              Page {pagination.currentPage} of {pagination.totalPages}
            </span>
          </div>

          <div className="space-y-3">
            {filteredQuestions.map((q) => (
              <div
                key={q.questionId}
                className="flex items-center justify-between p-5 bg-white border-2 border-gray-200 rounded-xl hover:border-red-600 hover:shadow-md transition-all group"
              >
                {selectionMode && (
                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      checked={selectedQuestions.has(q.questionId)}
                      onChange={() => toggleQuestionSelection(q.questionId)}
                      className="w-5 h-5 mt-1 cursor-pointer accent-red-600"
                    />
                  </div>
                )}
                <div className="flex-1 pr-4">
                  <div className="flex items-start gap-3">
                    <span className="font-black text-red-600 text-sm mt-1 min-w-15">
                      Q#{q.questionId}
                    </span>
                    <div className="flex-1">
                      <p className="text-gray-800 leading-relaxed line-clamp-2">
                        {q.questionText}
                      </p>
                      <div className="flex gap-3 mt-2 text-xs text-gray-500">
                        <span className="bg-gray-100 px-2 py-1 rounded font-medium">
                          {q.selectedsubject}
                        </span>
                        {q.selectedchapter && (
                          <span className="bg-gray-100 px-2 py-1 rounded font-medium">
                            {q.selectedchapter}
                          </span>
                        )}
                        {q.difficulty && (
                          <span
                            className={`px-2 py-1 rounded font-medium ${
                              q.difficulty === "Easy"
                                ? "bg-green-100 text-green-700"
                                : q.difficulty === "Medium"
                                  ? "bg-yellow-100 text-yellow-700"
                                  : "bg-red-100 text-red-700"
                            }`}
                          >
                            {q.difficulty}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => onPreview(q)}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold hover:bg-red-700 transition-colors text-sm"
                  >
                    Preview
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          {pagination.totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-8">
              <button
                onClick={() => onPageChange(pagination.currentPage - 1)}
                disabled={pagination.currentPage === 1}
                className="px-4 py-2 rounded-lg font-bold bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>

              <div className="flex gap-1">
                {[...Array(Math.min(pagination.totalPages, 7))].map((_, i) => {
                  let pageNum;
                  if (pagination.totalPages <= 7) {
                    pageNum = i + 1;
                  } else if (pagination.currentPage <= 4) {
                    pageNum = i + 1;
                  } else if (
                    pagination.currentPage >=
                    pagination.totalPages - 3
                  ) {
                    pageNum = pagination.totalPages - 6 + i;
                  } else {
                    pageNum = pagination.currentPage - 3 + i;
                  }

                  return (
                    <button
                      key={i}
                      onClick={() => onPageChange(pageNum)}
                      className={`px-4 py-2 rounded-lg font-bold transition-colors ${
                        pagination.currentPage === pageNum
                          ? "bg-red-600 text-white"
                          : "bg-gray-200 hover:bg-gray-300 text-gray-700"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => onPageChange(pagination.currentPage + 1)}
                disabled={pagination.currentPage === pagination.totalPages}
                className="px-4 py-2 rounded-lg font-bold bg-gray-200 hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>
      )}
      {/* Empty State */}
      {!isLoading && filteredQuestions.length === 0 && filters.searchText && (
        <div className="text-center py-16 bg-gray-50 rounded-2xl mt-6">
          <Search size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-xl font-bold text-gray-700 mb-2">
            No Questions Found
          </h3>
          <p className="text-gray-500">Try adjusting your filter criteria</p>
        </div>
      )}
    </div>
  );
};

export default QuestionFilterPanel;
