const mongoose = require("mongoose");

const problemSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  difficulty: {
    type: String,
    required: true,
  },

  sampleInput: {
    type: String,
  },

  sampleOutput: {
    type: String,
  },

  solution: {
    type: String,
  },
});

module.exports = mongoose.model("Problem", problemSchema);