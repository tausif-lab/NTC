"use client";

 import React, { useEffect, useState, useRef, useCallback } from "react";
import { X, Download, Printer } from "lucide-react";
import axios from "axios";
import InstituteHeader from "@/lib/Header_examsheet";
import ExamWatermark from "@/lib/ExamWatermark";

type QuestionReference = {
  questionId: number;
  marks: number;
  negativeMarks: number;
  orderInSection: number;
  questionData?: any; // Resolved question data
};

type Section = {
  sectionId: string;
  sectionName: string;
  sectionInstructions: string;
  questions: QuestionReference[];
};

/*type ExamPreviewProps = {
  examId: string | null;
  onClose: () => void;
  onDownloadPDF: () => void;
};*/
type ExamPreviewProps = {
      examId: string | null;
      onClose: () => void;
    };

const ExamPreview: React.FC<ExamPreviewProps> = ({
  examId,
  onClose,

}) => {
  const [examData, setExamData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const pagesRef = useRef<(HTMLDivElement | null)[]>([]);
      const [isDownloading, setIsDownloading] = useState(false);

  useEffect(() => {
    if (examId) {
      fetchExamPreview();
    }
  }, [examId]);
  // Add this inside the component, before the return statement
  useEffect(() => {
    // Add print styles
    const style = document.createElement("style");
    style.textContent = `
    @media print {
      .page-break {
        page-break-after: always;
      }
      
      @page {
        size: A4;
        margin: 0;
      }
    }
  `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const handleDownloadPDF = useCallback(async () => {
        try {
          setIsDownloading(true);
          const { default: html2canvas } = await import("html2canvas");
          const { default: jsPDF } = await import("jspdf");

          const pdf = new jsPDF("p", "mm", "a4");
          const pages = pagesRef.current.filter(Boolean) as HTMLDivElement[];

          for (let i = 0; i < pages.length; i++) {
            const pageEl = pages[i];
            const canvas = await html2canvas(pageEl, {
              scale: 2,
              useCORS: true,
              allowTaint: true,
              logging: false,
            });

            const imgData = canvas.toDataURL("image/png");
            const pdfWidth = 210;
            const pdfHeight = 297;

            if (i > 0) pdf.addPage();
            pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
          }

          pdf.save(`Exam_${examId}.pdf`);
        } catch (error) {
          console.error("PDF download failed:", error);
        } finally {
          setIsDownloading(false);
        }
      }, [examId]);
  const fetchExamPreview = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/exams/${examId}/preview`);
      if (response.data.success) {
        setExamData(response.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch exam preview:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!examId) return null;

  // Build a global question number map: questionId → global number (1, 2, 3…)
  const globalQuestionNumberMap: Record<number, number> = {};
  let globalCounter = 0;
  examData?.sections?.forEach((section: any) => {
    [...section.questions]
      .sort((a: any, b: any) => a.orderInSection - b.orderInSection)
      .forEach((qRef: any) => {
        if (qRef.questionData) {
          globalCounter++;
          globalQuestionNumberMap[qRef.questionData.questionId] = globalCounter;
        }
      });
  });

  // Split all content into A4 pages (approx 297mm height, 20mm top+bottom padding → ~257mm usable)
  // We measure content eagerly by estimating per-question height in "mm" units.
  const A4_USABLE_HEIGHT_MM = 237; // 297 - 20(top) - 20(bottom) - 20(footer reserve)
  // First page has extra header overhead (institute header + exam header + instructions)
  const FIRST_PAGE_OVERHEAD_MM = 80;

  type PageItem =
    | { type: "header" }
    | { type: "section-header"; section: any }
    | { type: "question"; qRef: any; section: any };

  const pages: PageItem[][] = [];
  let currentPage: PageItem[] = [{ type: "header" }];
  let usedHeight = FIRST_PAGE_OVERHEAD_MM;

  examData?.sections?.forEach((section: any) => {
    // Estimate section header height
    const sectionHeaderHeight = section.sectionInstructions ? 22 : 14;

    if (
      usedHeight + sectionHeaderHeight > A4_USABLE_HEIGHT_MM &&
      currentPage.length > 1
    ) {
      pages.push(currentPage);
      currentPage = [];
      usedHeight = 0;
    }
    currentPage.push({ type: "section-header", section });
    usedHeight += sectionHeaderHeight;

    const sorted = [...section.questions].sort(
      (a: any, b: any) => a.orderInSection - b.orderInSection,
    );

    sorted.forEach((qRef: any) => {
      if (!qRef.questionData) return;
      // Estimate question height: base + image + options
      let qHeight = 28; // base question text + marks
      if (qRef.questionData.questionImage) qHeight += 55;
      const hasOptionImages = [0, 1, 2, 3].some(
        (i) => qRef.questionData[`option${i}Image`],
      );
      qHeight += hasOptionImages ? 40 : 16;

      if (
        usedHeight + qHeight > A4_USABLE_HEIGHT_MM &&
        currentPage.length > 0
      ) {
        pages.push(currentPage);
        currentPage = [];
        usedHeight = 0;
      }
      currentPage.push({ type: "question", qRef, section });
      usedHeight += qHeight;
    });
  });
  if (currentPage.length > 0) pages.push(currentPage);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-xl p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading exam preview...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-6xl w-full max-h-[95vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b-4 border-red-600 p-6 flex justify-between items-center">
          <h2 className="text-3xl font-bold text-gray-800">Exam Preview</h2>
          <div className="flex gap-3">
           {/* <button
              onClick={onDownloadPDF}
              className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 font-bold"
            >
              <Download size={20} /> Download PDF
            </button>*/}
            <button
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download size={20} /> {isDownloading ? "Generating..." : "Download PDF"}
            </button>
            <button
              onClick={onClose}
              className="text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors font-bold"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1 p-8">
          <div className="mx-auto" style={{ width: "210mm" }}>
            {pages.map((pageItems, pageIdx) => {
              const isFirstPage = pageIdx === 0;
              const isLastPage = pageIdx === pages.length - 1;
              // Track which section headers have already been rendered
              let lastRenderedSectionId: string | null = null;

              return (
                <div
                  key={pageIdx}
                  ref={(el) => { pagesRef.current[pageIdx] = el; }}
                  className="relative bg-white mx-auto mb-8 shadow-lg overflow-hidden page-break"
                  style={{
                    width: "210mm",
                    minHeight: "297mm",
                    padding: "20mm",
                    paddingTop: "5mm",
                    fontFamily: "Times New Roman, serif",
                    pageBreakAfter: "always",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {/* Watermark */}
                  <ExamWatermark />

                  <div className="relative z-10 flex-1 ">
                    {/* Institute Header — only on page 1 */}
                    {isFirstPage && (
                      <div className="first-page-only -mt-4">
                        <InstituteHeader />
                      </div>
                    )}

                    {/* Exam Header — only on page 1 */}
                    {isFirstPage && (
                      <>
                        <div className="text-center border-b-2 border-black pb-2 mb-2 mt-1">
                          <h1 className="text-2xl font-bold uppercase mb-1 ">
                            {examData?.examTitle}
                          </h1>
                          <div className="flex justify-between text-sm mt-1">
                            <div className="text-left">
                              <p>
                                <strong>Class:</strong>{" "}
                                {examData?.examClass?.join(", ")}
                              </p>
                              <p>
                                <strong>Date:</strong>{" "}
                                {new Date(
                                  examData?.metadata?.examDate,
                                ).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="text-right">
                              <p>
                                <strong>Total Marks:</strong>{" "}
                                {examData?.metadata?.totalMarks}
                              </p>
                              <p>
                                <strong>Duration:</strong>{" "}
                                {examData?.metadata?.duration} minutes
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* General Instructions */}
                        {examData?.metadata?.generalInstructions?.length >
                          0 && (
                          <div className="mb-3">
                            <h3 className="font-bold text-lg mb-2 underline">
                              General Instructions:
                            </h3>
                            <ol className="list-decimal list-inside space-y-1 text-sm">
                              {examData.metadata.generalInstructions.map(
                                (instruction: any, idx: number) => (
                                  <li key={idx}>{instruction}</li>
                                ),
                              )}
                            </ol>
                          </div>
                        )}
                      </>
                    )}

                    {/* Render page items */}
                    <div className="space-y-6">
                      {pageItems.map((item, itemIdx) => {
                        if (item.type === "header") return null; // handled above

                        if (item.type === "section-header") {
                          lastRenderedSectionId = item.section.sectionId;
                          return (
                            <div
                              key={`sh-${item.section.sectionId}-p${pageIdx}`}
                              className="mb-2"
                            >
                              <div className="bg-gray-100 border border-gray-400 p-4">
                                <h2 className="text-xl font-bold">
                                  {item.section.sectionName}
                                </h2>
                                {item.section.sectionInstructions && (
                                  <p className="text-sm mt-2 italic">
                                    {item.section.sectionInstructions}
                                  </p>
                                )}
                              </div>
                            </div>
                          );
                        }

                        if (item.type === "question") {
                          const { qRef } = item;
                          const question = qRef.questionData;
                          if (!question) return null;

                          const options = [
                            {
                              text: question.option0Text,
                              image: question.option0Image,
                            },
                            {
                              text: question.option1Text,
                              image: question.option1Image,
                            },
                            {
                              text: question.option2Text,
                              image: question.option2Image,
                            },
                            {
                              text: question.option3Text,
                              image: question.option3Image,
                            },
                          ];

                          // Global sequential number
                          const globalNum =
                            globalQuestionNumberMap[question.questionId];

                          return (
                            <div
                              key={`q-${question.questionId}`}
                              className="border-l-4 border-gray-300 pl-4"
                            >
                              <div className="flex justify-between items-start mb-1">
                                <div className="flex-1">
                                  <div className="flex items-baseline gap-2">
                                    <span className="font-bold">
                                      Q{globalNum}.
                                    </span>
                                    <p
                                      className="flex-1"
                                      style={{ textAlign: "justify" }}
                                    >
                                      {question.questionText}
                                    </p>
                                  </div>
                                </div>

                                <div className="ml-4 text-right text-sm border-l-2 border-gray-300 pl-4 whitespace-nowrap">
                                  {question.examType && (
                                    <div className="text-xs mt-1 text-gray-600">
                                      {question.examType}
                                    </div>
                                  )}
                                  {question.examYear && (
                                    <div className="text-xs text-gray-600">
                                      {question.examYear}
                                    </div>
                                  )}
                                </div>
                              </div>

                              {question.questionImage && (
                                <div className="mb-3 flex justify-center">
                                  <img
                                    src={question.questionImage}
                                    alt="Question"
                                    className="max-w-full max-h-48 object-contain border border-gray-300"
                                  />
                                </div>
                              )}

                              <div className="ml-6 grid grid-cols-2 gap-x-8 gap-y-2">
                                {options.map((option, optIdx) => (
                                  <div
                                    key={optIdx}
                                    className="flex items-start gap-2"
                                  >
                                    <span className="font-semibold">
                                      ({String.fromCharCode(97 + optIdx)})
                                    </span>
                                    <div className="flex-1">
                                      <p>{option.text}</p>
                                      {option.image && (
                                        <img
                                          src={option.image}
                                          alt={`Option ${String.fromCharCode(65 + optIdx)}`}
                                          className="mt-1 max-w-full max-h-20 object-contain border border-gray-300"
                                        />
                                      )}
                                    </div>
                                  </div>
                                ))}
                                

                              </div>
                            </div>
                          );
                        }

                        return null;
                      })}
                    </div>

                    {/* END OF PAPER footer — only on last page */}
                    {isLastPage && (
                      <div className="mt-4 pt-3 border-t-2 border-black text-center text-sm text-gray-600">
                        <p>*** END OF QUESTION PAPER ***</p>
                      </div>
                    )}
                  </div>

                  {/*Page Number — bottom-right of every page */}
                  <div className="text-right text-sm text-gray-600 mt-1">
                    Page {pageIdx + 1} of {pages.length}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamPreview;
