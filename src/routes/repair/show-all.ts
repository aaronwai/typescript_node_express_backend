import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError } from "../../common";
import Car from "../../models/car";

const router = Router();

router.get(
  "/repair/all/:carId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { carId } = req.params;
    const car = await Car.findById(carId).populate("repairs");

    if (!car) throw new BadRequestError("car not found!");

    return res.status(200).send(car.repairs);
  },
);

export { router as showAllRepairRouter };
