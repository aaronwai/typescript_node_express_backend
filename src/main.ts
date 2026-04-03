import * as dotenv from "dotenv";
dotenv.config();
import express from "express";
import { json, urlencoded } from "body-parser";
import mongoose from "mongoose";
import cookieSession from "cookie-session";
const app = express();
app.set("trust proxy", true);
app.use(urlencoded({ extended: true }));
app.use(json());
app.use(
  cookieSession({
    signed: false,
    secure: false, // https or http
  }),
);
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
