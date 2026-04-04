import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, NotAuthorizedError, BadRequestError } from "../../common";
import Car from "../../models/car";
import Repair from "../../models/repair";

const router = Router();

router.delete(
  "/repair/delete/:carId/:repairId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { repairId, carId } = req.params;

    let car = await Car.findById(carId);

    if (!car) throw new BadRequestError("car not found!");

    if (car.user.toString() !== req.currentUser!.userId)
      throw new NotAuthorizedError();

    try {
      await Repair.findByIdAndDelete(repairId);

      car = await Car.findOneAndUpdate(
        { _id: carId },
        { $pull: { repairs: repairId } },
        { new: true },
      );
    } catch (err) {
      throw new BadRequestError("something went wrong");
    }

    return res.status(201).send(car);
  },
);

export { router as deleteRepairRouter };
