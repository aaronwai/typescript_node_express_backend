import { NextFunction, Response, Router, Request } from "express";
import {
  requireAuth,
  BadRequestError,
  NotAuthorizedError,
  uploadImages,
  uploadDir,
} from "../../common";
import Car from "../../models/car";
import Image from "../../models/image";
import fs from "fs";
import path from "path";
const router = Router();

router.post(
  "/car/update/:carId",
  requireAuth,
  uploadImages,
  async (req: Request, res: Response, next: NextFunction) => {
    const { make, purchaseDate, purchasePrice, deletedImagesIds } = req.body;

    const { carId } = req.params;

    if (!carId) throw new BadRequestError("cart id is required!");

    const existingCar = await Car.findById(carId);

    if (!existingCar) throw new BadRequestError("car not found!");

    if (req.currentUser!.userId !== existingCar.user.toString()) {
      throw new NotAuthorizedError();
    }

    let files: Array<any>;
    let images: Array<any> | undefined;
    if (typeof req.files === "object") {
      files = Object.values(req.files).flat();
    } else {
      files = req.files ? [...req.files] : [];
    }
    if (req.files) {
      const imagesData = files.map((file) => {
        return {
          name: make,
          img: {
            data: fs.readFileSync(path.join(uploadDir + file.filename)),
            contentType: file.mimetype,
          },
        };
      });
      images = await Image.create(imagesData);
    }
    if (deletedImagesIds) {
      await Image.deleteMany({ _id: { $in: deletedImagesIds } });
    }
    let car = await Car.findOneAndUpdate(
      { _id: existingCar._id },
      {
        $pull: { pictures: { $in: deletedImagesIds || [] } },
        $set: { make, purchaseDate, purchasePrice },
      },
      { new: true },
    );

    car = await Car.findOneAndUpdate(
      { _id: existingCar._id },
      {
        $push: { pictures: { $each: images || [] } },
      },
      { new: true },
    );
    return res.status(200).send(car);
  },
);

export { router as updateCarRouter };
