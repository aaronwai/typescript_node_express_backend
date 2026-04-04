import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, RepairType, validateRequest } from "../../common";
import Repair from "../../models/repair";
import Car from "../../models/car";
import { body } from "express-validator";
const router = Router();

router.post(
  "/new/repair/:carId",
  [
    body("type")
      .custom((value, { req }) => {
        return Object.values(RepairType).some((item) => item === value);
      })
      .withMessage(
        "type should be one of the following: " + Object.values(RepairType),
      ),
  ],
  validateRequest,
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { description, totalCost, type } = req.body;
    const { carId } = req.params;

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
