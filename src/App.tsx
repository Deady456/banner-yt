/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sparkles, Image, Tv, BrainCircuit, Heart, Info, Hammer, Settings } from "lucide-react";
import { motion } from "motion/react";

// Types
import { StudioTab, LogoConfig, BannerConfig, AIBrandingData } from "./types";

// Components
import { LogoEditor } from "./components/LogoEditor";
import { BannerEditor } from "./components/BannerEditor";
import { YoutubeMockup } from "./components/YoutubeMockup";
import { AiBrandingAssistant } from "./components/AiBrandingAssistant";

export default function App() {
  const [activeTab, setActiveTab] = useState<StudioTab>("branding_studio");
  const [studioMode, setStudioMode] = useState<"logo" | "banner">("banner");

  // Initial State: Pre-populated with gorgeous, professional defaults
  const [logoConfig, setLogoConfig] = useState<LogoConfig>({
    template: "cyber_neon",
    title: "RAK ANIME",
    subtitle: "mecha_robot",
    bgColor: "#0B0F19",
    accentColor: "#38BDF8",
    mascotColor: "#06B6D4",
    useBorderText: false,
    customImage: null,
    glowStrength: 4,
  });

  const [bannerConfig, setBannerConfig] = useState<BannerConfig>({
    template: "rak_koleksi",
    title: "RAK ANIME",
    subtitle: "UNBOXING • REVIEW • DEKORASI KAMAR",
    tagline: "• VIDEO BARU SETIAP MINGGU •",
    textColor: "#FFFFFF",
    accentColor: "#10B981",
    bgColor: "#0A0D14",
    ledColor: "#06B6D4",
    showGrid: true,
    showSafeAreas: false,
    figurines: [
      {
        id: "fig_init_1",
        type: "shonen_hero",
        x: 22,
        y: 72,
        scale: 1.0,
        flipped: false,
        color: "#10B981",
      },
      {
        id: "fig_init_2",
        type: "mecha_robot",
        x: 48,
        y: 72,
        scale: 1.15,
        flipped: false,
        color: "#38BDF8",
      },
      {
        id: "fig_init_3",
        type: "kawaii_cat",
        x: 76,
        y: 72,
        scale: 1.0,
        flipped: true,
        color: "#FBBF24",
      },
    ],
    stickers: [
      {
        id: "stk_init_1",
        type: "japanese_limited",
        x: 88,
        y: 28,
        scale: 1.1,
        rotation: 12,
      },
      {
        id: "stk_init_2",
        type: "unboxing_star",
        x: 12,
        y: 25,
        scale: 1.15,
        rotation: -10,
      },
    ],
  });

  const [aiBrandingData, setAiBrandingData] = useState<AIBrandingData | null>(null);

  // Sync title changes automatically between logo and banner to keep branding consistent
  const handleLogoChange = (newLogoConfig: LogoConfig) => {
    setLogoConfig(newLogoConfig);
    // Propagate title to banner
    if (newLogoConfig.title !== logoConfig.title) {
      setBannerConfig((prev) => ({ ...prev, title: newLogoConfig.title }));
    }
  };

  const handleBannerChange = (newBannerConfig: BannerConfig) => {
    setBannerConfig(newBannerConfig);
    // Propagate title to logo
    if (newBannerConfig.title !== bannerConfig.title) {
      setLogoConfig((prev) => ({ ...prev, title: newBannerConfig.title }));
    }
  };

  const applySloganToBanner = (slogan: string) => {
    setBannerConfig((prev) => ({
      ...prev,
      tagline: `• ${slogan.toUpperCase()} •`,
    }));
  };

  const applyAiBrandingToState = (data: AIBrandingData) => {
    setAiBrandingData(data);
    if (data.channelSlogan && data.channelSlogan.length > 0) {
      setBannerConfig((prev) => ({
        ...prev,
        tagline: `• ${data.channelSlogan[0].toUpperCase()} •`,
      }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans" id="applet-root-container">
      {/* HEADER TOP BAR */}
      <header className="bg-slate-900/60 backdrop-blur-md border-b border-slate-800 sticky top-0 z-30 select-none">
        <div className="max-w-7xl mx-auto px-4 py-3 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo & Slogan */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-rose-600 flex items-center justify-center shadow-lg shadow-amber-950/20 border border-amber-400/20">
              <Sparkles className="w-5 h-5 text-slate-950 font-black animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-white font-extrabold text-base tracking-widest font-mono">RAK ANIME</h1>
                <span className="bg-rose-500/10 text-rose-400 font-mono text-[9px] font-black px-1.5 py-0.5 rounded border border-rose-500/20">YOUTUBE HUB</span>
              </div>
              <p className="text-slate-400 text-xs leading-none">Studio Branding & Desain Koleksi Miniatur AI</p>
            </div>
          </div>

          {/* Quick Stats Banner Title Display */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-slate-500 uppercase">Saluran:</span>
            <input
              type="text"
              value={logoConfig.title}
              onChange={(e) => {
                const val = e.target.value.toUpperCase();
                setLogoConfig((p) => ({ ...p, title: val }));
                setBannerConfig((p) => ({ ...p, title: val }));
              }}
              className="bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-xs font-mono font-black text-amber-400 text-center w-36 uppercase tracking-wider focus:outline-none focus:border-amber-500"
              placeholder="NAMA CHANNEL"
              title="Edit nama channel YouTube Anda di sini!"
            />
          </div>

          {/* Navigation Tab Pills */}
          <nav className="flex bg-slate-950 border border-slate-800 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab("branding_studio")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-extrabold tracking-wide transition ${
                activeTab === "branding_studio"
                  ? "bg-gradient-to-r from-amber-600 to-rose-600 text-slate-950 shadow-md"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Image className="w-3.5 h-3.5" />
              1. Desain Aset
            </button>
            <button
              onClick={() => setActiveTab("youtube_mockup")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-extrabold tracking-wide transition ${
                activeTab === "youtube_mockup"
                  ? "bg-gradient-to-r from-amber-600 to-rose-600 text-slate-950 shadow-md"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Tv className="w-3.5 h-3.5" />
              2. Simulator YouTube
            </button>
            <button
              onClick={() => setActiveTab("ai_assistant")}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-extrabold tracking-wide transition ${
                activeTab === "ai_assistant"
                  ? "bg-gradient-to-r from-amber-600 to-rose-600 text-slate-950 shadow-md"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <BrainCircuit className="w-3.5 h-3.5" />
              3. Asisten AI Gemini
            </button>
          </nav>
        </div>
      </header>

      {/* MAIN WORKBENCH CONTENT */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8 flex flex-col justify-start">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="w-full flex-1"
        >
          {/* TAB: BRANDING STUDIO DESIGN TOOLS */}
          {activeTab === "branding_studio" && (
            <div className="space-y-6">
              {/* Studio mode sub tab selector */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Hammer className="w-4 h-4 text-amber-500" />
                  <h2 className="text-white font-bold text-sm sm:text-base tracking-wide uppercase">MEJA KERJA DESAIN</h2>
                </div>

                <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-lg">
                  <button
                    onClick={() => setStudioMode("banner")}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold font-mono transition ${
                      studioMode === "banner" ? "bg-emerald-500 text-slate-950" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Banner Saluran (16:9)
                  </button>
                  <button
                    onClick={() => setStudioMode("logo")}
                    className={`px-3 py-1.5 rounded-md text-xs font-bold font-mono transition ${
                      studioMode === "logo" ? "bg-sky-500 text-slate-950" : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    Logo Profil (1:1)
                  </button>
                </div>
              </div>

              {/* RENDER ACTIVE DESIGNS */}
              {studioMode === "banner" ? (
                <BannerEditor config={bannerConfig} onChange={handleBannerChange} />
              ) : (
                <LogoEditor config={logoConfig} onChange={handleLogoChange} />
              )}
            </div>
          )}

          {/* TAB: YOUTUBE SITE SIMULATOR MOCKUP */}
          {activeTab === "youtube_mockup" && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-3">
                <h2 className="text-white font-bold text-base tracking-wide uppercase">PRATINJAU INTEGRASI SALURAN</h2>
              </div>
              <YoutubeMockup logoConfig={logoConfig} bannerConfig={bannerConfig} aiData={aiBrandingData} />
            </div>
          )}

          {/* TAB: GEMINI AI BRANDING ASSISTANT */}
          {activeTab === "ai_assistant" && (
            <div className="space-y-6">
              <div className="border-b border-slate-800 pb-3">
                <h2 className="text-white font-bold text-base tracking-wide uppercase">DASHBOARD IDE & SEO OPTIMIZER AI</h2>
              </div>
              <AiBrandingAssistant
                channelName={logoConfig.title}
                onApplySlogan={applySloganToBanner}
                onApplyBranding={applyAiBrandingToState}
                currentBranding={aiBrandingData}
              />
            </div>
          )}
        </motion.div>
      </main>

      {/* FOOTER METADATA BAR */}
      <footer className="bg-slate-900/40 border-t border-slate-950/80 mt-12 py-6 text-center select-none font-mono">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1.5 justify-center">
            <span>Dibuat khusus untuk channel</span>
            <span className="text-slate-300 font-extrabold uppercase bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
              {logoConfig.title || "RAK ANIME"}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <span>Ditenagai oleh</span>
            <span className="text-amber-500 font-bold flex items-center gap-1">Gemini 3.5 & React 19</span>
            <span>•</span>
            <span className="text-slate-400 hover:text-slate-200 cursor-pointer flex items-center gap-1">
              Otaku Figure Hub <Heart className="w-3 h-3 text-red-500 fill-red-500" />
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
