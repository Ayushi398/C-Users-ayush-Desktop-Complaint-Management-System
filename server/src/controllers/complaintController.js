import Complaint from "../models/Complaint.js";
import asyncHandler from "../utils/asyncHandler.js";
import { analyzeComplaint } from "../services/aiService.js";

export const createComplaint = asyncHandler(async (req, res) => {
  const analysis = await analyzeComplaint(req.body);
  const complaint = await Complaint.create({
    ...req.body,
    user: req.user?._id,
    priority: analysis.priority,
    department: analysis.department,
    aiCategory: analysis.category,
    category: analysis.category || req.body.category,
    aiSummary: analysis.summary,
    aiResponse: analysis.response
  });

  res.status(201).json({
    success: true,
    message: "Complaint registered and analyzed successfully",
    complaint
  });
});

export const getComplaints = asyncHandler(async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = Math.min(Number(req.query.limit) || 8, 50);
  const skip = (page - 1) * limit;

  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  if (req.query.status) filter.status = req.query.status;
  if (req.query.priority) filter.priority = req.query.priority;

  const [complaints, total, stats] = await Promise.all([
    Complaint.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).populate("user", "name email role"),
    Complaint.countDocuments(filter),
    Complaint.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 }
        }
      }
    ])
  ]);

  res.json({
    success: true,
    complaints,
    pagination: {
      page,
      limit,
      total,
      pages: Math.ceil(total / limit) || 1
    },
    stats
  });
});

export const getComplaintById = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id).populate("user", "name email role");
  if (!complaint) {
    const error = new Error("Complaint not found");
    error.statusCode = 404;
    throw error;
  }
  res.json({ success: true, complaint });
});

export const updateComplaint = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    const error = new Error("Complaint not found");
    error.statusCode = 404;
    throw error;
  }

  const allowedFields = ["name", "email", "title", "description", "category", "location", "status"];
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) complaint[field] = req.body[field];
  });

  if (req.body.status === "Resolved" && complaint.status !== "Resolved") {
    complaint.resolvedAt = new Date();
  }
  if (req.body.status && req.body.status !== "Resolved") {
    complaint.resolvedAt = undefined;
  }

  const updated = await complaint.save();
  res.json({ success: true, message: "Complaint updated successfully", complaint: updated });
});

export const deleteComplaint = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    const error = new Error("Complaint not found");
    error.statusCode = 404;
    throw error;
  }

  await complaint.deleteOne();
  res.json({ success: true, message: "Complaint deleted successfully" });
});

export const searchComplaintsByLocation = asyncHandler(async (req, res) => {
  const { location } = req.query;
  if (!location) {
    const error = new Error("Location query is required");
    error.statusCode = 400;
    throw error;
  }

  const complaints = await Complaint.find({
    location: { $regex: location, $options: "i" }
  }).sort({ createdAt: -1 });

  res.json({ success: true, complaints });
});

