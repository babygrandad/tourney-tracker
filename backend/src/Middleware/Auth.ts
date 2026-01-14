import jwt from "jsonwebtoken";
import  * as  PrismaModel from "../../generated/prisma/client";

export const generateAccessToken = (user: PrismaModel.User) => {
  return jwt.sign({
    id: user.id,
    email: user.email,
  },
    process.env.ACCESS_TOKEN_SECRET as string, {
    expiresIn: '5m',
  })
};

export const generateRefreshToken = (user: PrismaModel.User) => {
  return jwt.sign({
    id: user.id,
    email: user.email,
  },
    process.env.REFRESH_TOKEN_SECRET as string, {
    expiresIn: '7d',
  });
};

export const verifyToken = (token: string, secret: string) => {
  return jwt.verify(token, secret);
}
