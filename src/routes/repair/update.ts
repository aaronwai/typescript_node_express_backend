import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError, NotAuthorizedError } from "../../common";
import Repair from "../../models/repair";
import User from "../../models/user";
import Car from "../../models/car";
const router = Router();

router.post(
  "/repair/update/:carId/:repairId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { description, totalCost, type } = req.body;

    const { carId, repairId } = req.params;

    const repair = await Repair.findById(repairId);

    if (!repair) throw new BadRequestError("repair document not found!");
    const car = await Car.findById(carId);
    if (!car) throw new BadRequestError("Car not found");
    if (car.user.toString() !== req.currentUser!.userId) {
      throw new NotAuthorizedError();
    }

    repair.set({
      description,
      totalCost,
      type,
    });

    await repair.save();

    return res.status(200).send(repair);
  },
);

export { router as updateRepairRouter };
