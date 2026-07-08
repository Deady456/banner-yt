import React, { useState } from "react";
import { Sparkles, Send, Copy, Check, ArrowRight, BrainCircuit, RefreshCw, MessageSquare, Clipboard } from "lucide-react";
import { AIBrandingData } from "../types";

interface AiBrandingAssistantProps {
  channelName: string;
  onApplySlogan: (slogan: string) => void;
  onApplyBranding: (data: AIBrandingData) => void;
  currentBranding: AIBrandingData | null;
}

export const AiBrandingAssistant: React.FC<AiBrandingAssistantProps> = ({
  channelName,
  onApplySlogan,
  onApplyBranding,
  currentBranding,
}) => {
  const [focalTheme, setFocalTheme] = useState("Unboxing Figure Anime, Review Figurines, Diorama Kamar Otaku, Hunting Vlogs Jepang");
  const [targetAudience, setTargetAudience] = useState("Kolektor figure anime, gamer, otaku, pecinta dekorasi kamar, wibu lokal di Indonesia");
  const [extraPrompt, setExtraPrompt] = useState("Fokus pada nendoroid imut, figma action pose, tips merawat mainan dari kelembapan, dan cara hemat belanja figure.");
  
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const loadingPhrases = [
    "Membuka segel kotak figure...",
    "Membersihkan debu di lemari pajangan...",
    "Mengkalibrasi asisten AI Otaku Gemini...",
    "Merancang tata letak lemari Rak Anime...",
    "Mengatur lampu strip LED studio...",
    "Menyusun naskah unboxing clickbait...",
    "Mengoptimalkan kata kunci SEO wibu lokal...",
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleIdeate = async () => {
    setLoading(true);
    setError(null);
    setLoadingStep(0);

    // Dynamic loading text intervals
    const interval = setInterval(() => {
      setLoadingStep((prev) => (prev + 1) % loadingPhrases.length);
    }, 1500);

    try {
      const response = await fetch("/api/branding/ideate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channelName,
          focalTheme,
          targetAudience,
          extraPrompt,
        }),
      });

      const result = await response.json();
      if (result.success && result.data) {
        onApplyBranding(result.data);
      } else {
        throw new Error(result.error || "Gagal mendapatkan ide dari Gemini.");
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Terjadi kesalahan saat menghubungi server.");
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="ai-branding-assistant-panel">
      {/* LEFT: AI Parameters Configuration Input */}
      <div className="lg:col-span-5 flex flex-col bg-slate-950 border border-slate-800 rounded-2xl p-6 h-fit space-y-5">
        <div className="flex items-center gap-2.5 border-b border-slate-800 pb-4">
          <BrainCircuit className="w-6 h-6 text-amber-500" />
          <div>
            <h3 className="text-white text-sm font-black tracking-wide">ASISTEN BRANDING GEMINI</h3>
            <p className="text-[10px] text-slate-400 font-mono">MODEL: GEMINI-3.5-FLASH (FREE)</p>
          </div>
        </div>

        <div className="space-y-4">
          {/* Channel Name Display */}
          <div>
            <label className="text-slate-400 text-xs font-semibold block mb-1">Nama Channel YouTube:</label>
            <div className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono text-white select-none uppercase font-bold tracking-wider">
              {channelName || "RAK ANIME"}
            </div>
          </div>

          {/* Focal Niche */}
          <div>
            <label className="text-slate-400 text-xs font-semibold block mb-1">Topik Utama / Fokus Konten:</label>
            <textarea
              rows={3}
              value={focalTheme}
              onChange={(e) => setFocalTheme(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-amber-500 leading-relaxed font-sans"
              placeholder="Masukkan topik konten Anda..."
            />
          </div>

          {/* Target Audience */}
          <div>
            <label className="text-slate-400 text-xs font-semibold block mb-1">Target Audiens Penonton:</label>
            <input
              type="text"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-amber-500 font-sans"
              placeholder="Siapa penonton Anda?"
            />
          </div>

          {/* Extra details context */}
          <div>
            <label className="text-slate-400 text-xs font-semibold block mb-1">Arah Kreatif Tambahan (Opsional):</label>
            <textarea
              rows={3}
              value={extraPrompt}
              onChange={(e) => setExtraPrompt(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-amber-500 leading-relaxed font-sans"
              placeholder="Contoh: Fokus unboxing Hot Toys, tips pencahayaan lemari pajangan..."
            />
          </div>
        </div>

        {error && (
          <div className="p-3 bg-rose-950/30 border border-rose-900/50 rounded-lg text-rose-400 text-xs font-medium">
            ⚠️ {error}
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={handleIdeate}
          disabled={loading}
          className="w-full bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 disabled:from-slate-800 disabled:to-slate-800 text-slate-950 font-sans font-black text-sm py-3 px-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
              <span>Memproses Konsep...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-slate-950" />
              <span>Rancang Ide dengan Gemini AI</span>
            </>
          )}
        </button>
      </div>

      {/* RIGHT: Output Displays */}
      <div className="lg:col-span-7 flex flex-col min-h-[450px]">
        {loading ? (
          /* LOADING CONTAINER ACCENTUATED WITH OTAKU LOGS */
          <div className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="relative w-16 h-16">
              <div className="absolute inset-0 rounded-full border-4 border-slate-800"></div>
              <div className="absolute inset-0 rounded-full border-4 border-t-amber-500 animate-spin"></div>
            </div>
            <div className="space-y-1">
              <p className="text-white font-bold font-mono text-sm uppercase tracking-widest">
                {loadingPhrases[loadingStep]}
              </p>
              <p className="text-slate-500 text-xs font-mono">Menyusun copywriting otaku profesional...</p>
            </div>
            {/* Mock container debug log terminal */}
            <div className="w-full max-w-sm bg-slate-900 rounded p-2.5 border border-slate-800 text-left font-mono text-[9px] text-amber-400/80 leading-normal">
              <div>[SYSTEM] Inisiasi modul kreatif... DONE</div>
              <div>[AI] Mengakses model gemini-3.5-flash... OK</div>
              <div>[AI] Menyesuaikan nada otaku Indonesia... PROSES</div>
              <div>[AI] Membuat deskripsi SEO YouTube... SELESAI</div>
            </div>
          </div>
        ) : currentBranding ? (
          /* COMPLETED AI DATA RESULTS INTERACTIVE LAYOUT */
          <div className="space-y-6 flex-1">
            {/* 1. Slogan / Tagline Options */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3">
              <span className="text-amber-400 text-[10px] font-mono font-black tracking-widest block uppercase">⚡ PILIHAN SLOGAN UNTUK BANNER:</span>
              <div className="grid grid-cols-1 gap-2">
                {currentBranding.channelSlogan.map((slogan, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-900 border border-slate-800 rounded-xl hover:border-slate-700 transition">
                    <span className="text-xs font-semibold text-white font-mono uppercase tracking-wider">"{slogan}"</span>
                    <button
                      onClick={() => {
                        onApplySlogan(slogan);
                        handleCopy(slogan, `slogan_${idx}`);
                      }}
                      className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 text-[10px] font-bold rounded flex items-center gap-1 transition shrink-0"
                    >
                      {copiedIndex === `slogan_${idx}` ? <Check className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                      {copiedIndex === `slogan_${idx}` ? "Disalin!" : "Pakai di Banner"}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Channel About Page */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <span className="text-amber-400 text-[10px] font-mono font-black tracking-widest block uppercase">📖 DESKRIPSI TENTANG CHANNEL (ABOUT):</span>
                <button
                  onClick={() => handleCopy(currentBranding.channelAbout, "about_copy")}
                  className="text-slate-400 hover:text-white flex items-center gap-1 text-[11px] font-mono font-bold"
                >
                  {copiedIndex === "about_copy" ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  {copiedIndex === "about_copy" ? "Teks Disalin!" : "Salin Deskripsi"}
                </button>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-slate-300 text-xs leading-relaxed font-sans whitespace-pre-line max-h-48 overflow-y-auto custom-scrollbar">
                {currentBranding.channelAbout}
              </div>
              <p className="text-[10px] text-slate-500 font-mono italic">
                💡 Deskripsi ini otomatis diaplikasikan ke tab "Tentang" pada Simulator YouTube preview di sebelah!
              </p>
            </div>

            {/* 3. Initial Video Ideas */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3">
              <span className="text-amber-400 text-[10px] font-mono font-black tracking-widest block uppercase">🎬 5 IDE VIDEO PERDANA UNTUK DIUNGGAH:</span>
              <div className="space-y-3.5 max-h-80 overflow-y-auto pr-1 custom-scrollbar">
                {currentBranding.videoIdeas.map((vid, idx) => (
                  <div key={idx} className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
                    <div className="flex items-start justify-between gap-4">
                      <span className="bg-amber-500/10 text-amber-400 font-mono text-[9px] font-black px-1.5 py-0.5 rounded border border-amber-500/20">IDE VIDEO #{idx + 1}</span>
                      <button
                        onClick={() => handleCopy(vid.title, `v_title_${idx}`)}
                        className="text-slate-500 hover:text-slate-300"
                        title="Salin judul video"
                      >
                        {copiedIndex === `v_title_${idx}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Clipboard className="w-3 h-3" />}
                      </button>
                    </div>
                    <h4 className="text-white text-xs font-bold font-sans leading-snug">
                      {vid.title}
                    </h4>
                    <p className="text-slate-300 text-[11px] leading-relaxed">
                      <strong>Konsep Video:</strong> {vid.concept}
                    </p>
                    <p className="text-slate-400 text-[11px] leading-relaxed italic bg-slate-950 p-2 rounded border border-slate-800">
                      <strong>Ide Visual Thumbnail:</strong> {vid.thumbnailIdea}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. AI Image Generation Prompts (English) */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3">
              <span className="text-amber-400 text-[10px] font-mono font-black tracking-widest block uppercase">🖼️ PROMPT AI IMAGE GENERATOR DETAIL:</span>
              <div className="grid grid-cols-1 gap-3">
                {currentBranding.imageGenerationPrompts.map((img, idx) => (
                  <div key={idx} className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-white text-xs font-bold font-mono">Tipe: {img.type} ({img.style})</span>
                      <button
                        onClick={() => handleCopy(img.prompt, `prompt_${idx}`)}
                        className="text-xs text-sky-400 hover:text-sky-300 flex items-center gap-1 font-mono font-bold"
                      >
                        {copiedIndex === `prompt_${idx}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedIndex === `prompt_${idx}` ? "Salin!" : "Salin Prompt"}
                      </button>
                    </div>
                    <p className="text-slate-400 text-[11px] font-mono leading-relaxed select-all bg-slate-950 p-3 rounded border border-slate-800">
                      {img.prompt}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* EMPTY STATE DEFAULT BEFORE RENDER */
          <div className="flex-1 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col items-center justify-center p-8 text-center">
            <BrainCircuit className="w-12 h-12 text-slate-600 mb-3 animate-pulse" />
            <h3 className="text-white text-sm font-bold">Kreativitas AI Belum Dimulai</h3>
            <p className="text-slate-400 text-xs mt-1 max-w-sm leading-relaxed">
              Tekan tombol <strong>"Rancang Ide dengan Gemini AI"</strong> di sebelah kiri untuk menghasilkan naskah unboxing, tag SEO, ide video, dan deskripsi About penonton yang ditulis khusus untuk tema rak mainan anime Anda!
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
