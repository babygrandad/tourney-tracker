import jwt from "jsonwebtoken";
import { Prisma } from "../prisma/browser";

export const generateAccessToken = (user: Prisma.UserModel) => {
  return jwt.sign({
    id: user.id,
    email: user.email,
    name: user.name,
  },
    process.env.ACCESS_TOKEN_SECRET as string, {
    expiresIn: '5m',
  })
};

export const generateRefreshToken = (user: Prisma.UserModel) => {
  return jwt.sign({
    id: user.id,
    email: user.email,
    name: user.name
  },
    process.env.REFRESH_TOKEN_SECRETE as string, {
    expiresIn: '7d',
  });
};

export const verifyToken = (token: string, secret: string) => {
  return jwt.verify(token, secret);
}
