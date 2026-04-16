import workerques from '../../../../model/workerque.js';
import { connect } from '../../../../config/config';
import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';
import { getEmbedding } from '../../../../lib/embeddings';

connect();

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    
    const questionId = formData.get('questionId');
    const questionText = formData.get('questionText');
    const correctAnswers = JSON.parse(formData.get('correctAnswers') as string);
    const explanationText = formData.get('explanationText');
    
    // Get option texts
    const option0Text = formData.get('option0Text');
    const option1Text = formData.get('option1Text');
    const option2Text = formData.get('option2Text');
    const option3Text = formData.get('option3Text');
    
    // Handle file uploads
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    
    // Helper function to save files
    const saveFile = async (file: File | null, prefix: string): Promise<string | null> => {
      if (!file) return null;
      
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const filename = `${prefix}-${uniqueSuffix}-${file.name}`;
      const filepath = path.join(uploadDir, filename);
      
      await writeFile(filepath, buffer);
      return `/uploads/${filename}`;
    };
    
    // Save all files
    const questionImage = await saveFile(formData.get('questionImage') as File, 'question');
    const option0Image = await saveFile(formData.get('option0Image') as File, 'option0');
    const option1Image = await saveFile(formData.get('option1Image') as File, 'option1');
    const option2Image = await saveFile(formData.get('option2Image') as File, 'option2');
    const option3Image = await saveFile(formData.get('option3Image') as File, 'option3');
    const explanationImage = await saveFile(formData.get('explanationImage') as File, 'explanation');
    const explanationFile = await saveFile(formData.get('explanationFile') as File, 'expfile');
    const solutionVideo = await saveFile(formData.get('solutionVideo') as File, 'video');
    
    // Generate embedding from question text
    let embedding: number[] | undefined;
    if (questionText && typeof questionText === 'string') {
     try {
     embedding = await getEmbedding(questionText);
     console.log("Embedding generated successfully");
     } catch (error) {
      console.error("Error generating embedding:", error);
     }
    }



    // Update the question document
    const updatedQuestion = await workerques.findOneAndUpdate(
      { questionId },
      {
        $set: {
          questionText,
          questionImage,
          option0Text,
          option0Image,
          option1Text,
          option1Image,
          option2Text,
          option2Image,
          option3Text,
          option3Image,
          correctAnswers,
          explanationText,
          explanationImage,
          explanationFile,
          solutionVideo,
          approvalStatus: 'pending',
          submittedAt: new Date(),
          ...(embedding && { embedding })
        }
      },
      { new: true, runValidators: true }
    );

    if (!updatedQuestion) {
      return NextResponse.json({ message: 'Question not found' }, { status: 404 });
    }

    console.log("Question content saved:", updatedQuestion);
    return NextResponse.json({ 
      message: 'Question submitted for approval successfully', 
      data: updatedQuestion 
    }, { status: 200 });
    
  } catch (error) {
    console.error("Error saving question content:", error);
    return NextResponse.json({ 
      message: 'Internal Server Error', 
      error: error instanceof Error ? error.message : 'Unknown error' 
    }, { status: 500 });
  }
}