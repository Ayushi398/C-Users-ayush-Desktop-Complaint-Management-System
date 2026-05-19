import express from "express";
import { body } from "express-validator";
import { analyze } from "../controllers/aiController.js";
import { protect } from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";

const router = express.Router();

router.post(
  "/analyze",
  protect,
  [
    body("title").trim().notEmpty().withMessage("Complaint title is required"),
    body("description").trim().isLength({ min: 15 }).withMessage("Description must be at least 15 characters long"),
    body("category").trim().notEmpty().withMessage("Complaint category is required"),
    body("location").trim().notEmpty().withMessage("Location is required")
  ],
  validateRequest,
  analyze
);

export default router;

