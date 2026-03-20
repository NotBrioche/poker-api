import app from "./app";
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const mongoDB = "mongodb://localhost:27017/pokerstore";

mongoose
  .connect(mongoDB, {
    authSource: "admin",
    pass: process.env['MONGO_USER'],
    user: process.env['MONGO_PASSWORD'],
  })
  .then(() => {
    console.log("Connected to MongoDB");

    const port = process.env['PORT'] ?? 3000

    app.listen(port, () => {
      console.log(`Server running on : http://localhost:${port}`);
    });
  });
