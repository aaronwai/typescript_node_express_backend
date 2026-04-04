import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError } from "../../common";
import Repair from "../../models/repair";

const router = Router();

router.get(
  "/repair/:repairId",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const { repairId } = req.params;
    const repair = await Repair.findById(repairId);

    if (!repair) throw new BadRequestError("repair not found!");

    return res.status(200).send(repair);
  },
);

export { router as showOneRepairRouter };
