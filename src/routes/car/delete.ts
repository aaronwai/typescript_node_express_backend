import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError, CarState } from "../../common";
import Car from "../../models/car";
import Image from "../../models/image";

const router = Router();

router.delete(
  "/car/delete/:carId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { carId } = req.params;

    const car = await Car.findById(carId);

    if (!car) throw new BadRequestError("car not found");

    if (car.state === CarState.Sold)
      throw new BadRequestError("you cannot delete a car that has been sold!");

    try {
      await Image.deleteMany({
        _id: { $in: car.pictures.map((p) => p.toString()) },
      });
      await Car.findByIdAndDelete(carId);
    } catch (err) {
      next(err);
    }

    return res.status(200).json({ success: true });
  },
);

export { router as deleteCarRouter };
