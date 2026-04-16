// MongoDB setup script for question_bank database
// Run this in MongoDB Compass or mongosh in question_bank database contex

// 🧱 CREATE COLLECTION WITH STRICT VALIDATION
/*
db.createCollection("questions", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "questionId",
        "questionText",

        "selectedclass",
        "selectedsubject",
        "selectedchapter",
        "topic",

        "examType",
        "examYear",
        "difficulty",
        "timeTaking",
        "approvalStatus"
      ],
      properties: {
        questionId: { bsonType: "int" },

        questionText: { bsonType: "string" },

        questionImage: { bsonType: ["string", "null"] },

        selectedclass: {
          bsonType: "array",
          items: { bsonType: "string" }
        },

        selectedsubject: { bsonType: "string" },
        selectedchapter: { bsonType: "string" },
        topic: { bsonType: "string" },

        examType: {
          enum: ["JEE Mains", "NEET", "JEE Adv.", "Boards"],
        },

        examYear: { bsonType: "string" },

        difficulty: {
          enum: ["Easy", "Medium", "Hard"]
        },

        timeTaking: {
          enum: ["Short", "Medium", "Lengthy"]
        },

        approvalStatus: {
          enum: ["pending", "approved", "rejected"]
        },

        embedding: {
          bsonType: ["array", "null"],
          items: { bsonType: "double" }
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});



// ⚡ PARTIAL INDEX (FAST USER QUERIES)
db.questions.createIndex(
  {
    selectedclass: 1,
    selectedsubject: 1,
    selectedchapter: 1,
    topic: 1,
    examType: 1,
    examYear: 1,
    difficulty: 1,
    timeTaking: 1
  },
  {
    partialFilterExpression: {
      approvalStatus: "approved"
    }
  }
);

// 🔎 OPTIONAL TEXT SEARCH
db.questions.createIndex({
  questionText: "text",
  topic: "text"
});*/


// ✅ OPTIMIZED MongoDB setup for enterprise-level filtering
// Run this in MongoDB Compass or mongosh

// 🔥 DROP OLD COLLECTION (if exists) and recreate
//db.questions.drop();

db.createCollection("questions", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "questionId",
        "questionText",
        "selectedclass",
        "selectedsubject",
        "selectedchapter",
        "topic",
        "examType",
        "examYear",
        "difficulty",
        "timeTaking",
        "approvalStatus"
      ],
      properties: {
        questionId: { bsonType: "int" },
        questionText: { bsonType: "string" },
        questionImage: { bsonType: ["string", "null"] },
        selectedclass: {
          bsonType: "array",
          items: { bsonType: "string" }
        },
        selectedsubject: { bsonType: "string" },
        selectedchapter: { bsonType: "string" },
        topic: { bsonType: "string" },
        examType: {
          enum: ["JEE Mains", "NEET", "JEE Adv.", "Boards"]
        },
        examYear: { bsonType: "string" },
        difficulty: {
          enum: ["Easy", "Medium", "Hard"]
        },
        timeTaking: {
          enum: ["Short", "Medium", "Lengthy"]
        },
        approvalStatus: {
          enum: ["pending", "approved", "rejected"]
        },
        embedding: {
          bsonType: ["array", "null"],
          items: { bsonType: "double" }
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
});

// 🚀 PRIMARY COMPOUND INDEX - HIERARCHICAL FILTERING
// This is THE MOST IMPORTANT index for your cascading filters
db.questions.createIndex(
  {
    approvalStatus: 1,
    selectedclass: 1,
    selectedsubject: 1,
    selectedchapter: 1,
    topic: 1,
    examType: 1,
    difficulty: 1,
    timeTaking: 1,
    examYear: 1
  },
  {
    name: "hierarchical_filter_idx",
    partialFilterExpression: {
      approvalStatus: "approved"
    }
  }
);

// 📊 UNIQUE INDEX on questionId for fast lookups
db.questions.createIndex(
  { questionId: 1 },
  { unique: true, name: "questionId_unique_idx" }
);

// 🔍 TEXT SEARCH INDEX (for search functionality)
db.questions.createIndex(
  {
    questionText: "text",
    topic: "text",
    selectedchapter: "text"
  },
  {
    name: "text_search_idx",
    weights: {
      questionText: 10,
      topic: 5,
      selectedchapter: 3
    }
  }
);

// 🎯 SEPARATE INDEXES for individual filter options fetching
// These help fetch distinct values for dropdowns efficiently
db.questions.createIndex(
  { approvalStatus: 1, selectedsubject: 1 },
  { name: "subject_filter_idx" }
);

db.questions.createIndex(
  { approvalStatus: 1, selectedsubject: 1, selectedchapter: 1 },
  { name: "chapter_filter_idx" }
);

db.questions.createIndex(
  { approvalStatus: 1, selectedsubject: 1, selectedchapter: 1, topic: 1 },
  { name: "topic_filter_idx" }
);

// 📈 STATISTICS - Verify indexes created
print("✅ Indexes created successfully!");
print("\n📊 Index Statistics:");
db.questions.getIndexes().forEach(idx => {
  print(`  - ${idx.name}: ${JSON.stringify(idx.key)}`);
});
