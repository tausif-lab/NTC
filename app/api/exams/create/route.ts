// app/api/exams/create/route.ts
import { NextRequest, NextResponse } from 'next/server';
import Exam from '../../../../model/exam';
import { generateExamId } from '@/lib/utils';
import {connect} from '@/config/config';

export async function POST(req: NextRequest) {
  try {
    await connect();
    
    const examData = await req.json();
    
    // Calculate total marks
    const totalMarks = examData.sections.reduce((sum: number, section: any) => 
      sum + section.questions.reduce((s: number, q: any) => s + q.marks, 0), 0
    );
    
    const exam = new Exam({
      examId: generateExamId(),
      ...examData,
      metadata: {
        ...examData.metadata,
        totalMarks
      }
    });
    
    await exam.save();
    
    return NextResponse.json({ 
      success: true, 
      examId: exam.examId 
    });
    
  } catch (error) {
    console.error('Exam creation error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create exam' },
      { status: 500 }
    );
  }
}