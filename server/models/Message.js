const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  sender: {
    type: mongoose.Schema.ObjectId,
    required: true,
    ref: "User"
  },
  receiver: {
      type: mongoose.Schema.ObjectId,
      required: true,
      ref: "User"
  },
  messages: [
      {
          type: mongoose.Schema.ObjectId,
          ref: "Message"
      }
  ],
  image: {
    type: String,
    default: ""
}


}, { timestamps: true });

module.exports = mongoose.model("Message", MessageSchema);