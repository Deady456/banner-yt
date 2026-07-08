import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

// Parse JSON bodies
app.use(express.json());

// Initialize Gemini Client safely
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("⚠️ GEMINI_API_KEY environment variable is not defined.");
}

// Helper to handle client requests for channel ideation & copywriting
app.post("/api/branding/ideate", async (req, res) => {
  try {
    const { channelName, focalTheme, targetAudience, extraPrompt } = req.body;

    if (!ai) {
      return res.status(500).json({
        error: "Sistem AI belum terkonfigurasi. Pastikan GEMINI_API_KEY telah diatur di panel Secrets."
      });
    }

    const systemInstruction = `Anda adalah Spesialis Branding YouTube Senior dan Konsultan Kreatif Konten Anime/Kolektor Mainan (Otaku).
Tugas Anda adalah membantu pengguna mengembangkan konsep channel YouTube baru mereka yang bernama "${channelName || "Rak Anime"}".
Fokus utama channel ini adalah seputar: ${focalTheme || "Koleksi miniatur anime, action figure, diorama, unboxing, dan dekorasi rak anime room"}.
Gunakan Bahasa Indonesia yang gaul, bersahabat, kreatif, penuh antusiasme, namun tetap profesional dan persuasif untuk menarik audiens otaku lokal.`;

    const prompt = `Berikan ide branding lengkap untuk channel YouTube "${channelName || "Rak Anime"}".
Target audiens: ${targetAudience || "Pecinta anime, kolektor figure, otaku dekorasi ruangan, gamer, remaja hingga dewasa muda di Indonesia"}.
Konteks tambahan dari pengguna: "${extraPrompt || "Ingin membuat konten dekorasi kamar, unboxing figma/nendoroid, dan tips merawat figure agar tidak berdebu"}".

Berikan respons dalam format JSON dengan struktur berikut:
1. channelSlogan: Slogan singkat (tagline) yang eye-catching untuk dipajang di banner YouTube (berikan 3 opsi keren).
2. channelAbout: Teks deskripsi "Tentang Channel / About Page" sepanjang 2-3 paragraf yang menarik, mengajak subscribe, menyertakan link medsos fiktif, serta dioptimasi untuk SEO YouTube (menggunakan kata kunci relevan seperti unboxing, figure anime, koleksi, rak anime).
3. videoIdeas: 5 ide konten video pertama yang sangat menarik untuk diunggah (termasuk usulan Judul Video yang klikbait/memancing rasa penasaran, Deskripsi Singkat Konten, dan Ide Visual Thumbnail).
4. imageGenerationPrompts: 3 ide prompt bahasa Inggris yang sangat detail untuk digunakan pada generator gambar AI (seperti Midjourney atau Stable Diffusion) untuk menghasilkan logo profil dan banner tambahan, mencakup gaya anime, miniature, shelf, LED studio lighting, dll.
5. channelKeywords: 10 tag/kata kunci YouTube penting untuk SEO pencarian channel ini.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            channelSlogan: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 opsi tagline pendek untuk dipajang di banner."
            },
            channelAbout: {
              type: Type.STRING,
              description: "Deskripsi tentang channel YouTube untuk tab About/Deskripsi."
            },
            videoIdeas: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING, description: "Judul video yang sangat menarik dan mengundang klik." },
                  concept: { type: Type.STRING, description: "Penjelasan singkat isi/konsep konten video tersebut." },
                  thumbnailIdea: { type: Type.STRING, description: "Rancangan visual atau adegan untuk gambar thumbnail." }
                },
                required: ["title", "concept", "thumbnailIdea"]
              },
              description: "5 ide judul video perdana beserta konsep dan ide thumbnail."
            },
            imageGenerationPrompts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  type: { type: Type.STRING, description: "Jenis aset, misalnya 'Logo' atau 'Banner'." },
                  prompt: { type: Type.STRING, description: "Prompt bahasa Inggris detail untuk AI Image Generator." },
                  style: { type: Type.STRING, description: "Deskripsi gaya visual, misal: Cyberpunk Neon, Cozy Wooden, Pastel Cute." }
                },
                required: ["type", "prompt", "style"]
              },
              description: "3 prompt gambar bahasa Inggris untuk generator AI."
            },
            channelKeywords: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "10 kata kunci/tag SEO YouTube terbaik."
            }
          },
          required: ["channelSlogan", "channelAbout", "videoIdeas", "imageGenerationPrompts", "channelKeywords"]
        }
      }
    });

    const responseText = response.text || "{}";
    const brandingData = JSON.parse(responseText.trim());

    res.json({
      success: true,
      data: brandingData
    });
  } catch (error: any) {
    console.error("Error generating branding info:", error);
    res.status(500).json({
      success: false,
      error: error.message || "Gagal menghasilkan ide branding dari AI."
    });
  }
});

// Setup Vite Dev Server / Static Assets
async function initializeApp() {
  if (process.env.NODE_ENV !== "production") {
    // In development mode, use Vite middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // In production mode, serve built files from dist
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 Server running on http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

initializeApp().catch((err) => {
  console.error("Failed to initialize server:", err);
  process.exit(1);
});
