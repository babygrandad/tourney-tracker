import { Request, Response, NextFunction } from "express";


export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(`Error: `, err.stack || err);

  const status = err.status || 500;
  const message = err.message || 'Server Error';

  // Show stack trace only in development
  const response: any = { msg: message };
  if (process.env.NODE_ENV !== "production" && err.stack) {
    response.stack = err.stack
  }

  res.status(status).json(response);
}
