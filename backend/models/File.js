const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema({
  filename: {
    type: String,
    required: true,
  },

  filepath: {
    type: String,
    required: true,
  },

  content: {
    type: String,
    default: "",
  },

  chunks: {
    type: [String],
    default: [],
  },

  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("File", fileSchema);