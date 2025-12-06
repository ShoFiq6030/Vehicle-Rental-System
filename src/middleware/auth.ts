import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config";

const auth = (...roles: string[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const bearerToken = req.headers.authorization;

      if (!bearerToken) {
        return res.status(401).json({ message: "No token provided" });
      }

      const token = bearerToken.split(" ")[1];

      if (!token) {
        return res.status(401).json({ message: "Invalid token format" });
      }

      let decoded: JwtPayload;

      try {
        decoded = jwt.verify(token, config.jwtSecret!) as JwtPayload;
      } catch (verifyError) {
        return res.status(401).json({
          message: "Token is invalid or expired",
        });
      }

      req.user = decoded;

      // Role based check
      if (roles.length && !roles.includes(decoded.role as string)) {
        return res.status(403).json({
          message: "Forbidden: You do not have permission",
        });
      }

      next();
    } catch (err: any) {
      res.status(500).json({
        success: false,
        message: "Server error: " + err.message,
      });
    }
  };
};

export default auth;
