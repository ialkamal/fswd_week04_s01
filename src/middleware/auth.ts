import { Request, Response, NextFunction } from "express";

export const auth = (req: Request, res: Response, next: NextFunction) => {
  const rs = req.body;
  if (!rs) {
    res.status(400).json({ error: "Bad Request!" });
    return;
  }
  if (rs?.auth_email === "ismail@udacity.com") next();
  else res.status(401).json({ error: "Unauthorized!" });
};
