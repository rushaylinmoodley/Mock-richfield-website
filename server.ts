import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini AI client lazily
  let aiClient: GoogleGenAI | null = null;
  function getGeminiClient(): GoogleGenAI | null {
    if (!aiClient && process.env.GEMINI_API_KEY) {
      aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    }
    return aiClient;
  }

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // AI Admissions & Career Advisor endpoint
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message || typeof message !== "string") {
        return res.status(400).json({ error: "Message is required" });
      }

      const client = getGeminiClient();
      if (client) {
        const systemInstruction = `You are "Richie", the official AI Admissions & Career Advisor for Richfield Graduate Institute of Technology (South Africa).
You provide accurate, encouraging, and detailed guidance about:
- Programmes offered: BSc Information Technology, BSc Computer Science, BCom Business Management, Bachelor of Laws (LLB), Higher Certificates, Diplomas, Postgrad Degrees.
- SAQA Accreditations (CHE, DHET, SAQA, NQF levels 5 to 8).
- Admission & Entry requirements (Matric exemption, APS scores, Maths requirements).
- Campus locations: Bryanston (JHB Main), Umhlanga (Durban), Cape Town, Pretoria, Polokwane, Centurion, Nelspruit, Bloemfontein.
- Tuition Fees & Flexible Payment Plans (Monthly options, Merit Scholarships up to 50%, NSFAS guidance).
- Industry Certifications included at zero extra cost: AWS Academy, Cisco CCNA, IBM, Oracle, CompTIA, Microsoft.
- Graduate Employability rate (88%+ placement within 6 months).

Tone: Warm, professional, inspiring, clear, and helpful. Always invite the user to apply online via the "Apply Now" button or schedule a campus tour.`;

        const model = "gemini-2.5-flash";
        
        // Build prompt context from conversation history if provided
        let fullPrompt = systemInstruction + "\n\nUser Question: " + message;
        if (history && Array.isArray(history) && history.length > 0) {
          const past = history.map((h: any) => `${h.role === 'user' ? 'Student' : 'Advisor'}: ${h.text}`).join('\n');
          fullPrompt = systemInstruction + "\n\nConversation Context:\n" + past + "\n\nStudent: " + message;
        }

        const response = await client.models.generateContent({
          model: model,
          contents: fullPrompt,
        });

        const reply = response.text || "Thank you for asking! Richfield offers top-tier CHE-accredited degrees in IT, Business, Law, and Engineering. How else can I assist your application today?";
        return res.json({ reply, source: "gemini" });
      } else {
        // High quality fallback responses based on keywords
        const lower = message.toLowerCase();
        let fallbackReply = "Welcome to Richfield Graduate Institute of Technology! We offer CHE-accredited degrees and diplomas in Information Technology, Business, Law, and Engineering with free AWS & Cisco certifications built into your curriculum. Would you like to check admission requirements or estimate your tuition fees?";

        if (lower.includes("fee") || lower.includes("cost") || lower.includes("price") || lower.includes("tuition")) {
          fallbackReply = "Richfield offers highly affordable tuition with flexible payment options. Full-time undergraduate degrees range between R38,000 to R48,000 per year, payable in monthly installments from R3,200/month. Early bird bursaries and merit scholarships are also available! Try our interactive Fee Calculator on the Admissions page for an exact breakdown.";
        } else if (lower.includes("it") || lower.includes("bsc") || lower.includes("computer") || lower.includes("software") || lower.includes("cyber")) {
          fallbackReply = "Our Faculty of Information Technology is world-renowned! We offer BSc in Information Technology, BSc in Computer Science, and Higher Certificates in Systems Development. Key features: Included AWS Cloud Practitioner & Cisco CCNA certifications, state-of-the-art labs, and an 88%+ graduate employment rate.";
        } else if (lower.includes("require") || lower.includes("aps") || lower.includes("matric") || lower.includes("entry")) {
          fallbackReply = "Admission Requirements:\n• Degree Programmes: National Senior Certificate (NSC) with Bachelor Pass, minimum APS score of 24+. Pure Maths or Mathematical Literacy welcome depending on qualification.\n• Diplomas: Diploma pass (APS 20+).\n• Higher Certificates: Higher Certificate pass (APS 16+).\nDon't worry if your APS is slightly lower — our Foundation & Bridge pathways are available!";
        } else if (lower.includes("campus") || lower.includes("where") || lower.includes("location") || lower.includes("joburg") || lower.includes("durban") || lower.includes("cape town")) {
          fallbackReply = "Richfield has 8 modern tech-equipped campuses across South Africa: Bryanston (Main JHB Campus), Umhlanga (Durban Hub), Cape Town CBD, Pretoria Arcade, Centurion Tech Park, Polokwane, Nelspruit, and Bloemfontein. You can also study 100% Distance/Online via our Richfield Online Learning Portal!";
        } else if (lower.includes("apply") || lower.includes("deadline") || lower.includes("date")) {
          fallbackReply = "Applications for the 2026 Academic Intake are currently OPEN! You can complete your online application in under 5 minutes right here on our site. Click the 'Apply Now' button at the top of the page to get started with no application fee during early intake.";
        }

        return res.json({ reply: fallbackReply, source: "smart_rules" });
      }
    } catch (err: any) {
      console.error("Error in AI chat route:", err);
      return res.status(500).json({ error: "Failed to generate response", details: err.message });
    }
  });

  // Online Application API
  app.post("/api/apply", (req, res) => {
    const { firstName, lastName, idNumber, email, phone, programme, studyMode, campus } = req.body;
    if (!firstName || !email || !programme) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    const refNum = `RIT-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    res.json({
      success: true,
      applicationNumber: refNum,
      message: `Application submitted successfully for ${firstName} ${lastName}!`,
      details: {
        programme,
        studyMode,
        campus,
        status: "Provisionally Received",
        nextSteps: [
          "Check your email for your official login credentials.",
          "Upload your certified ID copy & Matric Results.",
          "An Admissions Officer will review your application within 24 hours."
        ]
      }
    });
  });

  // Enquiry API
  app.post("/api/enquire", (req, res) => {
    const { name, email, phone, question } = req.body;
    res.json({
      success: true,
      message: `Thank you ${name || "prospective student"}! An academic advisor will contact you at ${email || phone} shortly.`
    });
  });

  // Prospectus Download API
  app.post("/api/prospectus", (req, res) => {
    const { email, faculty } = req.body;
    res.json({
      success: true,
      downloadUrl: "#",
      message: `The 2026 Richfield Official Prospectus (${faculty || "All Faculties"}) has been sent to ${email}!`
    });
  });

  // Vite middleware in dev, static serving in prod
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
