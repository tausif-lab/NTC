// models/exam.js
import mongoose from "mongoose";

const questionReferenceSchema = new mongoose.Schema({
  questionId: {
    type: Number,
    required: true,
    ref: 'workerques'
  },
  marks: {
    type: Number,
    required: true
  },
  negativeMarks: {
    type: Number,
    default: 0
  },
  orderInSection: {
    type: Number,
    required: true
  }
}, { _id: false });

const sectionSchema = new mongoose.Schema({
  sectionId: {
    type: String,
    required: true
  },
  sectionName: {
    type: String,
    required: true // e.g., "Section A - Physics"
  },
  sectionInstructions: {
    type: String
  },
  questions: [questionReferenceSchema]
}, { _id: false });

const examSchema = new mongoose.Schema({
  examId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  examTitle: {
    type: String,
    required: true
  },
  examClass: {
    type: [String], // ["11", "12", "Dropper"]
    required: true
  },
  examDescription: {
    type: String
  },
  metadata: {
    totalMarks: {
      type: Number,
      required: true
    },
    duration: {
      type: Number, // in minutes
      required: true
    },
    generalInstructions: {
      type: [String]
    },
    examDate: {
      type: Date
    }
  },
  sections: [sectionSchema],
  status: {
    type: String,
    enum: ['draft', 'published', 'frozen'],
    default: 'draft'
  },
  createdBy: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  freezeSnapshot: {
    type: Object, // Store complete question data when frozen
    default: null
  }
}, { timestamps: true });

// Compound index for efficient queries
examSchema.index({ examClass: 1, status: 1, createdAt: -1 });

const Exam = mongoose.models.Exam || mongoose.model("Exam", examSchema);
export default Exam;