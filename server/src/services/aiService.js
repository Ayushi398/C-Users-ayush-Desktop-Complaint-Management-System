const departmentRules = [
  { keys: ["water", "pipeline", "leakage", "drain", "sewer"], department: "Water Department", category: "Water Supply" },
  { keys: ["garbage", "waste", "trash", "dump", "sanitation"], department: "Sanitation Department", category: "Sanitation" },
  { keys: ["electric", "electricity", "power", "streetlight", "transformer"], department: "Electricity Department", category: "Electricity" },
  { keys: ["road", "pothole", "traffic", "street"], department: "Public Works Department", category: "Roads and Infrastructure" },
  { keys: ["health", "hospital", "medical", "mosquito", "dengue"], department: "Health Department", category: "Public Health" }
];

const fallbackAnalysis = ({ title = "", description = "", category = "" }) => {
  const text = `${title} ${description} ${category}`.toLowerCase();
  const highWords = ["urgent", "danger", "severe", "accident", "fire", "flood", "contaminated", "electric shock"];
  const lowWords = ["minor", "request", "suggestion", "small"];
  const priority = highWords.some((word) => text.includes(word))
    ? "High"
    : lowWords.some((word) => text.includes(word))
      ? "Low"
      : "Medium";

  const matched = departmentRules.find((rule) => rule.keys.some((key) => text.includes(key)));
  const cleanCategory = matched?.category || category || "General Civic Issue";
  const department = matched?.department || "General Administration";
  const summarySource = description.length > 170 ? `${description.slice(0, 167)}...` : description;

  return {
    priority,
    department,
    category: cleanCategory,
    summary: `${title}: ${summarySource}`,
    response: `Thank you for reporting this issue. Your complaint has been categorized as ${cleanCategory} and forwarded to the ${department}. The team will review it and update the status soon.`
  };
};

const extractJson = (content) => {
  const match = content.match(/\{[\s\S]*\}/);
  if (!match) return null;
  return JSON.parse(match[0]);
};

export const analyzeComplaint = async (complaint) => {
  const fallback = fallbackAnalysis(complaint);

  if (!process.env.OPENROUTER_API_KEY) return fallback;

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.CLIENT_URL || "http://localhost:5173",
        "X-Title": "AI-Based Smart Complaint Management System"
      },
      body: JSON.stringify({
        model: process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You analyze municipal complaints. Return only valid JSON with keys: priority, department, category, summary, response. Priority must be High, Medium, or Low."
          },
          {
            role: "user",
            content: JSON.stringify({
              title: complaint.title,
              description: complaint.description,
              category: complaint.category,
              location: complaint.location
            })
          }
        ],
        temperature: 0.2
      })
    });

    if (!response.ok) return fallback;
    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";
    const parsed = extractJson(content);
    if (!parsed) return fallback;

    return {
      priority: ["High", "Medium", "Low"].includes(parsed.priority) ? parsed.priority : fallback.priority,
      department: parsed.department || fallback.department,
      category: parsed.category || fallback.category,
      summary: parsed.summary || fallback.summary,
      response: parsed.response || fallback.response
    };
  } catch (error) {
    console.warn("AI service fallback used:", error.message);
    return fallback;
  }
};

