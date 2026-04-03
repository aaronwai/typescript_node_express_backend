import { Request, Response, NextFunction } from "express";
import { Auth } from "../services/auth";
import { JwtPayload } from "../constants";

declare global {
  namespace Express {
    interface Request {
      currentUser?: JwtPayload;
    }
  }
}
export const currentUser = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (!req.session?.jwt) {
    return next();
  }

  try {
    const payload = Auth.verifyJWT(req.session?.jwt);
    req.currentUser = payload;
  } catch (err) {
    return next(err);
  }
  next();
};
