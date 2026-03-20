import mongoose, { Schema } from "mongoose";

const Player = new Schema({
  userId: {
    type: String,
    required: true,
  },
  chips: {
    type: Number,
    default: 10000,
  },
  cards: [Number],
  bet: {
    type: Number,
    default: 0,
  },
  action: {
    type: String,
    enum: ["fold", "call", "raise", "check", "none"],
  },
});

const Table = new Schema({
  players: [Player],
  pot: {
    type: Number,
    required: true,
  },
  cards: [Number],
});

const model = mongoose.model("Table", Table);

export default model;
