import workerques from '../../../../model/workerque.js';
import mongoose from 'mongoose';
import { connect } from '../../../../config/config.js';
import { NextRequest, NextResponse } from 'next/server';

connect();

export async function POST(request: NextRequest) {
  try {
    const reqbody = await request.json();
    const { questionId, ...updateData } = reqbody;
    
    console.log("Updating question:", questionId, "with data:", updateData);

    // Find and update the existing question
   {/* const updatedQuestion = await workerques.findOneAndUpdate(
      { questionId },
      { $set: updateData },
      { new: true, runValidators: true }
    );*/}
    const updatedQuestion = await workerques.findOneAndUpdate(
  { questionId },
  { 
    $set: {
      ...updateData,
      approvalStatus: 'pending'
    }
  },
  { new: true, runValidators: true }
);

    if (!updatedQuestion) {
      return NextResponse.json({ message: 'Question not found' }, { status: 404 });
    }

    console.log("Question updated:", updatedQuestion);
    return NextResponse.json({ message: 'Question details saved successfully', data: updatedQuestion }, { status: 200 });
  } catch (error) {
    console.error("Error updating question:", error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}