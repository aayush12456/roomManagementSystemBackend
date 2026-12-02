// models/staffSchema.js
const mongoose = require("mongoose");

const apiSchema = new mongoose.Schema({
  geminiKey: {
    type: String,
    trim: true,
  },

});

module.exports = mongoose.model("apiSchema", apiSchema);
