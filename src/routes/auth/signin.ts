import { Router, Request, Response, NextFunction } from "express";
import User from "../../models/user";
import { BadRequestError, Auth } from "../../common";

const router = Router();
router.post(
  "/signin",
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) throw new BadRequestError("Invalid credentials");
    const isEqual = await Auth.pwdCompare(user.password, password);
    if (!isEqual) throw new BadRequestError("Invalid credentials");
    // gen JWT for frontend session
    const jwt = Auth.generateJWT({ email, userId: user.id });
    // register jwt in session
    req.session = { jwt };
    // send the user doc
    return res.status(200).send(user);
  },
);

export { router as signinRouter };
