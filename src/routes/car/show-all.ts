import { requireAuth, BadRequestError, NotAuthorizedError } from "../../common";
import { NextFunction, Response, Router, Request } from "express";
import Car from "../../models/car";

const router = Router();

router.get(
  "/car/show-all/",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const cars = await Car.find({ user: req.currentUser!.userId }).populate(
      "pictures",
    );

    if (!cars) throw new BadRequestError("cars not found!");

    return res.status(200).send(cars);
  },
);

export { router as showAllCarRouter };
