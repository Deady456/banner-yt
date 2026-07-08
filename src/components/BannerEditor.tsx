import React, { useRef, useState } from "react";
import { Download, Plus, Trash2, FlipHorizontal, Maximize2, Shield, Eye, EyeOff, LayoutGrid } from "lucide-react";
import { BannerConfig, BannerTemplate, FigurineType, StickerType, FigurineSticker, DecoSticker } from "../types";
import { FigurineRenderer, StickerRenderer } from "./VectorAssets";

interface BannerEditorProps {
  config: BannerConfig;
  onChange: (config: BannerConfig) => void;
}

export const BannerEditor: React.FC<BannerEditorProps> = ({ config, onChange }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<"general" | "shelves" | "stickers">("general");
  const [selectedFigurineId, setSelectedFigurineId] = useState<string | null>(null);

  const bannerTemplates: { id: BannerTemplate; name: string; desc: string; bg: string; accent: string; led: string }[] = [
    {
      id: "rak_koleksi",
      name: "Rak Koleksi LED",
      desc: "Lemari kaca pajangan mewah dengan sorotan lampu LED neon.",
      bg: "#0A0D14",
      accent: "#10B981",
      led: "#06B6D4",
    },
    {
      id: "neon_gamer",
      name: "Neon Room Setup",
      desc: "Latar kamar gaming bertema vaporwave cyberpunk dengan rak dinding.",
      bg: "#0F0C1B",
      accent: "#EC4899",
      led: "#D946EF",
    },
    {
      id: "manga_grid",
      name: "Manga Action Comic",
      desc: "Panel-panel halaman komik manga hitam-putih dengan garis aksi dramatis.",
      bg: "#111827",
      accent: "#374151",
      led: "#9CA3AF",
    },
    {
      id: "minimalist_gold",
      name: "Minimalist Luxury",
      desc: "Sentuhan mewah garis emas tipis di atas kanvas abu-abu matte gelap.",
      bg: "#18181B",
      accent: "#FBBF24",
      led: "#FBBF24",
    },
    {
      id: "retro_synth",
      name: "Retro Synthwave",
      desc: "Grid cakrawala wireframe 80an dengan matahari neon raksasa.",
      bg: "#050510",
      accent: "#F43F5E",
      led: "#38BDF8",
    },
  ];

  const handleTemplateSelect = (tmpl: typeof bannerTemplates[0]) => {
    onChange({
      ...config,
      template: tmpl.id,
      bgColor: tmpl.bg,
      accentColor: tmpl.accent,
      ledColor: tmpl.led,
    });
  };

  // Figurine Shelf Interaction Helpers
  const addFigurineToShelf = (type: FigurineType) => {
    const newFigurine: FigurineSticker = {
      id: `figurine_${Date.now()}`,
      type,
      x: 15 + Math.random() * 70, // Keep in central visible zone horizontally
      y: 72, // Sit on lower shelf by default
      scale: 1.0,
      flipped: false,
      color: config.ledColor,
    };
    const updated = [...config.figurines, newFigurine];
    onChange({ ...config, figurines: updated });
    setSelectedFigurineId(newFigurine.id);
  };

  const updateFigurine = (id: string, updates: Partial<FigurineSticker>) => {
    const updated = config.figurines.map((f) => (f.id === id ? { ...f, ...updates } : f));
    onChange({ ...config, figurines: updated });
  };

  const deleteFigurine = (id: string) => {
    const updated = config.figurines.filter((f) => f.id !== id);
    onChange({ ...config, figurines: updated });
    if (selectedFigurineId === id) setSelectedFigurineId(null);
  };

  // Sticker Placement Helpers
  const addSticker = (type: StickerType) => {
    const newSticker: DecoSticker = {
      id: `sticker_${Date.now()}`,
      type,
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 50,
      scale: 1.0,
      rotation: -10 + Math.random() * 20, // Gentle angle tilt
    };
    onChange({ ...config, stickers: [...config.stickers, newSticker] });
  };

  const updateSticker = (id: string, updates: Partial<DecoSticker>) => {
    const updated = config.stickers.map((s) => (s.id === id ? { ...s, ...updates } : s));
    onChange({ ...config, stickers: updated });
  };

  const deleteSticker = (id: string) => {
    const updated = config.stickers.filter((s) => s.id !== id);
    onChange({ ...config, stickers: updated });
  };

  // Export functions
  const triggerDownloadPNG = async () => {
    if (!svgRef.current) return;
    setDownloading(true);
    try {
      // YouTube official requirements: 2560 x 1440 px
      const width = 2560;
      const height = 1440;

      const svgElement = svgRef.current;
      const svgString = new XMLSerializer().serializeToString(svgElement);
      const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
      const blobURL = URL.createObjectURL(svgBlob);

      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext("2d");
        if (context) {
          context.fillStyle = config.bgColor;
          context.fillRect(0, 0, width, height);
          context.drawImage(image, 0, 0, width, height);

          const pngDataUrl = canvas.toDataURL("image/png");
          const downloadLink = document.createElement("a");
          downloadLink.href = pngDataUrl;
          downloadLink.download = `${config.title.toLowerCase().replace(/\s+/g, "_")}_banner_2560x1440.png`;
          document.body.appendChild(downloadLink);
          downloadLink.click();
          document.body.removeChild(downloadLink);
        }
        URL.revokeObjectURL(blobURL);
        setDownloading(false);
      };
      image.src = blobURL;
    } catch (err) {
      console.error("Gagal mendownload banner PNG:", err);
      setDownloading(false);
    }
  };

  const triggerDownloadSVG = () => {
    if (!svgRef.current) return;
    try {
      const svgString = new XMLSerializer().serializeToString(svgRef.current);
      const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
      const svgUrl = URL.createObjectURL(svgBlob);
      const downloadLink = document.createElement("a");
      downloadLink.href = svgUrl;
      downloadLink.download = `${config.title.toLowerCase().replace(/\s+/g, "_")}_banner.svg`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(svgUrl);
    } catch (err) {
      console.error("Gagal mendownload banner SVG:", err);
    }
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8" id="banner-editor-view">
      {/* LEFT: Banner Preview Area (Takes more horizontal space due to 16:9 widescreen) */}
      <div className="xl:col-span-8 flex flex-col bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 relative overflow-hidden">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-white text-xs font-mono font-bold uppercase tracking-wider">PREVIEW CANVAS (16:9)</span>
          </div>

          <div className="flex gap-2">
            {/* Toggle Safe Area Guideline */}
            <button
              onClick={() => onChange({ ...config, showSafeAreas: !config.showSafeAreas })}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold font-mono transition ${
                config.showSafeAreas
                  ? "bg-amber-950/40 border-amber-500/50 text-amber-400"
                  : "bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
              title="Tampilkan area aman yang akan terlihat di HP, Tablet, dan Desktop"
            >
              {config.showSafeAreas ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              Batas Aman YT
            </button>
          </div>
        </div>

        {/* The 16:9 Widescreen Box */}
        <div className="relative w-full aspect-[16/9] bg-slate-950 rounded-xl border border-slate-950 overflow-hidden shadow-2xl">
          {/* Main SVG Vector Banner */}
          <svg
            ref={svgRef}
            viewBox="0 0 1200 675"
            className="w-full h-full select-none"
            style={{ backgroundColor: config.bgColor }}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* DEFINITIONS */}
            <defs>
              <linearGradient id="bannerLedGlowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={config.ledColor} stopOpacity="0.4" />
                <stop offset="100%" stopColor={config.bgColor} stopOpacity="0" />
              </linearGradient>
              <linearGradient id="cyberSunsetGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={config.accentColor} />
                <stop offset="100%" stopColor="#FB7185" />
              </linearGradient>
              <pattern id="dotPatternGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                <circle cx="15" cy="15" r="1.5" fill={config.accentColor} opacity="0.12" />
              </pattern>
              <filter id="bannerNeonGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* TEMPLATE BACKGROUNDS */}

            {/* Template A: Rak Koleksi (Figure Display Cabinets) */}
            {config.template === "rak_koleksi" && (
              <g id="bg-rak-koleksi">
                {/* Back grid walls */}
                <rect width="1200" height="675" fill="url(#dotPatternGrid)" />
                {/* Vertical display dividers */}
                <line x1="300" y1="0" x2="300" y2="675" stroke={config.accentColor} strokeWidth="1.5" opacity="0.15" />
                <line x1="600" y1="0" x2="600" y2="675" stroke={config.accentColor} strokeWidth="1.5" opacity="0.15" />
                <line x1="900" y1="0" x2="900" y2="675" stroke={config.accentColor} strokeWidth="1.5" opacity="0.15" />

                {/* Decorative LED Glow Strips on background */}
                <rect x="0" y="380" width="1200" height="20" fill="url(#bannerLedGlowGrad)" opacity="0.6" />
                <rect x="0" y="580" width="1200" height="20" fill="url(#bannerLedGlowGrad)" opacity="0.8" />

                {/* Draw Shelves (Row 1 at Y:380, Row 2 at Y:580) */}
                <rect x="0" y="380" width="1200" height="12" fill="#1E293B" stroke={config.ledColor} strokeWidth="1" filter="url(#bannerNeonGlow)" opacity="0.8" />
                <rect x="0" y="580" width="1200" height="14" fill="#0F172A" stroke={config.ledColor} strokeWidth="2" filter="url(#bannerNeonGlow)" />
                {/* Shelf reflection glass lines */}
                <line x1="0" y1="584" x2="1200" y2="584" stroke="#FFFFFF" strokeWidth="2" opacity="0.5" />
                <line x1="0" y1="382" x2="1200" y2="382" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.3" />
              </g>
            )}

            {/* Template B: Neon Gamer Room Setup */}
            {config.template === "neon_gamer" && (
              <g id="bg-neon-gamer">
                {/* Atmospheric neon gradients */}
                <circle cx="150" cy="500" r="300" fill={config.ledColor} opacity="0.15" filter="url(#bannerNeonGlow)" />
                <circle cx="1050" cy="500" r="300" fill={config.accentColor} opacity="0.15" filter="url(#bannerNeonGlow)" />
                {/* Tech wall lines */}
                <path d="M0,450 L350,300 L850,300 L1200,450" fill="none" stroke={config.accentColor} strokeWidth="2" opacity="0.3" />
                <path d="M350,300 L350,0 M850,300 L850,0" fill="none" stroke={config.accentColor} strokeWidth="1.5" opacity="0.2" />

                {/* Floating neon shelving units */}
                <g filter="url(#bannerNeonGlow)">
                  <rect x="100" y="480" width="220" height="8" fill={config.accentColor} rx="4" />
                  <rect x="880" y="480" width="220" height="8" fill={config.accentColor} rx="4" />
                  <rect x="250" y="280" width="700" height="12" fill={config.ledColor} rx="6" />
                </g>
                <rect x="270" y="283" width="660" height="3" fill="#FFFFFF" rx="1" opacity="0.8" />
              </g>
            )}

            {/* Template C: Manga Action Grid */}
            {config.template === "manga_grid" && (
              <g id="bg-manga-grid">
                {/* Comic Panels layout backboard */}
                <rect width="1200" height="675" fill="#1F2937" />
                {/* Diagonal comic splits */}
                <polygon points="0,0 420,0 350,675 0,675" fill="#111827" stroke="#374151" strokeWidth="8" />
                <polygon points="850,0 1200,0 1200,675 780,675" fill="#111827" stroke="#374151" strokeWidth="8" />

                {/* Speed lines in side panels */}
                <path d="M50,100 L300,50 M80,250 L280,180 M20,400 L320,380 M10,550 L290,520" stroke="#374151" strokeWidth="3" opacity="0.6" />
                <path d="M1150,100 L900,50 M1120,250 L920,180 M1180,400 L880,380 M1190,550 L910,520" stroke="#374151" strokeWidth="3" opacity="0.6" />

                {/* Black manga borders */}
                <line x1="350" y1="0" x2="350" y2="675" stroke="#000000" strokeWidth="12" />
                <line x1="850" y1="0" x2="850" y2="675" stroke="#000000" strokeWidth="12" />

                {/* Central shelf panel */}
                <rect x="350" y="480" width="500" height="15" fill="#000000" />
                <rect x="360" y="483" width="480" height="4" fill={config.ledColor} />
              </g>
            )}

            {/* Template D: Minimalist Luxury Gold */}
            {config.template === "minimalist_gold" && (
              <g id="bg-minimalist-gold">
                <rect width="1200" height="675" fill="#18181B" />
                {/* Thin golden geometry lines */}
                <rect x="25" y="25" width="1150" height="625" fill="none" stroke={config.accentColor} strokeWidth="1" opacity="0.4" />
                <rect x="35" y="35" width="1130" height="605" fill="none" stroke={config.accentColor} strokeWidth="1.5" opacity="0.8" />

                {/* Elegant geometric display rings */}
                <circle cx="200" cy="337" r="140" stroke={config.accentColor} strokeWidth="0.5" fill="none" opacity="0.3" />
                <circle cx="1000" cy="337" r="140" stroke={config.accentColor} strokeWidth="0.5" fill="none" opacity="0.3" />

                {/* Thin sleek shelves */}
                <line x1="100" y1="460" x2="1100" y2="460" stroke={config.accentColor} strokeWidth="2.5" />
                <line x1="120" y1="465" x2="1080" y2="465" stroke={config.accentColor} strokeWidth="0.5" opacity="0.5" />
              </g>
            )}

            {/* Template E: Retro Synthwave Grid */}
            {config.template === "retro_synth" && (
              <g id="bg-retro-synth">
                {/* Retro Sun in Center */}
                <circle cx="600" cy="300" r="180" fill="url(#cyberSunsetGrad)" filter="url(#bannerNeonGlow)" opacity="0.8" />
                {/* Horizontal sun slats (retro lines) */}
                <g fill={config.bgColor}>
                  <rect x="400" y="250" width="400" height="4" />
                  <rect x="400" y="280" width="400" height="8" />
                  <rect x="400" y="310" width="400" height="12" />
                  <rect x="400" y="340" width="400" height="18" />
                  <rect x="400" y="380" width="400" height="24" />
                  <rect x="400" y="430" width="400" height="40" />
                </g>

                {/* Perspective ground grid */}
                <g stroke={config.ledColor} strokeWidth="1.5" opacity="0.4" filter="url(#bannerNeonGlow)">
                  {/* Perspective vertical lines */}
                  <line x1="600" y1="420" x2="-600" y2="675" />
                  <line x1="600" y1="420" x2="-200" y2="675" />
                  <line x1="600" y1="420" x2="100" y2="675" />
                  <line x1="600" y1="420" x2="350" y2="675" />
                  <line x1="600" y1="420" x2="500" y2="675" />
                  <line x1="600" y1="420" x2="600" y2="675" />
                  <line x1="600" y1="420" x2="700" y2="675" />
                  <line x1="600" y1="420" x2="850" y2="675" />
                  <line x1="600" y1="420" x2="1100" y2="675" />
                  <line x1="600" y1="420" x2="1400" y2="675" />
                  <line x1="600" y1="420" x2="1800" y2="675" />

                  {/* Horizontal grid lines fading to horizon */}
                  <line x1="-600" y1="430" x2="1800" y2="430" />
                  <line x1="-600" y1="450" x2="1800" y2="450" />
                  <line x1="-600" y1="480" x2="1800" y2="480" />
                  <line x1="-600" y1="520" x2="1800" y2="520" />
                  <line x1="-600" y1="570" x2="1800" y2="570" />
                  <line x1="-600" y1="630" x2="1800" y2="630" />
                </g>

                {/* Cyber shelf platform */}
                <rect x="200" y="450" width="800" height="10" fill="url(#cyberSunsetGrad)" filter="url(#bannerNeonGlow)" />
                <rect x="220" y="452" width="760" height="3" fill="#FFFFFF" />
              </g>
            )}

            {/* VIRTUAL FIGURINES RENDERING (PLACEMENT SYSTEMS) */}
            <g id="figurines-shelf-layer">
              {config.figurines.map((fig) => {
                // Map percentages X & Y to SVG 1200x675 coordinates
                // Keep figurines standing upright on shelves or floors
                // Y: is mostly locked to shelf heights based on templates
                let adjustedY = 480; // Default sitting height
                if (config.template === "rak_koleksi") {
                  adjustedY = fig.x < 50 ? 465 : 465; // Place on lower shelf mainly
                  if (fig.y < 50) adjustedY = 270; // High shelf
                } else if (config.template === "neon_gamer") {
                  adjustedY = fig.x > 25 && fig.x < 75 ? 170 : 375;
                } else if (config.template === "manga_grid") {
                  adjustedY = 370;
                } else if (config.template === "minimalist_gold") {
                  adjustedY = 350;
                } else if (config.template === "retro_synth") {
                  adjustedY = 340;
                }

                const posX = (fig.x / 100) * 1200;
                const size = 110 * fig.scale;
                const isSelected = selectedFigurineId === fig.id;

                return (
                  <g
                    key={fig.id}
                    transform={`translate(${posX - size / 2}, ${adjustedY}) scale(${fig.flipped ? -1 : 1}, 1)`}
                    style={{ transformOrigin: `${size / 2}px ${size}px` }}
                    className="cursor-pointer transition-transform hover:scale-105"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedFigurineId(fig.id);
                      setActiveSubTab("shelves");
                    }}
                  >
                    {/* Glow Spotlight behind active figure */}
                    <ellipse cx={size / 2} cy={size - 5} rx={size * 0.4} ry="8" fill="url(#bannerLedGlowGrad)" opacity="0.6" />

                    {/* Figurine Shadow Silhouette */}
                    <FigurineRenderer
                      type={fig.type}
                      color={fig.color}
                      className="filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
                      style={{ width: `${size}px`, height: `${size}px` }}
                    />

                    {/* Neon pedestal lighting under feet */}
                    <ellipse cx={size / 2} cy={size - 2} rx={size * 0.3} ry="3" fill="#FFFFFF" opacity="0.7" />

                    {/* Selection Indicator Ring */}
                    {isSelected && (
                      <rect
                        x="-5"
                        y="-5"
                        width={size + 10}
                        height={size + 10}
                        stroke="#38BDF8"
                        strokeWidth="1.5"
                        strokeDasharray="4, 4"
                        fill="none"
                        className="animate-pulse"
                      />
                    )}
                  </g>
                );
              })}
            </g>

            {/* CENTRAL BRANDING TEXT ZONE (STRICTLY SECURED INSIDE YOUTUBE SAFE AREA!) */}
            {/* Safe area boundary box is 1546x423 px at center of 2560x1440. */}
            {/* Map to 1200x675: safe height zone is roughly Y: 275 to 400. Center is Y:337. */}
            <g transform="translate(600, 330)" id="central-branding-panel">
              {/* Semi-transparent protective plate backing */}
              <rect
                x="-360"
                y="-95"
                width="720"
                height="155"
                rx="16"
                fill="#0F172A"
                fillOpacity="0.82"
                stroke={config.accentColor}
                strokeWidth="3"
                filter={config.template === "neon_gamer" || config.template === "retro_synth" ? "url(#bannerNeonGlow)" : ""}
              />
              <rect x="-352" y="-87" width="704" height="139" rx="10" fill="none" stroke="#FFFFFF" strokeWidth="0.5" opacity="0.2" />

              {/* Decorative Tech grids inside card */}
              <line x1="-340" y1="-87" x2="340" y2="-87" stroke={config.accentColor} strokeWidth="1" opacity="0.5" />
              <line x1="-340" y1="52" x2="340" y2="52" stroke={config.accentColor} strokeWidth="1" opacity="0.5" />

              {/* Japanese Decorative Badges inside plate */}
              <text x="-310" y="-55" fill={config.accentColor} fontSize="11" fontWeight="black" letterSpacing="4" className="font-mono opacity-85">
                コレクション
              </text>
              <text x="310" y="-55" fill={config.accentColor} fontSize="11" fontWeight="black" letterSpacing="4" className="font-mono opacity-85" textAnchor="end">
                フィギュア
              </text>

              {/* Core Slogan/Tagline */}
              <text
                x="0"
                y="-46"
                fill={config.accentColor}
                fontSize="11"
                fontWeight="black"
                letterSpacing="6"
                textAnchor="middle"
                className="font-mono uppercase"
              >
                {config.tagline || "• ANIME FIGURE COLLECTOR & REVIEW HUB •"}
              </text>

              {/* MAIN CHANNEL TITLE (Ultra bold display) */}
              <text
                x="0"
                y="12"
                fill={config.textColor || "#FFFFFF"}
                fontSize="52"
                fontWeight="900"
                textAnchor="middle"
                letterSpacing="4"
                className="font-sans uppercase filter drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]"
              >
                {config.title || "RAK ANIME"}
              </text>

              {/* Sub-niche tagline */}
              <text
                x="0"
                y="36"
                fill="#94A3B8"
                fontSize="12.5"
                fontWeight="bold"
                letterSpacing="3"
                textAnchor="middle"
                className="font-mono uppercase tracking-widest"
              >
                {config.subtitle || "UNBOXING • REVIEW • DEKORASI KAMAR"}
              </text>
            </g>

            {/* DECORATIVE BADGES/STICKERS LAYER */}
            <g id="stickers-decoration-layer">
              {config.stickers.map((stk) => {
                const posX = (stk.x / 100) * 1200;
                const posY = (stk.y / 100) * 675;
                const scale = stk.scale;

                return (
                  <g
                    key={stk.id}
                    transform={`translate(${posX}, ${posY}) rotate(${stk.rotation}) scale(${scale})`}
                    className="cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Enable deleting/scaling stickers
                    }}
                  >
                    {/* Foreign Object container for HTML Sticker Badges */}
                    <foreignObject width="180" height="100" x="-90" y="-50" className="overflow-visible">
                      <div className="w-full h-full flex items-center justify-center">
                        <StickerRenderer type={stk.type} />
                        {/* Inline Delete sticker button overlay */}
                        <button
                          onClick={() => deleteSticker(stk.id)}
                          className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center text-[9px] font-black border border-white hover:bg-rose-500 shadow"
                        >
                          ×
                        </button>
                      </div>
                    </foreignObject>
                  </g>
                );
              })}
            </g>

            {/* YOUTUBE SAFE AREAS VISUAL OVERLAYS */}
            {config.showSafeAreas && (
              <g id="youtube-safe-areas-overlay" pointerEvents="none">
                {/* Out of Safe Area shading (Top & Bottom bars) */}
                {/* Widescreen band height is 423 pixels out of 1440. */}
                {/* For 1200x675, safe band height is 198px, centered vertically. */}
                {/* Safe zone top: 238px, bottom: 436px */}
                <rect x="0" y="0" width="1200" height="238" fill="#000000" fillOpacity="0.75" />
                <rect x="0" y="436" width="1200" height="239" fill="#000000" fillOpacity="0.75" />

                {/* Safe zone left/right shading for Desktop/Mobile limits */}
                {/* Mobile Safe zone width is 1546 out of 2560. For 1200, it is 724px, centered. */}
                {/* Safe zone left: 238px, right: 962px */}
                <rect x="0" y="238" width="238" height="198" fill="#F43F5E" fillOpacity="0.2" />
                <rect x="962" y="238" width="238" height="198" fill="#F43F5E" fillOpacity="0.2" />

                {/* Bounds stroke markers */}
                <rect x="238" y="238" width="724" height="198" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="6, 6" fill="none" />

                {/* Helpful label overlays */}
                <text x="600" y="230" fill="#F59E0B" fontSize="11" fontWeight="bold" textAnchor="middle" className="font-mono">
                  ▲ AREA TERPOTONG DI TV / KONSOL ▲
                </text>
                <text x="600" y="455" fill="#F59E0B" fontSize="11" fontWeight="bold" textAnchor="middle" className="font-mono">
                  ▼ AREA TERPOTONG DI TV / KONSOL ▼
                </text>
                <text x="248" y="260" fill="#38BDF8" fontSize="10" fontWeight="bold" className="font-mono">
                  ◀ BATAS AMAN HP & DESKTOP (Tengah)
                </text>
                <text x="952" y="260" fill="#38BDF8" fontSize="10" fontWeight="bold" textAnchor="end" className="font-mono">
                  BATAS AMAN HP & DESKTOP ▶
                </text>

                {/* Shading text info */}
                <rect x="520" y="20" width="160" height="22" rx="4" fill="#000" />
                <text x="600" y="34" fill="#FFF" fontSize="9" fontWeight="black" textAnchor="middle" className="font-mono">
                  HANYA TERLIHAT DI TV/XBOX
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Informative shelf selection guide */}
        <div className="mt-4 p-4 bg-slate-950 border border-slate-800 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LayoutGrid className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <p className="text-white text-xs font-bold leading-none">Fitur Lemari Virtual (Rak Anime)</p>
              <p className="text-slate-400 text-[11px] mt-1 leading-relaxed">
                Tambahkan figur anime favorit Anda, atur posisinya secara horizontal pada rak, ubah skala besar-kecilnya, atau balik posisinya.
              </p>
            </div>
          </div>
          {config.showSafeAreas && (
            <div className="bg-amber-950/20 border border-amber-900/50 text-amber-400 text-[10px] font-mono px-2.5 py-1 rounded tracking-wide leading-tight text-center md:text-left">
              💡 Pastikan teks dan logo krusial berada di dalam kotak kuning agar tidak terpotong di HP/Desktop!
            </div>
          )}
        </div>
      </div>

      {/* RIGHT: Banner Customization Panel */}
      <div className="xl:col-span-4 flex flex-col bg-slate-950 border border-slate-800 rounded-2xl p-6">
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 mb-6">
          <button
            onClick={() => setActiveSubTab("general")}
            className={`flex-1 pb-3 text-sm font-semibold tracking-wide border-b-2 transition ${
              activeSubTab === "general" ? "border-emerald-500 text-white" : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            1. Desain Teks
          </button>
          <button
            onClick={() => setActiveSubTab("shelves")}
            className={`flex-1 pb-3 text-sm font-semibold tracking-wide border-b-2 transition ${
              activeSubTab === "shelves" ? "border-emerald-500 text-white" : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            2. Rak & Figur
          </button>
          <button
            onClick={() => setActiveSubTab("stickers")}
            className={`flex-1 pb-3 text-sm font-semibold tracking-wide border-b-2 transition ${
              activeSubTab === "stickers" ? "border-emerald-500 text-white" : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            3. Badge/Stiker
          </button>
        </div>

        {/* Sub-Tab 1: General Styling */}
        {activeSubTab === "general" && (
          <div className="space-y-5 flex-1">
            {/* Title template selector */}
            <div>
              <label className="text-slate-400 text-xs font-semibold block mb-2">Pilih Tema Banner:</label>
              <div className="grid grid-cols-1 gap-2 max-h-48 overflow-y-auto pr-1">
                {bannerTemplates.map((tmpl) => {
                  const isActive = config.template === tmpl.id;
                  return (
                    <button
                      key={tmpl.id}
                      onClick={() => handleTemplateSelect(tmpl)}
                      className={`flex items-center gap-3 p-2.5 rounded-lg border text-left transition ${
                        isActive ? "bg-emerald-950/20 border-emerald-500 text-white" : "bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700"
                      }`}
                    >
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: tmpl.led }} />
                      <div>
                        <div className="text-xs font-bold">{tmpl.name}</div>
                        <div className="text-[10px] text-slate-400 line-clamp-1">{tmpl.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-white text-xs font-bold tracking-widest uppercase">Kustomisasi Teks Banner:</h4>
              <div>
                <label className="text-slate-400 text-[11px] block mb-1">Nama Channel Utama (Tengah):</label>
                <input
                  type="text"
                  value={config.title}
                  onChange={(e) => onChange({ ...config, title: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs font-semibold focus:outline-none focus:border-emerald-500 font-mono uppercase"
                  placeholder="Contoh: RAK ANIME"
                />
              </div>

              <div>
                <label className="text-slate-400 text-[11px] block mb-1">Subtitle Penjelas (Bawah):</label>
                <input
                  type="text"
                  value={config.subtitle}
                  onChange={(e) => onChange({ ...config, subtitle: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs font-semibold focus:outline-none focus:border-emerald-500 font-mono uppercase"
                  placeholder="Contoh: UNBOXING & REVIEW FIGURINE"
                />
              </div>

              <div>
                <label className="text-slate-400 text-[11px] block mb-1">Slogan Promosi (Atas):</label>
                <input
                  type="text"
                  value={config.tagline}
                  onChange={(e) => onChange({ ...config, tagline: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg px-3 py-2 text-xs font-semibold focus:outline-none focus:border-emerald-500 font-mono uppercase"
                  placeholder="Contoh: VIDEO BARU SETIAP MINGGU"
                />
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-white text-xs font-bold tracking-widest uppercase">Warna Pencahayaan LED:</h4>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 text-[11px] block mb-1">LED Strip Glow:</label>
                  <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                    <input
                      type="color"
                      value={config.ledColor}
                      onChange={(e) => onChange({ ...config, ledColor: e.target.value })}
                      className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer"
                    />
                    <span className="text-[10px] font-mono text-slate-300">{config.ledColor}</span>
                  </div>
                </div>
                <div>
                  <label className="text-slate-400 text-[11px] block mb-1">Warna Aksen Banner:</label>
                  <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                    <input
                      type="color"
                      value={config.accentColor}
                      onChange={(e) => onChange({ ...config, accentColor: e.target.value })}
                      className="w-6 h-6 rounded border-0 bg-transparent cursor-pointer"
                    />
                    <span className="text-[10px] font-mono text-slate-300">{config.accentColor}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Sub-Tab 2: Shelves & Virtual Figure Customizer */}
        {activeSubTab === "shelves" && (
          <div className="space-y-4 flex-1 flex flex-col overflow-hidden">
            <div>
              <h3 className="text-white text-xs font-bold mb-2">KLIK UNTUK PAJANG FIGURINE BARU:</h3>
              <div className="grid grid-cols-3 gap-1.5 max-h-36 overflow-y-auto pr-1">
                {(["mecha_robot", "shonen_hero", "chibi_girl", "nendo_wizard", "ninja_shadow", "kawaii_cat"] as FigurineType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => addFigurineToShelf(type)}
                    className="flex flex-col items-center justify-center p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition"
                  >
                    <div className="w-8 h-8 mb-1 text-slate-400">
                      <FigurineRenderer type={type} color={config.ledColor} className="w-full h-full" />
                    </div>
                    <span className="text-[9px] font-mono font-bold text-slate-300 capitalize">{type.replace("_", " ")}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Figurine stickers list inside editor */}
            <div className="flex-1 flex flex-col min-h-0">
              <h3 className="text-white text-xs font-bold mb-2">DAFTAR KOLEKSI DI RAK ({config.figurines.length}):</h3>
              {config.figurines.length === 0 ? (
                <div className="flex-1 border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center p-6 text-center">
                  <Maximize2 className="w-8 h-8 text-slate-600 mb-2" />
                  <p className="text-slate-400 text-xs font-semibold">Rak Anime Masih Kosong</p>
                  <p className="text-slate-500 text-[10px] mt-1">Klik salah satu tombol pajang figur di atas untuk memulai dekorasi banner Anda!</p>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto space-y-2 pr-1 min-h-0">
                  {config.figurines.map((fig) => {
                    const isSelected = selectedFigurineId === fig.id;
                    return (
                      <div
                        key={fig.id}
                        onClick={() => setSelectedFigurineId(fig.id)}
                        className={`p-2.5 rounded-lg border text-left transition flex items-center justify-between cursor-pointer ${
                          isSelected ? "bg-emerald-950/30 border-emerald-500" : "bg-slate-900/50 border-slate-800"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 shrink-0">
                            <FigurineRenderer type={fig.type} color={fig.color} className="w-full h-full" />
                          </div>
                          <div>
                            <span className="text-white text-xs font-bold font-mono capitalize">{fig.type.replace("_", " ")}</span>
                            <div className="text-[10px] text-slate-400 font-mono">Posisi X: {Math.round(fig.x)}%</div>
                          </div>
                        </div>

                        {/* Adjustments overlay when selected */}
                        <div className="flex items-center gap-1.5">
                          {/* Flip horizontal */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              updateFigurine(fig.id, { flipped: !fig.flipped });
                            }}
                            className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded"
                            title="Balik Kiri/Kanan"
                          >
                            <FlipHorizontal className="w-3 h-3" />
                          </button>
                          {/* Scale slider mini */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              const nextScale = fig.scale >= 1.6 ? 0.7 : fig.scale + 0.3;
                              updateFigurine(fig.id, { scale: parseFloat(nextScale.toFixed(1)) });
                            }}
                            className="px-1.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono text-[9px] font-bold"
                            title="Ubah Ukuran"
                          >
                            {fig.scale}x
                          </button>
                          {/* Horizontal shift sliders */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              const nextX = fig.x >= 85 ? 15 : fig.x + 10;
                              updateFigurine(fig.id, { x: nextX });
                            }}
                            className="p-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded font-mono text-[9px] font-bold px-1.5"
                            title="Geser Kanan"
                          >
                            Geser
                          </button>
                          {/* Delete */}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteFigurine(fig.id);
                            }}
                            className="p-1.5 bg-rose-950/40 hover:bg-rose-900/60 text-rose-400 rounded"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Sub-Tab 3: Decorative Stickers */}
        {activeSubTab === "stickers" && (
          <div className="space-y-4 flex-1 flex flex-col">
            <div>
              <h3 className="text-white text-xs font-bold mb-2">KLIK UNTUK SEMATKAN BADGE/STIKER:</h3>
              <div className="grid grid-cols-2 gap-2">
                {(["japanese_limited", "japanese_figure", "otaku_club", "unboxing_star", "review_badge", "new_weekly"] as StickerType[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => addSticker(type)}
                    className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg transition text-left flex flex-col justify-between h-16 relative overflow-hidden"
                  >
                    <span className="text-[9px] font-mono font-bold text-slate-500 uppercase leading-none block">STIKER Badge</span>
                    <div className="transform scale-75 origin-left -translate-y-1">
                      <StickerRenderer type={type} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 flex flex-col min-h-0">
              <h3 className="text-white text-xs font-bold mb-2">STIKER AKTIF DI BANNER ({config.stickers.length}):</h3>
              {config.stickers.length === 0 ? (
                <div className="flex-1 border-2 border-dashed border-slate-800 rounded-xl flex flex-col items-center justify-center p-6 text-center">
                  <Shield className="w-8 h-8 text-slate-600 mb-2" />
                  <p className="text-slate-400 text-xs font-semibold">Belum Ada Stiker Badge</p>
                  <p className="text-slate-500 text-[10px] mt-1">Sematkan stiker logo limited, rating, atau badge Jepang di atas untuk memberi aksen menarik di banner!</p>
                </div>
              ) : (
                <div className="flex-1 overflow-y-auto space-y-2 pr-1 min-h-0">
                  {config.stickers.map((stk) => (
                    <div
                      key={stk.id}
                      className="p-2.5 rounded-lg bg-slate-900/50 border border-slate-800 text-left flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <div className="transform scale-50 w-12 overflow-hidden h-6 shrink-0 flex items-center justify-center">
                          <StickerRenderer type={stk.type} />
                        </div>
                        <span className="text-white text-[11px] font-bold font-mono uppercase">{stk.type.replace("_", " ")}</span>
                      </div>

                      {/* Controls */}
                      <div className="flex items-center gap-1.5">
                        {/* Geser Horizontal */}
                        <button
                          onClick={() => {
                            const nextX = stk.x >= 80 ? 15 : stk.x + 10;
                            updateSticker(stk.id, { x: nextX });
                          }}
                          className="px-1 py-1 bg-slate-800 text-[9px] font-bold text-slate-300 rounded font-mono"
                        >
                          X:{Math.round(stk.x)}
                        </button>
                        {/* Geser Vertikal */}
                        <button
                          onClick={() => {
                            const nextY = stk.y >= 80 ? 15 : stk.y + 10;
                            updateSticker(stk.id, { y: nextY });
                          }}
                          className="px-1 py-1 bg-slate-800 text-[9px] font-bold text-slate-300 rounded font-mono"
                        >
                          Y:{Math.round(stk.y)}
                        </button>
                        {/* Scale */}
                        <button
                          onClick={() => {
                            const nextScale = stk.scale >= 1.5 ? 0.7 : stk.scale + 0.2;
                            updateSticker(stk.id, { scale: parseFloat(nextScale.toFixed(1)) });
                          }}
                          className="px-1 py-1 bg-slate-800 text-[9px] font-bold text-slate-300 rounded font-mono"
                        >
                          {stk.scale}x
                        </button>
                        {/* Delete */}
                        <button
                          onClick={() => deleteSticker(stk.id)}
                          className="p-1 bg-rose-950/40 text-rose-400 rounded hover:bg-rose-900/60"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* BOTTOM: Action and Download Panel */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
          <button
            onClick={triggerDownloadPNG}
            disabled={downloading}
            className="flex-1 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 disabled:from-emerald-800 disabled:to-emerald-800 text-slate-950 font-sans font-extrabold text-sm py-3 px-4 rounded-xl shadow-lg shadow-emerald-950/20 transition flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4 text-slate-950" />
            {downloading ? "Memproses PNG..." : "Download Banner (PNG 2560x1440)"}
          </button>
          <button
            onClick={triggerDownloadSVG}
            className="px-5 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-white font-mono text-xs font-semibold rounded-xl transition flex items-center justify-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            Vector (SVG)
          </button>
        </div>
      </div>
    </div>
  );
};
