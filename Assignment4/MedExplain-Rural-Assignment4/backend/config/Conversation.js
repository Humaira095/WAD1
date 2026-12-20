
const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    index: true
  },

  title: {
    type: String,
    default: "New Conversation"
  },

  status: {
    type: String,
    enum: ["active", "archived"],
    default: "active"
  },

  createdAt: {
    type: Date,
    default: Date.now
  },

  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model(
  "Conversation",
  conversationSchema
);
