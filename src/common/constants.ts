export interface JwtPayload {
  email: string;
  userId: string;
}

export const JWT_KEY = process.env.JWT_KEY || "defaultsecretkey";
export const uploadDir = "uploads/";
