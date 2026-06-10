const express = require("express");
console.log("Chat Routes Loaded");

const router = express.Router();

const groq = require("../config/groq");
const File = require("../models/File");

const findRelevantChunks = require(
  "../utils/findRelevantChunks"
);

router.get("/", (req, res) => {
  res.send("Chat Route Working");
});

router.post("/", async (req, res) => {
  console.log("POST /api/chat HIT");
  console.log(req.body);

  try {
    const { question, fileId } = req.body;

    const file = await File.findById(fileId);

    if (!file) {
      return res.status(404).json({
        message: "Document not found",
      });
    }

    const relevantChunks =
      findRelevantChunks(
        file.chunks || [],
        question
      );

    console.log(
      "Relevant Chunks Found:",
      relevantChunks.length
    );

    // No matching content found
    if (relevantChunks.length === 0) {
      return res.json({
        answer:
          "I could not find this information in the document.",
      });
    }

    const completion =
      await groq.chat.completions.create({
        messages: [
          {
            role: "system",
            content: `
You are DocBot, an AI study assistant.

STRICT RULES:

1. Answer ONLY using the DOCUMENT CONTEXT below.
2. Never use your own knowledge.
3. Never guess.
4. Never make assumptions.
5. If the answer is not clearly available in the document context, respond exactly:

"I could not find this information in the document."

Keep answers student-friendly.

Formatting Rules:
- Use headings when appropriate.
- Use bullet points for lists.
- Use short paragraphs.
- Highlight key concepts.
- Avoid large blocks of text.

DOCUMENT CONTEXT:

${relevantChunks.join("\n\n")}
`,
          },

          {
            role: "user",
            content: question,
          },
        ],

        model: "llama-3.3-70b-versatile",
      });

    const answer =
      completion.choices[0].message.content;

    res.json({
      answer,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Groq Error",
    });
  }
});

module.exports = router;