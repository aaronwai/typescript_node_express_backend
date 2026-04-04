import { NextFunction, Response, Router, Request } from "express";
import Sale from "../../models/sale";
import Car from "../../models/car";
import User from "../../models/user";
import { BadRequestError, CarState } from "../../common";

const router = Router();

router.delete(
  "/sale/delete/:saleId/:carId",
  async (req: Request, res: Response, next: NextFunction) => {
    const { saleId } = req.params;

    const sale = await Sale.findById(saleId).populate("car");

    if (!sale) throw new BadRequestError("sale document not found!");

    try {
      await Sale.findByIdAndDelete(sale._id);
      await Car.findOneAndUpdate(
        { _id: req.params.carId },
        { $set: { state: CarState.Available, sale: null } },
      );
      await User.findOneAndUpdate(
        { _id: req.currentUser!.userId },
        { $pull: { sales: sale._id } },
      );
    } catch (err) {
      next(err);
    }

    return res.status(200).json({ success: true });
  },
);

export { router as deleteSaleRouter };
