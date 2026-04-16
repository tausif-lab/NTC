import mongoose from "mongoose";
import workerques from "../model/workerque";
import { getEmbedding } from "../lib/embeddings";

async function addEmbeddingsToExistingQuestions() {
  try {
    // Connect to MongoDB
    const mongoUri = process.env.MONGODB_URI || "your-mongodb-uri-here";
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB");

    // Find questions without embeddings
    const questionsWithoutEmbedding = await workerques.find({
      $or: [
        { embedding: { $exists: false } },
        { embedding: null },
        { embedding: [] }
      ],
      questionText: { $exists: true, $ne: "" }
    });

    console.log(`Found ${questionsWithoutEmbedding.length} questions without embeddings`);

    let processed = 0;
    let failed = 0;

    for (const question of questionsWithoutEmbedding) {
      try {
        console.log(`Processing question #${question.questionId}: "${question.questionText?.substring(0, 50)}..."`);
        
        const embedding = await getEmbedding(question.questionText);
        
        await workerques.updateOne(
          { _id: question._id },
          { $set: { embedding } }
        );
        
        processed++;
        console.log(`✓ Embedded question #${question.questionId}`);
        
      } catch (err) {
        failed++;
        console.error(`✗ Failed for question #${question.questionId}:`, err);
      }
    }

    console.log("\n=== Summary ===");
    console.log(`Total processed: ${processed}`);
    console.log(`Failed: ${failed}`);
    console.log("Done!");
    
  } catch (error) {
    console.error("Fatal error:", error);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  }
}

addEmbeddingsToExistingQuestions();