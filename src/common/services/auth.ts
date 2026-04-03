import jwt from "jsonwebtoken";
import { JwtPayload, JWT_KEY } from "../constants";
import { scrypt, randomBytes } from "crypto";
import { promisify } from "util";
const scryptAsync = promisify(scrypt);
export class Auth {
  static generateJWT(payload: JwtPayload) {
    return jwt.sign(payload, JWT_KEY);
  }
  static async pwdToHash(password: string) {
    const salt = randomBytes(8).toString("hex");
    const buf = (await scryptAsync(password, salt, 64)) as Buffer;

    return `${buf.toString("hex")}:${salt}`;
  }
}

export default Auth;
