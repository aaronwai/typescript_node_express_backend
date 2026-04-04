import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError, CarState } from "../../common";
import Car from "../../models/car";
import Sale from "../../models/sale";

const router = Router();

router.post(
  "/sale/new/:carId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { saleDate, salePrice } = req.body;

    const { carId } = req.params;

    const car = await Car.findById(carId).populate("repairs");

    if (!car) throw new BadRequestError("car not found!");

    // profit = salePrice - (purchasePrice + repairsTotalCost);
    let repairsTotalCost: number = 0;
    if (car.repairs) {
      const allRepairsCosts =
        car.repairs?.length > 0
          ? car.repairs.map((repair) => repair.totalCost)
          : [];
      repairsTotalCost = allRepairsCosts.reduce((prv, cur) => prv + cur);
    }

    const sale = Sale.build({
      saleDate,
      salePrice,
      profit: salePrice - (car.purchasePrice + repairsTotalCost),
      car,
    });

    await sale.save();

    car.set({ state: CarState.Sold, sale });
    await car.save();

    return res.status(200).send(sale);
  },
);

export { router as newSaleRouter };
