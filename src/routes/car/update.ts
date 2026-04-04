import { NextFunction, Response, Router, Request } from "express";
import {
  requireAuth,
  BadRequestError,
  NotAuthorizedError,
  uploadImages,
} from "../../common";
import Car from "../../models/car";

const router = Router();

router.post(
  "/car/update/:carId",
  requireAuth,
  uploadImages,
  async (req: Request, res: Response, next: NextFunction) => {
    const { make, purchaseDate, purchasePrice } = req.body;

    const { carId } = req.params;

    if (!carId) throw new BadRequestError("cart id is required!");

    const existingCar = await Car.findById(carId);

    if (!existingCar) throw new BadRequestError("car not found!");

    if (req.currentUser!.userId !== existingCar.user.toString()) {
      throw new NotAuthorizedError();
    }

    const car = existingCar.set({
      make,
      purchaseDate,
      purchasePrice,
    });
    await car.save();
    return res.status(200).send(car);
  },
);

export { router as updateCarRouter };
