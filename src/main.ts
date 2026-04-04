import * as dotenv from "dotenv";
dotenv.config();
import express from "express";
import { json, urlencoded } from "body-parser";
import mongoose from "mongoose";
import cookieSession from "cookie-session";
import { ErrorHandler } from "./common/middleware/error-handler";
import { currentUser, NotFoundError } from "./common";
import {
  signinRouter,
  signupRouter,
  signoutRouter,
  currentUserRouter,
  newCarRouter,
  updateCarRouter,
  deleteCarRouter,
  showAllCarRouter,
  showOneCarRouter,
  newSaleRouter,
  updateSaleRouter,
  deleteSaleRouter,
  showAllSaleRouter,
  showOneSaleRouter,
  newRepairRouter,
  updateRepairRouter,
  deleteRepairRouter,
  showAllRepairRouter,
  showOneRepairRouter,
  getTypesRepairRouter,
} from "./routes";
import cors from "cors";
const app = express();
app.set("trust proxy", true);
app.use(urlencoded({ extended: true }));
app.use(json());
app.use(
  cors({
    origin: "http://localhost:8080",
    credentials: true,
    optionsSuccessStatus: 200,
  }),
);
app.use(
  cookieSession({
    signed: false,
    secure: false, // https or http
  }),
);
app.use(currentUser);
app.use(signinRouter);
app.use(signupRouter);
app.use(signoutRouter);
app.use(currentUserRouter);
app.use(newCarRouter);
app.use(updateCarRouter);
app.use(deleteCarRouter);
app.use(showAllCarRouter);
app.use(showOneCarRouter);
app.use(newSaleRouter);
app.use(updateSaleRouter);
app.use(deleteSaleRouter);
app.use(showAllSaleRouter);
app.use(showOneSaleRouter);
app.use(newRepairRouter);
app.use(updateRepairRouter);
app.use(deleteRepairRouter);
app.use(showAllRepairRouter);
app.use(showOneRepairRouter);
app.use(getTypesRepairRouter);
app.all("*", async (req, res) => {
  throw new NotFoundError();
});
app.use(ErrorHandler);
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
