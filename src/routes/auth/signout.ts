import { Router, Request, Response } from "express";

const router = Router();

router.get("/signout", async (req: Request, res: Response) => {
  req.session = null;
  res.send({});
});

export { router as signoutRouter };
