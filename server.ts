import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json());

const DB_FILE = path.join(process.cwd(), "db.json");

interface DbSchema {
  users: any[];
  submissions: any[];
}

function loadDb(): DbSchema {
  if (fs.existsSync(DB_FILE)) {
    try {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(data);
    } catch (e) {
      console.error("Error reading db.json, returning defaults", e);
    }
  }

  const defaultDb: DbSchema = {
    users: [
      {
        id: "user-applicant-1",
        email: "sarah.jenkins@neotech.io",
        name: "Dr. Sarah Jenkins",
        organization: "NeoTech Innovations Inc.",
        role: "applicant",
        createdAt: "2026-01-15T08:00:00Z"
      },
      {
        id: "user-applicant-2",
        email: "dev@quantumlabs.ai",
        name: "Alex Rivera",
        organization: "Quantum AI Labs",
        role: "applicant",
        createdAt: "2026-02-10T09:30:00Z"
      },
      {
        id: "user-admin",
        email: "marcus.vance@capcorporate.ai",
        name: "Marcus Vance",
        organization: "Cap Corporate AI Investment Board",
        role: "admin",
        createdAt: "2025-12-01T10:00:00Z"
      }
    ],
    submissions: [
      {
        id: "grant-001",
        applicantId: "user-applicant-1",
        applicantName: "Dr. Sarah Jenkins",
        applicantOrg: "NeoTech Innovations Inc.",
        title: "Hyper-Fast Gemma Distillation for IoT Edge Devices",
        trackId: "track-1",
        description: "This project aims to develop a novel quantization and task-specific distillation pipeline for Gemma-2B, enabling high-precision natural language comprehension on micro-controllers with under 1GB of memory. By leveraging structured attention pruning, we achieve a 4.2x reduction in latency with less than 1.5% degradation in benchmark performance.",
        budgetRequested: 112000,
        timelineMonths: 9,
        expectedImpact: "Enables real-time off-grid predictive maintenance guidance for industrial wind turbines, avoiding hundreds of thousands of dollars in satellite data fees.",
        technicalArchitecture: "1. Attention-head pruning using task-specific activation weightings.\n2. 4-bit integer quantization optimized for ARM Cortex-M micro-architectures.\n3. Knowledge distillation using a server-grade Gemma-9B model as the teacher.",
        status: "Approved",
        createdAt: "2026-06-01T14:30:00Z",
        updatedAt: "2026-06-15T11:00:00Z",
        reviews: [
          {
            id: "rev-1",
            reviewerId: "user-admin",
            reviewerName: "Marcus Vance",
            previousStatus: "Draft",
            newStatus: "Submitted",
            comment: "Application successfully received and validated against technical requirements.",
            createdAt: "2026-06-01T14:45:00Z"
          },
          {
            id: "rev-2",
            reviewerId: "user-admin",
            reviewerName: "Marcus Vance",
            previousStatus: "Submitted",
            newStatus: "Under Review",
            comment: "Assigned to the Edge AI Advisory sub-committee. Preliminary feedback is positive regarding the ARM micro-architecture benchmarks.",
            createdAt: "2026-06-05T09:15:00Z"
          },
          {
            id: "rev-3",
            reviewerId: "user-admin",
            reviewerName: "Marcus Vance",
            previousStatus: "Under Review",
            newStatus: "Approved",
            comment: "The board has unanimously approved the NeoTech proposal. Funding of $112,000 will be disbursed in three milestone-based tranches of 40%, 30%, and 30%. Congratulations!",
            createdAt: "2026-06-15T11:00:00Z"
          }
        ]
      },
      {
        id: "grant-002",
        applicantId: "user-applicant-2",
        applicantName: "Alex Rivera",
        applicantOrg: "Quantum AI Labs",
        title: "Self-Healing Zero-Trust Multi-Agent Coordination Fabric",
        trackId: "track-2",
        description: "A sovereign agentic mesh designed for secure multi-party computation. Utilizing encrypted decentralized key exchanges, agents execute consensus-driven operations across hybrid cloud architectures without exposing underlying database credentials.",
        budgetRequested: 245000,
        timelineMonths: 12,
        expectedImpact: "Provides financial institutions with an auditable, fully air-gapped system for automated compliance audits and real-time transaction monitoring.",
        technicalArchitecture: "1. Fully Homomorphic Encryption (FHE) for agent state files.\n2. Decentralized cryptographic signatures for decision authorization.\n3. Ephemeral isolation pods running in sandboxed WebAssembly execution runtimes.",
        status: "Under Review",
        createdAt: "2026-06-18T10:20:00Z",
        updatedAt: "2026-06-20T16:00:00Z",
        reviews: [
          {
            id: "rev-4",
            reviewerId: "user-admin",
            reviewerName: "Marcus Vance",
            previousStatus: "Draft",
            newStatus: "Submitted",
            comment: "Portal submission complete.",
            createdAt: "2026-06-18T10:20:00Z"
          },
          {
            id: "rev-5",
            reviewerId: "user-admin",
            reviewerName: "Marcus Vance",
            previousStatus: "Submitted",
            newStatus: "Under Review",
            comment: "Securing reviewer clearance from the Cybersecurity division to evaluate homomorphic speed overheads.",
            createdAt: "2026-06-20T16:00:00Z"
          }
        ]
      },
      {
        id: "grant-003",
        applicantId: "user-applicant-1",
        applicantName: "Dr. Sarah Jenkins",
        applicantOrg: "NeoTech Innovations Inc.",
        title: "Autonomous Drone Warehouse Inventory Scanner",
        trackId: "track-3",
        description: "Utilizing on-board visual-inertial odometry (VIO) and lightweight multimodal vision networks to identify mislabeled stock, damaged packaging, and shelf occupancy rates in massive manufacturing warehouses.",
        budgetRequested: 185000,
        timelineMonths: 6,
        expectedImpact: "Brings inventory verification cycle times down from 14 days to 4 hours, and significantly enhances warehouse floor safety through automated hazard reporting.",
        technicalArchitecture: "1. Dual-camera visual-inertial SLAM for localized mapping.\n2. Custom-quantized YOLO-World architecture running locally on edge TPU boards.",
        status: "Revision Required",
        createdAt: "2026-06-22T11:40:00Z",
        updatedAt: "2026-06-25T14:00:00Z",
        reviews: [
          {
            id: "rev-6",
            reviewerId: "user-admin",
            reviewerName: "Marcus Vance",
            previousStatus: "Draft",
            newStatus: "Submitted",
            comment: "Initial submission completed.",
            createdAt: "2026-06-22T11:40:00Z"
          },
          {
            id: "rev-7",
            reviewerId: "user-admin",
            reviewerName: "Marcus Vance",
            previousStatus: "Submitted",
            newStatus: "Revision Required",
            comment: "Please specify the exact hardware constraints for the Edge TPU boards. Is the budget sufficient to cover 5 commercial testing modules? Please update the technical architecture section accordingly.",
            createdAt: "2026-06-25T14:00:00Z"
          }
        ]
      }
    ]
  };

  saveDb(defaultDb);
  return defaultDb;
}

