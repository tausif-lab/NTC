// components/owncomp/ExamCreator.tsx
"use client";

import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import axios from "axios";
import QuestionFilterPanel from "./QuestionFilterPanel";
import ExamPreview from "./ExamPreview";

interface Section {
  sectionId: string;
  sectionName: string;
  sectionInstructions: string;
  questions: Array<{
    questionId: number;
    marks: number;
    negativeMarks: number;
    orderInSection: number;
  }>;
}

interface ExamData {
  examTitle: string;
  examClass: string[];
  examDescription: string;
  metadata: {
    totalMarks: number;
    duration: number;
    generalInstructions: string[];
  };
  sections: Section[];
}
interface ExamCreatorProps {
  onFilterChange?: (filters: any) => void;
  onSearch?: () => void;
  isLoading?: boolean;
  filteredQuestions?: any[];
  pagination?: any;
  onPageChange?: (page: number) => void;
  onPreview?: (question: any) => void;
}

const ExamCreator: React.FC<ExamCreatorProps> = ({
  onFilterChange,
  onSearch,
  isLoading,
  filteredQuestions,
  pagination,
  onPageChange,
  onPreview,
}) => {
  const [examData, setExamData] = useState<ExamData>({
    examTitle: "",
    examClass: [],
    examDescription: "",
    metadata: {
      totalMarks: 0,
      duration: 0,
      generalInstructions: [""],
    },
    sections: [],
  });

  const [activeSection, setActiveSection] = useState<string | null>(null);
  //Addition of new state
  const [selectedQuestionIds, setSelectedQuestionIds] = useState<number[]>([]);
  const [currentSection, setCurrentSection] = useState<string>(""); // Track which section is adding questions
  const [showFilterPanel, setShowFilterPanel] = useState(false);
  const [currentStep, setCurrentStep] = useState<
    "basic" | "sections" | "preview"
  >("basic");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedExamId, setSavedExamId] = useState<string | null>(null);
  const [classOptions] = useState(["11", "12", "Dropper"]);
  const addSection = () => {
    const newSection: Section = {
      sectionId: `SEC_${Date.now()}`,
      sectionName: `Section ${String.fromCharCode(65 + examData.sections.length)}`,
      sectionInstructions: "",
      questions: [],
    };
    setExamData((prev) => ({
      ...prev,
      sections: [...prev.sections, newSection],
    }));
  };
  const removeSection = (sectionId: string) => {
    if (confirm("Are you sure you want to remove this section?")) {
      setExamData((prev) => ({
        ...prev,
        sections: prev.sections.filter((s) => s.sectionId !== sectionId),
      }));
    }
  };

  const removeQuestion = (sectionId: string, questionId: number) => {
    setExamData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) => {
        if (section.sectionId === sectionId) {
          return {
            ...section,
            questions: section.questions
              .filter((q) => q.questionId !== questionId)
              .map((q, idx) => ({ ...q, orderInSection: idx + 1 })),
          };
        }
        return section;
      }),
    }));
  };

  const updateSectionField = (
    sectionId: string,
    field: "sectionName" | "sectionInstructions",
    value: string,
  ) => {
    setExamData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) =>
        section.sectionId === sectionId
          ? { ...section, [field]: value }
          : section,
      ),
    }));
  };

  const handleQuestionsSelected = (
    sectionId: string,
    questionIds: number[],
    marksConfig: { marks: number; negativeMarks: number },
  ) => {
    setExamData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) => {
        if (section.sectionId === sectionId) {
          const newQuestions = questionIds.map((qId, index) => ({
            questionId: qId,
            marks: marksConfig.marks,
            negativeMarks: marksConfig.negativeMarks,
            orderInSection: section.questions.length + index + 1,
          }));
          return {
            ...section,
            questions: [...section.questions, ...newQuestions],
          };
        }
        return section;
      }),
    }));
    setShowFilterPanel(false);
  };
  /*
  const saveExam = async () => {
    try {
      const response = await axios.post("/api/exams/create", examData);
      // Handle success
    } catch (error) {
      // Handle error
    }
  };*/
  const saveExam = async () => {
    try {
      setLoading(true);
      setError(null);

      // Add createdBy field (you'll need to get this from your auth context)
      const examPayload = {
        ...examData,
        createdBy: "CURRENT_USER_ID", // Replace with actual user ID from auth
      };

      const response = await axios.post("/api/exams/create", examPayload);

      if (response.data.success) {
        setSavedExamId(response.data.examId);
        alert(`Exam saved successfully! Exam ID: ${response.data.examId}`);
        // Optionally redirect or reset form
      }
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to save exam");
      console.error("Save error:", error);
    } finally {
      setLoading(false);
    }
  };
  const addQuestionsToSection = (sectionId: string, questionIds: number[]) => {
    setExamData((prev) => ({
      ...prev,
      sections: prev.sections.map((section) => {
        if (section.sectionId === sectionId) {
          const existingQuestionIds = section.questions.map(
            (q) => q.questionId,
          );
          const newQuestions = questionIds
            .filter((id) => !existingQuestionIds.includes(id))
            .map((id, index) => ({
              questionId: id,
              marks: 4, // Default marks, can be edited later
              negativeMarks: 1,
              orderInSection: section.questions.length + index + 1,
            }));

          return {
            ...section,
            questions: [...section.questions, ...newQuestions],
          };
        }
        return section;
      }),
    }));

    // Clear selection after adding
    setSelectedQuestionIds([]);
  };

  const generatePreview = async () => {
    setCurrentStep("preview");
    // Fetch and resolve all questions
  };

  return (
    <div className="space-y-6 text-black">
      {/* Step Indicator */}
      <div className="flex items-center gap-4 mb-8">
        <div
          className={`flex items-center gap-2 ${currentStep === "basic" ? "text-red-600" : "text-gray-500"}`}
        >
          <span className="font-bold">1</span> Basic Info
        </div>
        <div
          className={`flex items-center gap-2 ${currentStep === "sections" ? "text-red-600" : "text-gray-500"}`}
        >
          <span className="font-bold">2</span> Add Sections
        </div>
        <div
          className={`flex items-center gap-2 ${currentStep === "preview" ? "text-red-600" : "text-gray-500"}`}
        >
          <span className="font-bold">3</span> Preview & Save
        </div>
      </div>
      {currentStep === "basic" && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold">Basic Exam Information</h3>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">
              Exam Title *
            </label>
            <input
              type="text"
              placeholder="e.g., JEE Main Mock Test 2025"
              value={examData.examTitle}
              onChange={(e) =>
                setExamData((prev) => ({ ...prev, examTitle: e.target.value }))
              }
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Target Class *
            </label>
            <div className="flex gap-3">
              {classOptions.map((cls) => (
                <label
                  key={cls}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={examData.examClass.includes(cls)}
                    onChange={(e) => {
                      setExamData((prev) => ({
                        ...prev,
                        examClass: e.target.checked
                          ? [...prev.examClass, cls]
                          : prev.examClass.filter((c) => c !== cls),
                      }));
                    }}
                    className="w-4 h-4 text-red-600 rounded focus:ring-red-500"
                  />
                  <span>{cls}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Exam Description
            </label>
            <textarea
              placeholder="Brief description of the exam..."
              value={examData.examDescription}
              onChange={(e) =>
                setExamData((prev) => ({
                  ...prev,
                  examDescription: e.target.value,
                }))
              }
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Duration (minutes) *
              </label>
              <input
                type="number"
                placeholder="180"
                value={examData.metadata.duration || ""}
                onChange={(e) =>
                  setExamData((prev) => ({
                    ...prev,
                    metadata: {
                      ...prev.metadata,
                      duration: parseInt(e.target.value) || 0,
                    },
                  }))
                }
                className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                min="1"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Total Marks
              </label>
              <input
                type="number"
                placeholder="Auto-calculated"
                value={examData.metadata.totalMarks || ""}
                className="w-full p-3 border rounded-lg bg-gray-100"
                disabled
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              General Instructions
            </label>
            {examData.metadata.generalInstructions.map((instruction, idx) => (
              <div key={idx} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={instruction}
                  onChange={(e) => {
                    const newInstructions = [
                      ...examData.metadata.generalInstructions,
                    ];
                    newInstructions[idx] = e.target.value;
                    setExamData((prev) => ({
                      ...prev,
                      metadata: {
                        ...prev.metadata,
                        generalInstructions: newInstructions,
                      },
                    }));
                  }}
                  placeholder={`Instruction ${idx + 1}`}
                  className="flex-1 p-3 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                {examData.metadata.generalInstructions.length > 1 && (
                  <button
                    onClick={() => {
                      const newInstructions =
                        examData.metadata.generalInstructions.filter(
                          (_, i) => i !== idx,
                        );
                      setExamData((prev) => ({
                        ...prev,
                        metadata: {
                          ...prev.metadata,
                          generalInstructions: newInstructions,
                        },
                      }));
                    }}
                    className="p-3 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 size={20} />
                  </button>
                )}
              </div>
            ))}
            <button
              onClick={() => {
                setExamData((prev) => ({
                  ...prev,
                  metadata: {
                    ...prev.metadata,
                    generalInstructions: [
                      ...prev.metadata.generalInstructions,
                      "",
                    ],
                  },
                }));
              }}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium"
            >
              + Add Instruction
            </button>
          </div>

          <button
            onClick={() => {
              if (
                !examData.examTitle ||
                examData.examClass.length === 0 ||
                !examData.metadata.duration
              ) {
                setError(
                  "Please fill all required fields (Title, Class, Duration)",
                );
                return;
              }
              setError(null);
              setCurrentStep("sections");
            }}
            className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
          >
            Next: Add Sections
          </button>
        </div>
      )}

      {currentStep === "sections" && (
        <div>
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-bold">Configure Sections</h3>
              <p className="text-sm text-gray-600 mt-1">
                Add sections and questions to build your exam
              </p>
            </div>
            <button
              onClick={addSection}
              className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              <Plus size={20} /> Add Section
            </button>
          </div>

          {examData.sections.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
              <p className="text-gray-500 mb-4">No sections added yet</p>
              <button
                onClick={addSection}
                className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Add Your First Section
              </button>
            </div>
          ) : (
            examData.sections.map((section, idx) => (
              <div
                key={section.sectionId}
                className="border-2 border-gray-200 p-6 rounded-lg mb-4 hover:border-red-300 transition-colors"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1 space-y-3">
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Section Name
                      </label>
                      <input
                        type="text"
                        value={section.sectionName}
                        onChange={(e) =>
                          updateSectionField(
                            section.sectionId,
                            "sectionName",
                            e.target.value,
                          )
                        }
                        placeholder="e.g., Section A - Physics"
                        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">
                        Section Instructions
                      </label>
                      <textarea
                        value={section.sectionInstructions}
                        onChange={(e) =>
                          updateSectionField(
                            section.sectionId,
                            "sectionInstructions",
                            e.target.value,
                          )
                        }
                        placeholder="Instructions for this section..."
                        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        rows={2}
                      />
                    </div>
                  </div>
                  <button
                    onClick={() => removeSection(section.sectionId)}
                    className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Remove section"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-medium">
                      Questions: {section.questions.length}
                      <span className="text-gray-500 ml-2">
                        (
                        {section.questions.reduce((sum, q) => sum + q.marks, 0)}{" "}
                        marks)
                      </span>
                    </p>
                  </div>

                  {section.questions.length > 0 ? (
                    <div className="space-y-2 max-h-60 overflow-y-auto">
                      {section.questions
                        .sort((a, b) => a.orderInSection - b.orderInSection)
                        .map((q) => (
                          <div
                            key={q.questionId}
                            className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                          >
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-medium text-gray-500">
                                #{q.orderInSection}
                              </span>
                              <span className="font-medium">
                                Question ID: {q.questionId}
                              </span>
                              <span className="text-sm text-gray-600">
                                {q.marks} marks
                                {q.negativeMarks > 0 &&
                                  ` | -${q.negativeMarks} negative`}
                              </span>
                            </div>
                            <button
                              onClick={() =>
                                removeQuestion(section.sectionId, q.questionId)
                              }
                              className="text-red-600 hover:bg-red-50 p-2 rounded transition-colors"
                              title="Remove question"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500 italic">
                      No questions added yet
                    </p>
                  )}
                </div>

                <button
  onClick={() => {
    setActiveSection(section.sectionId);
    setCurrentSection(section.sectionId);
    setShowFilterPanel(true);
  }}
  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
>
  <Plus size={20} /> Add Questions
</button>
              </div>
            ))
          )}

          <div className="flex gap-4 mt-6">
            <button
              onClick={() => setCurrentStep("basic")}
              className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              ← Back
            </button>
            <button
              onClick={() => {
                if (examData.sections.length === 0) {
                  setError("Please add at least one section");
                  return;
                }
                if (examData.sections.some((s) => s.questions.length === 0)) {
                  setError("All sections must have at least one question");
                  return;
                }
                setError(null);
                generatePreview();
              }}
              disabled={examData.sections.length === 0}
              className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
            >
              Preview Exam →
            </button>
          </div>
        </div>
      )}

      {currentStep === "preview" && (
        <div className="space-y-4">
          <div className="border-2 border-gray-200 rounded-lg p-6 bg-gray-50">
            <h3 className="text-xl font-bold mb-4">Exam Preview</h3>

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-red-600"></div>
                <p className="mt-4 text-gray-600">Loading preview...</p>
              </div>
            ) : savedExamId ? (
              <ExamPreview
                examId={savedExamId}
                onClose={() => setCurrentStep("sections")}
                onDownloadPDF={() => {}}
              />
            ) : (
              <div>
                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="font-bold text-lg">{examData.examTitle}</h4>
                    <p className="text-gray-600">{examData.examDescription}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div className="bg-white p-3 rounded">
                      <span className="text-gray-600">Classes:</span>
                      <p className="font-medium">
                        {examData.examClass.join(", ")}
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded">
                      <span className="text-gray-600">Duration:</span>
                      <p className="font-medium">
                        {examData.metadata.duration} mins
                      </p>
                    </div>
                    <div className="bg-white p-3 rounded">
                      <span className="text-gray-600">Total Marks:</span>
                      <p className="font-medium">
                        {examData.sections.reduce(
                          (sum, s) =>
                            sum +
                            s.questions.reduce((qSum, q) => qSum + q.marks, 0),
                          0,
                        )}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h5 className="font-medium mb-2">Sections Overview:</h5>
                    {examData.sections.map((section, idx) => (
                      <div
                        key={section.sectionId}
                        className="bg-white p-3 rounded mb-2"
                      >
                        <p className="font-medium">{section.sectionName}</p>
                        <p className="text-sm text-gray-600">
                          {section.questions.length} questions •
                          {section.questions.reduce(
                            (sum, q) => sum + q.marks,
                            0,
                          )}{" "}
                          marks
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
              {error}
            </div>
          )}

          <div className="flex gap-4">
            <button
              onClick={() => setCurrentStep("sections")}
              className="px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              disabled={loading}
            >
              ← Back to Edit
            </button>
            <button
              onClick={saveExam}
              disabled={loading || !!savedExamId}
              className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Saving...
                </>
              ) : savedExamId ? (
                "✓ Exam Saved"
              ) : (
                "Save Exam"
              )}
            </button>
          </div>
        </div>
      )}
      {showFilterPanel && activeSection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg max-w-6xl w-full max-h-[90vh] overflow-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">
                Select Questions for{" "}
                {
                  examData.sections.find((s) => s.sectionId === activeSection)
                    ?.sectionName
                }
              </h3>
              <button
                onClick={() => setShowFilterPanel(false)}
                className="text-gray-600 hover:text-gray-800 text-2xl font-bold w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded"
              >
                ×
              </button>
            </div>

            {/* Your QuestionFilterPanel component goes here *
            <QuestionFilterPanel
              onFilterChange={(filters) => {
                // Handle filter changes if needed
              }}
              onSearch={() => {
                // Handle search if needed
              }}
              isLoading={loading}
              filteredQuestions={[]} // Pass empty array or fetch data
              pagination={{
                currentPage: 1,
                totalPages: 1,
                totalQuestions: 0,
                hasMore: false,
              }}
              onPageChange={(page) => {
                // Handle pagination
              }}
              onPreview={(question) => {
                // Handle preview
              }}
              selectionMode={true}
              onQuestionsSelected={(questionIds) =>
                handleQuestionsSelected(activeSection, questionIds, {
                  marks: 1,
                  negativeMarks: 0,
                })
              }
              selectedQuestionIds={
                examData.sections
                  .find((s) => s.sectionId === activeSection)
                  ?.questions.map((q) => q.questionId) || []
              }
            />*/}
            <QuestionFilterPanel
              onFilterChange={onFilterChange}
              onSearch={onSearch}
              isLoading={isLoading}
              filteredQuestions={filteredQuestions || []}
              pagination={
                pagination || {
                  currentPage: 1,
                  totalPages: 0,
                  totalQuestions: 0,
                  hasMore: false,
                }
              }
              onPageChange={onPageChange || (() => {})}
              onPreview={onPreview || (() => {})}
              selectionMode={true}
              selectedQuestionIds={selectedQuestionIds}
              onQuestionsSelected={(questionIds) => {
                setSelectedQuestionIds(questionIds);
                // Add questions to the current section
                addQuestionsToSection(currentSection, questionIds);
                setShowFilterPanel(false); // new added
              }}
            />

            <div className="flex justify-end gap-3 mt-4 pt-4 border-t">
              <button
                onClick={() => setShowFilterPanel(false)}
                className="px-6 py-2 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamCreator;
