import { NextFunction, Response, Router, Request } from "express";
import { requireAuth, BadRequestError } from "../../common";
import User from "../../models/user";

const router = Router();

router.get(
  "/sale/all/",
  requireAuth,
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await User.findById(req.currentUser!.userId).populate("sales");

    if (!user) throw new BadRequestError("user not found");

    return res.status(200).send(user.sales);
  },
);

export { router as showAllSaleRouter };
