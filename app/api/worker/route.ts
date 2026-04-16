import workerques from '../../../model/workerque.js';
import mongoose from 'mongoose';
import {connect} from '../../../config/config.js';
import { NextRequest, NextResponse } from 'next/server';

connect();

console.log('Route handler loaded');
{/*
export async function POST(request: NextRequest) {
  console.log('POST /api/worker/route called');
  try {
    const reqbody = await request.json();
    const { questionId, selectedclass, selectedsubject } = reqbody;
    console.log("Request Body:", reqbody);

    // Check if user already exists
    const existingQuestionId = await workerques.findOne({ questionId });
    if (existingQuestionId) {
      console.log("Question Id already Exists:", questionId);
      return NextResponse.json({ message: 'User already exists' }, { status: 400 });
    }
    const newQuestion = new workerques({
      questionId,
      selectedclass,
      selectedsubject
    });

    await newQuestion.save();
    console.log("New Question Added:", newQuestion);
    return NextResponse.json({ message: 'Question added successfully' }, { status: 201 });
  } catch (error) {
    console.error("Error adding question:", error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}*/}

export async function POST(request: NextRequest) {
  console.log('POST /api/worker/route called');
  try {
    const reqbody = await request.json();
    const { questionId, selectedclass, selectedsubject } = reqbody;
    console.log("Request Body:", reqbody);

    // Validate that selectedclass is an array and not empty
    if (!Array.isArray(selectedclass) || selectedclass.length === 0) {
      return NextResponse.json({ message: 'Please select at least one class' }, { status: 400 });
    }

    // Validate selectedsubject
    if (!selectedsubject || selectedsubject.trim() === '') {
      return NextResponse.json({ message: 'Please select a subject' }, { status: 400 });
    }

    // Check if question ID already exists
    const existingQuestionId = await workerques.findOne({ questionId });
    if (existingQuestionId) {
      console.log("Question Id already Exists:", questionId);
      return NextResponse.json({ message: 'Question ID already exists' }, { status: 400 });
    }

    const newQuestion = new workerques({
      questionId,
      selectedclass,  // Now an array
      selectedsubject
    });

    await newQuestion.save();
    console.log("New Question Added:", newQuestion);
    return NextResponse.json({ message: 'Question added successfully' }, { status: 201 });
  } catch (error) {
    console.error("Error adding question:", error);
    return NextResponse.json({ 
      message: 'Internal Server Error', 
      error: error instanceof Error ? error.message : 'Unknown error' 
    }, { status: 500 });
  }
}