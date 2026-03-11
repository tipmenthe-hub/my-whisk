import express from "express";
import { Whisk } from "@rohitaryal/whisk-api";

const app = express();
app.use(express.json());

const COOKIE = process.env.COOKIE;

if (!COOKIE) {
  console.error("❌ Variable d'environnement COOKIE manquante !");
  process.exit(1);
}

// Route santé (pour vérifier que le serveur tourne)
app.get("/", (req, res) => {
  res.json({ status: "✅ Whisk API Server is running" });
});

// Route : générer une image
app.post("/generate", async (req, res) => {
  try {
    const { prompt, aspect } = req.body;

    if (!prompt) {
      return res.status(400).json({ success: false, error: "Le champ 'prompt' est requis." });
    }

    const whisk = new Whisk(COOKIE);
    const project = await whisk.newProject("API Project");
    const media = await project.generateImage({
      prompt,
      aspectRatio: aspect || "IMAGE_ASPECT_RATIO_LANDSCAPE",
    });

    res.json({ success: true, mediaId: media.id, data: media });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

app.listen(3000, () => {
  console.log("✅ Serveur démarré sur le port 3000");
});
