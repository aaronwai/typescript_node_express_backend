import { NextFunction, Response, Router, Request } from "express";
import { BadRequestError, requireAuth, RepairType } from "../../common";
import Repair from "../../models/repair";
import Car from "../../models/car";

const router = Router();

router.post(
  "/new/repair/:carId",

  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { description, totalCost, type } = req.body;
    const { carId } = req.params;
    const validTypes = Object.values(RepairType).some((item) => item === type);
    if (!validTypes) throw new BadRequestError("Invalid repair type");
    const repair = Repair.build({
      description,
      type,
      totalCost,
    });

    await repair.save();

    const car = await Car.findOneAndUpdate(
      { _id: carId },
      { $push: { repairs: repair } },
      { new: true },
    );

    return res.status(201).send(car);
  },
);

export { router as newRepairRouter };
