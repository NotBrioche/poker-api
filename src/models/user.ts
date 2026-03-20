import mongoose, { Schema } from "mongoose";

const User = new Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  verified: {
    type: Boolean,
    defaut: false,
  },
});

const schema = mongoose.model("User", User);

export default schema;