function saveDb(db: DbSchema) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf-8");
  } catch (e) {
    console.error("Error writing db.json", e);
  }
}

// Ensure database file is initialized on start
const db = loadDb();

// 1. POST /api/auth/login
app.post("/api/auth/login", (req, res) => {
  const { email, name, organization, role, action } = req.body;

  if (!email) {
    return res.status(400).json({ error: "Email is required." });
  }

  const currentDb = loadDb();
  let user = currentDb.users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (action === "register" || !user) {
    if (!user) {
      user = {
        id: `user-${Date.now()}`,
        email: email,
        name: name || email.split("@")[0],
        organization: organization || "Independent",
        role: role || "applicant",
        createdAt: new Date().toISOString()
      };
      currentDb.users.push(user);
      saveDb(currentDb);
    }
  }

  res.json({ user });
});

// 2. GET /api/submissions
app.get("/api/submissions", (req, res) => {
  const currentDb = loadDb();
  res.json(currentDb.submissions);
});

// 3. POST /api/submissions
app.post("/api/submissions", (req, res) => {
  const {
    title,
    trackId,
    description,
    budgetRequested,
    timelineMonths,
    expectedImpact,
    technicalArchitecture,
    applicantId,
    applicantName,
    applicantOrg,
    isDraft
  } = req.body;

  const currentDb = loadDb();

  const newGrantId = `grant-${String(currentDb.submissions.length + 1).padStart(3, "0")}`;
  const status = isDraft ? "Draft" : "Submitted";

  const reviews = [];
  if (!isDraft) {
    reviews.push({
      id: `rev-${Date.now()}`,
      reviewerId: "system",
      reviewerName: "System Gatekeeper",
      previousStatus: "Draft",
      newStatus: "Submitted",
      comment: "Proposal format accepted. Validation checklist complete.",
      createdAt: new Date().toISOString()
    });
  }

  const newSubmission = {
    id: newGrantId,
    applicantId,
    applicantName,
    applicantOrg,
    title: title || "",
    trackId: trackId || "track-1",
    description: description || "",
    budgetRequested: Number(budgetRequested) || 0,
    timelineMonths: Number(timelineMonths) || 6,
    expectedImpact: expectedImpact || "",
    technicalArchitecture: technicalArchitecture || "",
    status,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    reviews
  };

  currentDb.submissions.unshift(newSubmission);
  saveDb(currentDb);

  res.status(201).json(newSubmission);
});

// 4. PUT /api/submissions/:id/status
app.put("/api/submissions/:id/status", (req, res) => {
  const { id } = req.params;
  const { status, comment, reviewerId, reviewerName } = req.body;

  const currentDb = loadDb();
  const submissionIdx = currentDb.submissions.findIndex((s) => s.id === id);

  if (submissionIdx === -1) {
    return res.status(404).json({ error: "Submission not found." });
  }

  const submission = currentDb.submissions[submissionIdx];
  const previousStatus = submission.status;

  const newReview = {
    id: `rev-${Date.now()}`,
    reviewerId,
    reviewerName,
    previousStatus,
    newStatus: status,
    comment,
    createdAt: new Date().toISOString()
  };

  submission.status = status;
  submission.updatedAt = new Date().toISOString();
  submission.reviews.push(newReview);

  currentDb.submissions[submissionIdx] = submission;
  saveDb(currentDb);

  res.json(submission);
});

// Start server
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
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
