const express = require("express");
const router = express.Router();

const fs = require("fs");
const pdfParse = require("pdf-parse");

const upload = require("../middleware/upload");
const File = require("../models/File");
const chunkText = require("../utils/chunkText");

router.get("/", (req, res) => {
  res.json({
    message: "File Route Working",
  });
});

// Upload PDF
router.post(
  "/upload",
  upload.single("pdf"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          message: "No file uploaded",
        });
      }

      const dataBuffer = fs.readFileSync(
        req.file.path
      );

      const pdfData = await pdfParse(
        dataBuffer
      );

      const chunks = chunkText(
        pdfData.text,
        1000
      );

      const newFile = new File({
        filename: req.file.originalname,
        filepath: req.file.path,
        content: pdfData.text,
        chunks,
      });

      await newFile.save();

      res.status(201).json({
        message:
          "File Uploaded and Parsed Successfully",
        totalChunks: chunks.length,
        file: newFile,
      });

    } catch (error) {
      console.error(error);

      res.status(500).json({
        message: "Upload Failed",
      });
    }
  }
);

// Get all files
router.get("/all", async (req, res) => {
  try {
    const files = await File.find();

    res.json(files);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch files",
    });
  }
});

// Delete file
router.delete("/:id", async (req, res) => {
  try {
    const file = await File.findById(
      req.params.id
    );

    if (!file) {
      return res.status(404).json({
        message: "File not found",
      });
    }

    // Delete physical PDF from uploads folder
    if (
      file.filepath &&
      fs.existsSync(file.filepath)
    ) {
      fs.unlinkSync(file.filepath);
    }

    // Delete MongoDB record
    await File.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "File deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Delete failed",
    });
  }
});

module.exports = router;