import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError } from "../../common";
import Sale from "../../models/sale";

const router = Router();

router.get(
  "/sale/one/:saleId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const sale = await Sale.findById(req.params.saleId);

    if (!sale) throw new BadRequestError("sale not found!");

    return res.status(200).send(sale);
  },
);

export { router as showOneSaleRouter };
