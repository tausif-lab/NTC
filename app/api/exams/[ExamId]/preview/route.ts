import { NextRequest, NextResponse } from "next/server";
import { connect } from "../../../../../config/config";
import Exam from "../../../../../model/exam";
import workerques from "../../../../../model/workerque";

export async function GET(
  req: NextRequest,
   { params }: { params: Promise<{ ExamId: string }> },
) {
  try {
    await connect();

   const { ExamId } = await params;
    const exam = await Exam.findOne({ examId: ExamId });
    if (!exam) {
  return NextResponse.json(
    { success: false, message: 'Exam not found' },
    { status: 404 }
  );
}

    

    // Extract all questionIds
    const allQuestionIds = exam.sections.flatMap((s: any) =>
      s.questions.map((q: any) => q.questionId),
    );

    // OPTIMIZED QUERY - Use projection to fetch only required fields
    const questions = await workerques
      .find(
        { questionId: { $in: allQuestionIds } },
        {
          questionId: 1,
          questionText: 1,
          questionImage: 1,
          option0Text: 1,
          option0Image: 1,
          option1Text: 1,
          option1Image: 1,
          option2Text: 1,
          option2Image: 1,
          option3Text: 1,
          option3Image: 1,
          correctAnswers: 1,
          examType: 1,
          examYear: 1,
          difficulty: 1,
          timeTaking: 1,
        },
      )
      .lean(); // .lean() for better performance

    // Create lookup map for O(1) access
    const questionMap = new Map(questions.map((q) => [q.questionId, q]));

    // Resolve questions for each section
    const resolvedExam = {
      ...exam.toObject(),
      sections: exam.sections.map((section: any) => ({
        ...section.toObject(),
        questions: section.questions.map((qRef: any) => ({
          ...qRef,
          questionData: questionMap.get(qRef.questionId),
        })),
      })),
    };

    return NextResponse.json({
      success: true,
      data: resolvedExam,
    });
  } catch (error) {
    console.error("Preview generation error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to generate preview" },
      { status: 500 },
    );
  }
}
