import { BadRequestError, requireAuth } from "../../common";
import { NextFunction, Response, Router, Request } from "express";
import Sale from "../../models/sale";

const router = Router();

router.post(
  "/sale/update/:saleId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { saleDate, salePrice } = req.body;
    const { saleId } = req.params;

    const sale = await Sale.findById(saleId);

    if (!sale) throw new BadRequestError("sale document not found!");

    sale.set({
      saleDate,
      salePrice,
      profit: sale.profit - (sale.salePrice - salePrice),
    });

    await sale.save();

    return res.status(201).send(sale);
  },
);

export { router as updateSaleRouter };
