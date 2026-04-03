import { Router, Request, Response } from "express";
import { currentUser } from "../../common";

const router = Router();

router.get(
  "/current-user",
  currentUser,
  async (req: Request, res: Response) => {
    res.status(200).send({ currentUser: req.currentUser || null });
  },
);

export { router as currentUserRouter };
