import { NextResponse } from "next/server";
import { getEmbedding } from "../../../lib/embeddings";
import workerques from "../../../model/workerque";

export async function POST(req: Request) {
  try {
    const { query } = await req.json();

    if (!query || typeof query !== "string") {
      return NextResponse.json(
        { error: "Invalid query" },
        { status: 400 }
      );
    }

    console.log("Search query:", query);

    const queryVector = await getEmbedding(query);
    console.log("Query vector generated, length:", queryVector.length);

    const results = await workerques.aggregate([
      {
        $vectorSearch: {
          index: "question_vector_index",
          path: "embedding",
          queryVector,
          numCandidates: 100,
          limit: 10
        }
      },
      {
        $project: {
          questionId: 1,
          questionText: 1,
          selectedclass: 1,
          selectedsubject: 1,
          examType: 1,
          examYear: 1,
          topic: 1,
          score: { $meta: "vectorSearchScore" }
        }
      }
    ]);

    console.log("Results found:", results.length);
    
    return NextResponse.json(results);
    
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Search failed", details: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}