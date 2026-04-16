import { NextResponse } from "next/server";
import {connect} from "../../../../config/config"; // adjust path if needed
import workerques from "../../../../model/workerque"; // adjust path if needed


// REPLACE the GET function in route.ts with this:

export async function GET(req: Request) {
  try {
    await connect();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");

    // Create filter object
    let query: any = {};
    
    // Only add status filter if it's provided
    if (status) {
      query.approvalStatus = status;
    }

    const questions = await workerques
      .find(query)
      .select({
        questionId: 1,
        selectedclass: 1,
        selectedsubject: 1,
        topic: 1,
        examType: 1,
        examYear: 1,
        difficulty: 1,
        questionText: 1,
        approvalStatus: 1,
        isGraphical: 1,
        timeTaking: 1,
        expectedTimeMin: 1,
        expectedTimeSec: 1,
        correctMarks: 1,
        negativeMarks: 1,
        isFormulaBased: 1,
        questionType: 1,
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
      })
      .sort({ submittedAt: -1 })
      .lean();

    return NextResponse.json({
      success: true,
      questions,
    });
  } catch (error) {
    console.error("Error fetching questions:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}