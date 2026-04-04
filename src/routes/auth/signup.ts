import { Router, Request, Response, NextFunction } from "express";
import User from "../../models/user";
const router = Router();
import { BadRequestError, validateRequest } from "../../common";
import Auth from "../../common/services/auth";
import { body } from "express-validator";
router.post(
  "/signup",
  [
    body("email")
      .not()
      .isEmpty()
      .isEmail()
      .withMessage("a valid email is required"),

    body("password")
      .not()
      .isEmpty()
      .isLength({ min: 6 })
      .withMessage("a valid password is required"),
  ],
  validateRequest,
  async (req: Request, res: Response, next: NextFunction) => {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) throw new BadRequestError("Email already in use");
    // this is for backend
    const newUser = User.build({ email, password });
    await newUser.save();
    // gen JWT for frontend session
    const jwt = Auth.generateJWT({ email, userId: newUser.id });
    // register jwt in session
    req.session = { jwt };
    // send the user doc
    res.status(201).send(newUser);
  },
);

export { router as signupRouter };
