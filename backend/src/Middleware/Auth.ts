import jwt from "jsonwebtoken";

export const generateAccessToken = (user) => {
  return jwt.sign({
    id: user.id,
    email: user.email,
    role: user.role,
    username: user.username
  },
    process.env.ACCESS_TOKEN_SECRET as string, {
    expiresIn: '5m',
  })
};

export const generateRefreshToken = (user) => {
  return jwt.sign({
    id: user.id,
    email: user.email,
    role: user.role,
    username: user.username
  },
    process.env.REFRESH_TOKEN_SECRET as string, {
    expiresIn: '7d',
  });
};

export const verifyToken = (token: string, secret: string) => {
  return jwt.verify(token, secret);
}
