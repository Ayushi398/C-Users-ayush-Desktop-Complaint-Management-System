import mongoose from "mongoose";

const ComplaintSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"]
    },
    title: {
      type: String,
      required: [true, "Complaint title is required"],
      trim: true,
      maxlength: 120
    },
    description: {
      type: String,
      required: [true, "Complaint description is required"],
      trim: true,
      minlength: [15, "Description must be at least 15 characters long"]
    },
    category: {
      type: String,
      required: [true, "Complaint category is required"],
      trim: true
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending"
    },
    priority: {
      type: String,
      enum: ["High", "Medium", "Low"],
      default: "Medium"
    },
    department: {
      type: String,
      default: "General Administration"
    },
    aiCategory: {
      type: String,
      default: ""
    },
    aiSummary: {
      type: String,
      default: ""
    },
    aiResponse: {
      type: String,
      default: ""
    },
    resolvedAt: Date
  },
  { timestamps: true }
);

ComplaintSchema.index({ location: "text", title: "text", description: "text" });

export default mongoose.model("Complaint", ComplaintSchema);

