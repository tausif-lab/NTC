import { NextRequest, NextResponse } from 'next/server';
import { connect } from '../../../../config/config';
import workerques from '../../../../model/workerque'; // Your model

export async function POST(request: NextRequest) {
  try {
    await connect();

    const body = await request.json();
    const {
      selectedclass,
      selectedsubject,
      selectedchapter,
      topic,
      examType,
      examYear,
      difficulty,
      timeTaking,
      page = 1,
      limit = 20,
      searchText = ''
    } = body;

    // Build filter object
    const filter: any = { approvalStatus: 'approved' };

    if (selectedclass) filter.selectedclass = selectedclass;
    if (selectedsubject) filter.selectedsubject = selectedsubject;
    if (selectedchapter) filter.selectedchapter = selectedchapter;
    if (topic) filter.topic = topic;
    if (examType) filter.examType = examType;
    if (examYear) filter.examYear = examYear;
    if (difficulty) filter.difficulty = difficulty;
    if (timeTaking) filter.timeTaking = timeTaking;

    // Add text search if provided
    if (searchText) {
      filter.$text = { $search: searchText };
    }

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Fetch questions with pagination
    const [questions, totalCount] = await Promise.all([
      workerques
        .find(filter, {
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
          selectedsubject: 1,
          selectedchapter: 1,
          topic: 1,
          difficulty: 1,
          timeTaking: 1,
          ...(searchText && { score: { $meta: 'textScore' } })
        })
        .sort(searchText ? { score: { $meta: 'textScore' } } : { questionId: -1 })
        .skip(skip)
        .limit(limit)
        .lean()
        .exec(),

      workerques.countDocuments(filter)
    ]);

    return NextResponse.json({
      success: true,
      data: {
        questions,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalCount / limit),
          totalQuestions: totalCount,
          hasMore: skip + questions.length < totalCount
        }
      }
    });
  } catch (error) {
    console.error('Question search error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to search questions' },
      { status: 500 }
    );
  }
}