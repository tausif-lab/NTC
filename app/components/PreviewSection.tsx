"use client";

import React from "react";

type PreviewSectionProps = {
  questionId: number | string;
  questionText: string;
  questionImage: File | null;
  options: {
    text: string;
    image: File | null;
  }[];
  correctAnswers: number[];
  examType: string;
  examYear: string;
  questionImagePreview: string | null;
  optionImagePreviews: (string | null)[];
};

const PreviewSection: React.FC<PreviewSectionProps> = ({
  questionId,
  questionText,
  questionImage,
  options,
  correctAnswers,
  examType,
  examYear,
  questionImagePreview,
  optionImagePreviews,
}) => {
  return (
    <div className="border-2  border-gray-300 rounded-xl p-8 bg-gray-50">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-black uppercase tracking-wider text-black">
          Preview
        </h3>
        <span className="text-sm font-bold text-black">
          Question ID: #{questionId}
        </span>
      </div>

      {/* Paper-like preview container */}
      <div
        className="bg-white border-2 border-gray-400 rounded-lg p-8 shadow-lg text-black"
        style={{ fontFamily: "Times New Roman, serif" }}
      >
        {/* Question Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex-1">
            <div className="flex items-baseline gap-3">
              <span className="text-lg font-bold text-black">
                Q{questionId}.
              </span>
              <div className="flex-1">
                <p
                  className="text-base leading-relaxed text-black"
                  style={{ textAlign: "justify" }}
                >
                  {questionText || (
                    <span className="italic text-black">
                      Question text will appear here...
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* Exam Info */}
          {(examType || examYear) && (
            <div className="ml-4 text-right text-sm border-l-2 border-gray-300 pl-4">
              {examType && (
                <div className="font-bold text-black">{examType}</div>
              )}
              {examYear && <div className="text-black">{examYear}</div>}
            </div>
          )}
        </div>

        {/* Question Image */}
        {questionImagePreview && (
          <div className="mb-6 flex justify-center">
            <img
              src={questionImagePreview}
              alt="Question"
              className="max-w-full max-h-64 object-contain border border-gray-300"
            />
          </div>
        )}

        {/* Options */}
        <div className="space-y-4 ml-8">
          {options.map((option, index) => (
            <div key={index} className="flex items-start gap-3">
              <span className="font-bold text-base mt-1 text-black">
                ({String.fromCharCode(97 + index)})
              </span>
              <div className="flex-1">
                <p className="text-base leading-relaxed text-black">
                  {option.text || (
                    <span className="italic text-black">
                      Option {String.fromCharCode(65 + index)} text...
                    </span>
                  )}
                </p>

                {optionImagePreviews[index] && (
                  <div className="mt-2">
                    <img
                      src={optionImagePreviews[index]!}
                      alt={`Option ${String.fromCharCode(65 + index)}`}
                      className="max-w-xs max-h-32 object-contain border border-gray-300"
                    />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Correct Answer Preview */}
        {correctAnswers.length > 0 && (
          <div className="mt-6 pt-4 border-t border-gray-300">
            <p className="text-sm font-semibold text-black">
              ✓ Correct Answer(s):{" "}
              {correctAnswers
                .map((i) => String.fromCharCode(65 + i))
                .join(", ")}
              <span className="text-xs text-black/70 ml-2">
                (This won&apos;t appear in exam)
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PreviewSection;
