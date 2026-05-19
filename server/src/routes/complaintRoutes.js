import express from "express";
import { body, param } from "express-validator";
import {
  createComplaint,
  deleteComplaint,
  getComplaintById,
  getComplaints,
  searchComplaintsByLocation,
  updateComplaint
} from "../controllers/complaintController.js";
import { protect } from "../middleware/authMiddleware.js";
import validateRequest from "../middleware/validateRequest.js";

const router = express.Router();

const complaintValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
  body("title").trim().notEmpty().withMessage("Complaint title is required"),
  body("description").trim().isLength({ min: 15 }).withMessage("Description must be at least 15 characters long"),
  body("category").trim().notEmpty().withMessage("Complaint category is required"),
  body("location").trim().notEmpty().withMessage("Location is required"),
  body("status").optional().isIn(["Pending", "In Progress", "Resolved"]).withMessage("Invalid complaint status")
];

router.get("/search", protect, searchComplaintsByLocation);
router.route("/").post(protect, complaintValidation, validateRequest, createComplaint).get(protect, getComplaints);
router
  .route("/:id")
  .get(protect, param("id").isMongoId().withMessage("Invalid complaint id"), validateRequest, getComplaintById)
  .put(
    protect,
    param("id").isMongoId().withMessage("Invalid complaint id"),
    body("email").optional().isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("description").optional().trim().isLength({ min: 15 }).withMessage("Description must be at least 15 characters long"),
    body("status").optional().isIn(["Pending", "In Progress", "Resolved"]).withMessage("Invalid complaint status"),
    validateRequest,
    updateComplaint
  )
  .delete(protect, param("id").isMongoId().withMessage("Invalid complaint id"), validateRequest, deleteComplaint);

export default router;

