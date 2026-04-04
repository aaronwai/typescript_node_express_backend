import { requireAuth, BadRequestError, NotAuthorizedError } from "../../common";
import { NextFunction, Response, Router, Request } from "express";
import Car from "../../models/car";

const router = Router();

router.get(
  "/car/show-one/:carId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { carId } = req.params;
    if (!carId) throw new BadRequestError("car id is required!");

    const car = await Car.findById(carId).populate("pictures");

    if (!car) throw new BadRequestError("car not found!");

    if (car.user.toString() !== req.currentUser!.userId)
      throw new NotAuthorizedError();

    return res.status(200).send(car);
  },
);

export { router as showOneCarRouter };
