import asyncHandler from "../utils/asyncHandler.js";
import { analyzeComplaint } from "../services/aiService.js";

export const analyze = asyncHandler(async (req, res) => {
  const analysis = await analyzeComplaint(req.body);
  res.json({
    success: true,
    analysis
  });
});

