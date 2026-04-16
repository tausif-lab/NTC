import mongoose from "mongoose";

const workerqueSchema = new mongoose.Schema({
  questionId: {
    type: Number,
    required: true,
    unique: true,
  },
  selectedclass: {
    type: [String],
    required: true,
  },
  selectedsubject: {
    type: String,
    required: true,
  },
  topic: {
    type: String,
  },
  selectedchapter:{
    type:String,
  },
  examType: {
    type: String,
     enum: ["JEE Mains", "NEET", "JEE Adv.", "Boards"],
  },
  examYear: {
    type: String,
  },
  difficulty: {
    type: String,
     enum:["Easy", "Medium", "Hard"],
  },
  isGraphical: {
    type: String,
  },
  timeTaking: {
    type: String,
     enum: ["Short", "Medium", "Lengthy"],
  },
  expectedTimeMin: {
    type: Number,
  },
  expectedTimeSec: {
    type: Number,
  },
  correctMarks: {
    type: Number,
  },
  negativeMarks: {
    type: Number,
  },
  isFormulaBased: {
    type: String,
  },
  questionType: {
    type: String,
  },
  // Add these new fields for content form
  questionText: {
    type: String,
  },
  questionImage: {
    type: String, // Store file path
  },
  option0Text: {
    type: String,
  },
  option0Image: {
    type: String,
  },
  option1Text: {
    type: String,
  },
  option1Image: {
    type: String,
  },
  option2Text: {
    type: String,
  },
  option2Image: {
    type: String,
  },
  option3Text: {
    type: String,
  },
  option3Image: {
    type: String,
  },
  correctAnswers: {
    type: [Number], // Array of correct answer indices
  },
  explanationText: {
    type: String,
  },
  explanationImage: {
    type: String,
  },
  explanationFile: {
    type: String,
  },
  solutionVideo: {
    type: String,
  },
  approvalStatus: {
    type: String,
    default: 'pending', // pending, approved, rejected
  },
  submittedAt: {
    type: Date,
    default: Date.now,
  },

  embedding: {
  type: [Number], // must be number[]
  required: false,
},

});
// ADD INDEXES HERE - Before creating the model
workerqueSchema.index({ questionId: 1 }); // Already exists via unique
workerqueSchema.index({ selectedclass: 1, selectedsubject: 1 });
workerqueSchema.index({ examType: 1, examYear: 1 });
workerqueSchema.index({ difficulty: 1, timeTaking: 1 });
workerqueSchema.index({ approvalStatus: 1 });

workerqueSchema.index({ 
  selectedclass: 1, 
  selectedsubject: 1, 
  difficulty: 1,
  approvalStatus: 1 
});


const workerques = mongoose.models.workerques || mongoose.model("workerques", workerqueSchema);
export default workerques;