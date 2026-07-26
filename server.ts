import express from "express";
import path from "path";
import fs from "fs";
import { execFile } from "child_process";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// GET /api/harvester/code -> Get harvester.py content
app.get("/api/harvester/code", (req, res) => {
  try {
    const filePath = path.join(process.cwd(), "harvester.py");
    if (fs.existsSync(filePath)) {
      const code = fs.readFileSync(filePath, "utf-8");
      return res.json({ success: true, code });
    } else {
      return res.status(404).json({ success: false, error: "harvester.py not found" });
    }
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
});

// POST /api/harvester/run -> Execute python3 harvester.py
app.post("/api/harvester/run", (req, res) => {
  const { folderPath } = req.body || {};
  const args = ["harvester.py"];
  if (folderPath && typeof folderPath === "string" && folderPath.trim() !== "") {
    args.push(folderPath.trim());
  }

  execFile("python3", args, { cwd: process.cwd() }, (error, stdout, stderr) => {
    let records: any[] = [];
    const lines = stdout.split("\n");
    let jsonBuffer = "";
    
    // Parse json objects printed by harvester.py
    for (const line of lines) {
      if (line.trim().startsWith("{") || jsonBuffer) {
        jsonBuffer += line + "\n";
        if (line.trim().endsWith("}") || line.trim().startsWith("}")) {
          try {
            const parsed = JSON.parse(jsonBuffer);
            records.push(parsed);
            jsonBuffer = "";
          } catch {
            // Continuation of multi-line json
          }
        }
      }
    }

    // Fallback parsing if JSON array or formatted differently
    if (records.length === 0) {
      try {
        const fullParsed = JSON.parse(stdout);
        if (Array.isArray(fullParsed)) records = fullParsed;
      } catch {
        // Ignored
      }
    }

    return res.json({
      success: !error,
      error: error ? error.message : null,
      rawOutput: stdout,
      stderr: stderr,
      records: records
    });
  });
});

async function startServer() {
  // Vite middleware for development vs static serve for production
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
    console.log(`Local Harvester server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
