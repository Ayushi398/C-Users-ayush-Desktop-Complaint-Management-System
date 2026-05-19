import jwt from "jsonwebtoken";
import User from "../models/User.js";
import asyncHandler from "../utils/asyncHandler.js";

export const protect = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

  if (!token) {
    const error = new Error("Access denied. No token provided.");
    error.statusCode = 401;
    throw error;
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) {
      const error = new Error("Access denied. User no longer exists.");
      error.statusCode = 401;
      throw error;
    }
    next();
  } catch {
    const error = new Error("Access denied. Invalid or expired token.");
    error.statusCode = 401;
    throw error;
  }
});

export const adminOnly = (req, _res, next) => {
  if (req.user?.role === "admin") return next();
  const error = new Error("Admin access required");
  error.statusCode = 403;
  next(error);
};

