import * as dotenv from "dotenv";
dotenv.config();
import express from "express";
import { json, urlencoded } from "body-parser";
import mongoose from "mongoose";
const app = express();

app.use(urlencoded({ extended: true }));
app.use(json());
const start = async () => {
  if (!process.env.MONGO_URI)
    throw new Error("MONGO_URI is not defined in the environment variables");
  try {
    await mongoose.connect(process.env.MONGO_URI!);
    console.log("mongodb is connected");
  } catch (err) {
    console.error("Failed to connect to MongoDB", err);
  }

  app.listen(3000, () => console.log("server is up and running on port 3000"));
};

start();
