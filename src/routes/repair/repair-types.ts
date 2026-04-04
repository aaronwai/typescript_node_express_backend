import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, RepairType } from "../../common";

const router = Router();

router.get(
  "/repair/types",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    return res.status(200).send(Object.values(RepairType));
  },
);

export { router as getTypesRepairRouter };
