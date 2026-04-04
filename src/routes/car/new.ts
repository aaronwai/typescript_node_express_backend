import { NextFunction, Response, Request, Router } from "express";
import {
  BadRequestError,
  uploadDir,
  uploadImages,
  requireAuth,
} from "../../common";

import fs from "fs";
import path from "path";
import Image from "../../models/image";
import Car from "../../models/car";

const router = Router();

router.post(
  "/car/new",
  requireAuth,
  uploadImages,
  async (req: Request, res: Response, next: NextFunction) => {
    // req.files: extract all files
    // create an images
    // create a new car and add the images to the car doc
    // save the car doc
    // return the car doc to the client
    const { make, purchasePrice, purchaseDate } = req.body;
    const userId = req.currentUser!.userId;
    if (!req.files) throw new BadRequestError("Images are required");
    let files: Array<any>;
    if (typeof req.files === "object") {
      files = Object.values(req.files).flat();
    } else {
      files = [...req.files];
    }
    const imagesData = files.map((file) => {
      return {
        name: make,
        img: {
          data: fs.readFileSync(path.join(uploadDir + file.filename)),
          contentType: file.mimetype,
        },
      };
    });
    const images = await Image.create(imagesData);
    files.forEach((file) => fs.unlink(file.path, (err) => next(err)));
    const car = Car.build({
      make,
      purchasePrice,
      purchaseDate,
      pictures: images,
      user: userId,
    });
    await car.save();
    return res.status(201).send(car);
  },
);
export { router as newCarRouter };
