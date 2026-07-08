import React, { useRef, useState } from "react";
import { Download, Upload, Trash2, Sliders, Shield, Sparkles, Check, HelpCircle } from "lucide-react";
import { LogoConfig, LogoTemplate, FigurineType } from "../types";
import { FigurineRenderer } from "./VectorAssets";

interface LogoEditorProps {
  config: LogoConfig;
  onChange: (config: LogoConfig) => void;
}

export const LogoEditor: React.FC<LogoEditorProps> = ({ config, onChange }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [activeTab, setActiveTab] = useState<"templates" | "mascot" | "colors">("templates");

  const templatesList: { id: LogoTemplate; name: string; desc: string; bg: string; accent: string; mascot: string }[] = [
    {
      id: "cyber_neon",
      name: "Cyber Neon",
      desc: "Gaya futuristik dengan grid cyber dan cahaya neon tebal.",
      bg: "#0B0F19",
      accent: "#38BDF8",
      mascot: "#06B6D4",
    },
    {
      id: "otaku_pastel",
      name: "Otaku Pastel",
      desc: "Gaya hangat, imut, dan bersih dengan warna pastel lembut.",
      bg: "#FFFBEB",
      accent: "#FBBF24",
      mascot: "#F59E0B",
    },
    {
      id: "shonen_fire",
      name: "Shonen Fire",
      desc: "Desain penuh energi dengan aksen ledakan merah-oranye.",
      bg: "#180808",
      accent: "#EF4444",
      mascot: "#F97316",
    },
    {
      id: "manga_halftone",
      name: "Manga Halftone",
      desc: "Monokromatik retro dengan gaya cetakan majalah manga klasik.",
      bg: "#F3F4F6",
      accent: "#1F2937",
      mascot: "#111827",
    },
    {
      id: "minimal_line",
      name: "Minimalist Line",
      desc: "Gaya mewah, elegan dengan garis emas-hitam geometris.",
      bg: "#111827",
      accent: "#FBBF24",
      mascot: "#F59E0B",
    },
  ];

  const mascotList: { id: FigurineType; name: string }[] = [
    { id: "mecha_robot", name: "Mecha Robot" },
    { id: "shonen_hero", name: "Shonen Hero" },
    { id: "chibi_girl", name: "Chibi Girl" },
    { id: "nendo_wizard", name: "Chibi Wizard" },
    { id: "ninja_shadow", name: "Ninja Shadow" },
    { id: "kawaii_cat", name: "Kawaii Cat" },
  ];

  const handleTemplateSelect = (tmpl: typeof templatesList[0]) => {
    onChange({
      ...config,
      template: tmpl.id,
      bgColor: tmpl.bg,
      accentColor: tmpl.accent,
      mascotColor: tmpl.mascot,
    });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onChange({
            ...config,
            customImage: event.target.result as string,
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const clearCustomImage = () => {
    onChange({
      ...config,
      customImage: null,
    });
  };

  const triggerDownloadPNG = async () => {
    if (!svgRef.current) return;
    setDownloading(true);
    try {
      const svgElement = svgRef.current;
      const svgString = new XMLSerializer().serializeToString(svgElement);
      const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
      const blobURL = URL.createObjectURL(svgBlob);

      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement("canvas");
        const size = 1024; // 1K High-res output
        canvas.width = size;
        canvas.height = size;
        const context = canvas.getContext("2d");
        if (context) {
          context.fillStyle = "transparent";
          context.fillRect(0, 0, size, size);
          context.drawImage(image, 0, 0, size, size);

          const pngDataUrl = canvas.toDataURL("image/png");
          const downloadLink = document.createElement("a");
          downloadLink.href = pngDataUrl;
          downloadLink.download = `${config.title.toLowerCase().replace(/\s+/g, "_")}_logo.png`;
          document.body.appendChild(downloadLink);
          downloadLink.click();
          document.body.removeChild(downloadLink);
        }
        URL.revokeObjectURL(blobURL);
        setDownloading(false);
      };
      image.src = blobURL;
    } catch (err) {
      console.error("Gagal mendownload PNG:", err);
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
      downloadLink.download = `${config.title.toLowerCase().replace(/\s+/g, "_")}_logo.svg`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      URL.revokeObjectURL(svgUrl);
    } catch (err) {
      console.error("Gagal mendownload SVG:", err);
    }
  };

  // Helper to get text color based on background lightness
  const getIdealTextColor = (bgColor: string) => {
    if (bgColor === "#FFFBEB" || bgColor === "#F3F4F6") return "#1F2937";
    return "#FFFFFF";
  };

  const textContrastColor = getIdealTextColor(config.bgColor);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="logo-editor-view">
      {/* LEFT: Logo Preview Area */}
      <div className="lg:col-span-5 flex flex-col items-center justify-center bg-slate-900 border border-slate-800 rounded-2xl p-6 relative overflow-hidden group">
        <div className="absolute inset-0 bg-radial-gradient from-slate-950 to-slate-900 z-0 opacity-50 pointer-events-none"></div>

        {/* Dynamic Canvas Container */}
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 z-10 aspect-square rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-slate-800 overflow-hidden bg-slate-950 flex items-center justify-center p-2">
          {/* Logo SVG rendering */}
          <svg
            ref={svgRef}
            id="logo-svg-element"
            viewBox="0 0 300 300"
            className="w-full h-full transition-all duration-300 select-none"
            style={{ backgroundColor: config.bgColor }}
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Definitions for gradients and shadows */}
            <defs>
              <radialGradient id="logoBackgroundGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={config.accentColor} stopOpacity="0.45" />
                <stop offset="100%" stopColor={config.bgColor} stopOpacity="0" />
              </radialGradient>
              <filter id="neonFilterGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation={config.glowStrength} result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              {/* Circular Path for Text */}
              <path id="circularTextPath" d="M 150, 150 m -115, 0 a 115,115 0 1,1 230,0 a 115,115 0 1,1 -230,0" fill="none" />
            </defs>

            {/* Neon Background Grids for Specific Templates */}
            {config.template === "cyber_neon" && (
              <g opacity="0.15">
                <line x1="0" y1="50" x2="300" y2="50" stroke={config.accentColor} strokeWidth="1" />
                <line x1="0" y1="100" x2="300" y2="100" stroke={config.accentColor} strokeWidth="1" />
                <line x1="0" y1="150" x2="300" y2="150" stroke={config.accentColor} strokeWidth="1" />
                <line x1="0" y1="200" x2="300" y2="200" stroke={config.accentColor} strokeWidth="1" />
                <line x1="0" y1="250" x2="300" y2="250" stroke={config.accentColor} strokeWidth="1" />
                <line x1="50" y1="0" x2="50" y2="300" stroke={config.accentColor} strokeWidth="1" />
                <line x1="100" y1="0" x2="100" y2="300" stroke={config.accentColor} strokeWidth="1" />
                <line x1="150" y1="0" x2="150" y2="300" stroke={config.accentColor} strokeWidth="1" />
                <line x1="200" y1="0" x2="200" y2="300" stroke={config.accentColor} strokeWidth="1" />
                <line x1="250" y1="0" x2="250" y2="300" stroke={config.accentColor} strokeWidth="1" />
              </g>
            )}

            {config.template === "retro_synth" && (
              <g opacity="0.12">
                <polygon points="150,150 0,300 300,300" fill={config.accentColor} opacity="0.2" />
                <line x1="150" y1="150" x2="0" y2="300" stroke={config.accentColor} strokeWidth="2" />
                <line x1="150" y1="150" x2="50" y2="300" stroke={config.accentColor} strokeWidth="2" />
                <line x1="150" y1="150" x2="100" y2="300" stroke={config.accentColor} strokeWidth="2" />
                <line x1="150" y1="150" x2="150" y2="300" stroke={config.accentColor} strokeWidth="2" />
                <line x1="150" y1="150" x2="200" y2="300" stroke={config.accentColor} strokeWidth="2" />
                <line x1="150" y1="150" x2="250" y2="300" stroke={config.accentColor} strokeWidth="2" />
                <line x1="150" y1="150" x2="300" y2="300" stroke={config.accentColor} strokeWidth="2" />
              </g>
            )}

            {/* Radial glow background */}
            <circle cx="150" cy="150" r="130" fill="url(#logoBackgroundGlow)" />

            {/* Geometric Outer Rings */}
            {config.template === "minimal_line" ? (
              <>
                <circle cx="150" cy="150" r="138" stroke={config.accentColor} strokeWidth="1.5" strokeDasharray="10, 5" fill="none" opacity="0.8" />
                <circle cx="150" cy="150" r="130" stroke={config.accentColor} strokeWidth="3" fill="none" />
                <circle cx="150" cy="150" r="124" stroke={config.accentColor} strokeWidth="0.5" fill="none" />
              </>
            ) : config.template === "cyber_neon" ? (
              <>
                {/* Hexagon shape outer border */}
                <polygon
                  points="150,15 267,82 267,218 150,285 33,218 33,82"
                  stroke={config.accentColor}
                  strokeWidth="4"
                  fill="none"
                  filter="url(#neonFilterGlow)"
                />
                <polygon
                  points="150,23 257,85 257,215 150,277 43,215 43,85"
                  stroke={config.accentColor}
                  strokeWidth="1"
                  fill="none"
                  opacity="0.5"
                />
              </>
            ) : config.template === "shonen_fire" ? (
              <>
                {/* Explosive points outer shape */}
                <path
                  d="M150,10 L170,45 L205,25 L195,60 L230,60 L200,85 L220,115 L180,110 L180,145 L150,125 L120,145 L120,110 L80,115 L100,85 L70,60 L105,60 L95,25 L130,45 Z"
                  transform="translate(0, 0) scale(2) translate(-75, -60)"
                  fill={config.accentColor}
                  opacity="0.15"
                />
                <circle cx="150" cy="150" r="135" stroke={config.accentColor} strokeWidth="4" strokeDasharray="30 10 5 10" fill="none" />
              </>
            ) : (
              <>
                <circle cx="150" cy="150" r="135" stroke={config.accentColor} strokeWidth="4" fill="none" />
                <circle cx="150" cy="150" r="128" stroke={textContrastColor} strokeWidth="1" opacity="0.3" fill="none" />
              </>
            )}

            {/* Inner Graphic Grid/Details */}
            {config.template === "manga_halftone" && (
              <g opacity="0.1">
                {/* Halftone dots simulator */}
                <circle cx="80" cy="80" r="4" fill="#000" />
                <circle cx="100" cy="80" r="4" fill="#000" />
                <circle cx="120" cy="80" r="4" fill="#000" />
                <circle cx="80" cy="100" r="4" fill="#000" />
                <circle cx="100" cy="100" r="4" fill="#000" />
                <circle cx="120" cy="100" r="4" fill="#000" />
                <circle cx="180" cy="80" r="4" fill="#000" />
                <circle cx="200" cy="80" r="4" fill="#000" />
                <circle cx="220" cy="80" r="4" fill="#000" />
                <circle cx="180" cy="100" r="4" fill="#000" />
                <circle cx="200" cy="100" r="4" fill="#000" />
                <circle cx="220" cy="100" r="4" fill="#000" />
                <rect x="50" y="145" width="200" height="10" fill="#000" />
              </g>
            )}

            {/* The Shelf Layer */}
            <g opacity="0.9">
              {config.template === "minimal_line" ? (
                // Elegant thin lines shelf
                <>
                  <rect x="70" y="195" width="160" height="4" fill={config.accentColor} rx="2" />
                  <line x1="90" y1="199" x2="95" y2="215" stroke={config.accentColor} strokeWidth="2" />
                  <line x1="210" y1="199" x2="205" y2="215" stroke={config.accentColor} strokeWidth="2" />
                </>
              ) : config.template === "cyber_neon" ? (
                // Glowing cyan neon shelf bar
                <>
                  <rect x="60" y="195" width="180" height="8" fill={config.accentColor} rx="4" filter="url(#neonFilterGlow)" />
                  <rect x="65" y="197" width="170" height="4" fill="#FFFFFF" rx="2" />
                </>
              ) : (
                // Standard neat shelf silhouette
                <>
                  <rect x="65" y="195" width="170" height="8" fill={textContrastColor} rx="2" opacity="0.9" />
                  <rect x="70" y="203" width="160" height="3" fill={config.accentColor} rx="1" />
                </>
              )}
            </g>

            {/* Central Figurine Mascot (Vector or Custom Upload) */}
            <g transform="translate(100, 95) scale(1.0)" id="logo-central-mascot">
              {config.customImage ? (
                <image
                  href={config.customImage}
                  x="-20"
                  y="-15"
                  width="140"
                  height="140"
                  clipPath="url(#mascotCircleClip)"
                  preserveAspectRatio="xMidYMid slice"
                />
              ) : (
                <FigurineRenderer
                  type={config.subtitle as any || "mecha_robot"}
                  color={config.mascotColor}
                  className="w-[100px] h-[100px] filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]"
                />
              )}
            </g>

            {/* Curved Path Text Ring (For Curved Title) */}
            {config.useBorderText && (
              <text fill={config.accentColor} fontSize="11" fontWeight="bold" letterSpacing="5" className="uppercase font-mono">
                <textPath href="#circularTextPath" startOffset="50%" textAnchor="middle">
                  {config.title} • {config.subtitle.replace("_", " ")} REVIEW • COLLECTOR HUB
                </textPath>
              </text>
            )}

            {/* Logo Center Text Plate */}
            {!config.useBorderText && (
              <g transform="translate(150, 240)">
                {/* Background Plate */}
                <rect
                  x="-85"
                  y="-22"
                  width="170"
                  height="36"
                  rx="6"
                  fill={config.bgColor === "#FFFBEB" || config.bgColor === "#F3F4F6" ? "#1E293B" : "#0F172A"}
                  stroke={config.accentColor}
                  strokeWidth="2"
                  filter={config.template === "cyber_neon" ? "url(#neonFilterGlow)" : ""}
                />
                {/* Main Channel Title */}
                <text
                  x="0"
                  y="2"
                  fill="#FFFFFF"
                  fontSize="16"
                  fontWeight="900"
                  textAnchor="middle"
                  letterSpacing="1"
                  className="font-sans uppercase"
                >
                  {config.title}
                </text>
                {/* Katana accent line or decorative dots */}
                <circle cx="-70" cy="-4" r="2" fill={config.accentColor} />
                <circle cx="70" cy="-4" r="2" fill={config.accentColor} />
                {/* Accent Subtitle (Katakana or slogan) */}
                <text
                  x="0"
                  y="11"
                  fill={config.accentColor}
                  fontSize="7.5"
                  fontWeight="bold"
                  textAnchor="middle"
                  letterSpacing="2.5"
                  className="font-mono uppercase opacity-90"
                >
                  ラック・アニメ
                </text>
              </g>
            )}

            {/* Decorative Stars or Sparkles around mascot */}
            <g transform="translate(150, 150)" opacity="0.8">
              <circle cx="-50" cy="-40" r="2" fill={config.accentColor} />
              <circle cx="55" cy="-35" r="3" fill="#FFF" />
              <circle cx="45" cy="-60" r="1.5" fill={config.accentColor} />
              <circle cx="-60" cy="15" r="2.5" fill="#FFF" />
            </g>
          </svg>
        </div>

        {/* View Details */}
        <p className="mt-4 text-xs text-slate-400 font-mono text-center">
          SVG Vector Canvas • Resolusi Output: 1024 × 1024 px (1:1)
        </p>

        {/* Upload Button overlay */}
        <div className="mt-4 flex gap-2 z-10 w-full max-w-xs">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs font-semibold rounded-lg border border-slate-700 transition"
            title="Upload gambar miniatur kustom untuk ditaruh di tengah logo"
          >
            <Upload className="w-3.5 h-3.5 text-sky-400" />
            {config.customImage ? "Ganti Foto" : "Upload Foto"}
          </button>
          {config.customImage && (
            <button
              onClick={clearCustomImage}
              className="px-3 py-2 bg-rose-950/40 hover:bg-rose-900/60 text-rose-400 border border-rose-900/50 rounded-lg transition"
              title="Hapus foto kustom"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
        />
      </div>

      {/* RIGHT: Logo Customization Panel */}
      <div className="lg:col-span-7 flex flex-col bg-slate-950 border border-slate-800 rounded-2xl p-6">
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-800 mb-6">
          <button
            onClick={() => setActiveTab("templates")}
            className={`flex-1 pb-3 text-sm font-semibold tracking-wide border-b-2 transition ${
              activeTab === "templates" ? "border-sky-500 text-white" : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Sparkles className="w-4 h-4 inline mr-1.5" />
            1. Tema & Gaya
          </button>
          <button
            onClick={() => setActiveTab("mascot")}
            className={`flex-1 pb-3 text-sm font-semibold tracking-wide border-b-2 transition ${
              activeTab === "mascot" ? "border-sky-500 text-white" : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Shield className="w-4 h-4 inline mr-1.5" />
            2. Karakter Mascot
          </button>
          <button
            onClick={() => setActiveTab("colors")}
            className={`flex-1 pb-3 text-sm font-semibold tracking-wide border-b-2 transition ${
              activeTab === "colors" ? "border-sky-500 text-white" : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Sliders className="w-4 h-4 inline mr-1.5" />
            3. Warna & Teks
          </button>
        </div>

        {/* Tab 1: Templates List */}
        {activeTab === "templates" && (
          <div className="space-y-4 flex-1">
            <h3 className="text-white text-sm font-bold tracking-wide">PILIH TEMA UTAMA LOGO:</h3>
            <div className="grid grid-cols-1 gap-3">
              {templatesList.map((tmpl) => {
                const isActive = config.template === tmpl.id;
                return (
                  <button
                    key={tmpl.id}
                    onClick={() => handleTemplateSelect(tmpl)}
                    className={`flex items-start text-left p-4 rounded-xl border transition ${
                      isActive
                        ? "bg-sky-950/20 border-sky-500 shadow-[0_0_15px_rgba(56,189,248,0.1)]"
                        : "bg-slate-900/50 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    {/* Visual Preset Circle Mini */}
                    <div
                      className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center mr-4 shrink-0 shadow-inner"
                      style={{ backgroundColor: tmpl.bg }}
                    >
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: tmpl.accent }} />
                    </div>
                    {/* Template Descriptions */}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-white font-bold text-sm">{tmpl.name}</span>
                        {isActive && <span className="bg-sky-500 text-slate-950 text-[10px] font-black px-1.5 py-0.5 rounded uppercase">AKTIF</span>}
                      </div>
                      <p className="text-slate-400 text-xs mt-1 leading-relaxed">{tmpl.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 2: Mascot Config */}
        {activeTab === "mascot" && (
          <div className="space-y-5 flex-1">
            <div className="flex items-center justify-between">
              <h3 className="text-white text-sm font-bold tracking-wide">PILIH SILUET MINIATUR ANIME:</h3>
              <span className="text-xs text-amber-500 bg-amber-950/40 px-2 py-0.5 rounded font-mono border border-amber-900/50">Gaya Figurine 3D</span>
            </div>

            {config.customImage ? (
              <div className="p-4 bg-amber-950/20 border border-amber-900/50 rounded-xl flex items-center gap-3">
                <div className="p-2 bg-amber-950/50 rounded-lg text-amber-400 font-bold font-mono text-sm">INFO</div>
                <p className="text-xs text-amber-200 leading-relaxed">
                  Anda sedang menggunakan <strong>Foto Kustom</strong>. Matikan atau hapus foto kustom di panel kiri jika ingin kembali menggunakan visual siluet anime bawaan kami.
                </p>
              </div>
            ) : null}

            <div className="grid grid-cols-2 gap-3">
              {mascotList.map((m) => {
                const isActive = config.subtitle === m.id;
                return (
                  <button
                    key={m.id}
                    disabled={!!config.customImage}
                    onClick={() => onChange({ ...config, subtitle: m.id })}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border transition ${
                      config.customImage
                        ? "opacity-40 cursor-not-allowed"
                        : isActive
                        ? "bg-sky-950/20 border-sky-500 text-sky-400"
                        : "bg-slate-900/50 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white"
                    }`}
                  >
                    <div className="w-16 h-16 mb-2">
                      <FigurineRenderer type={m.id} color={isActive ? config.accentColor : "#475569"} className="w-full h-full" />
                    </div>
                    <span className="text-xs font-bold font-mono tracking-wide">{m.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab 3: Colors & Text */}
        {activeTab === "colors" && (
          <div className="space-y-6 flex-1">
            <div>
              <h3 className="text-white text-sm font-bold tracking-wide mb-3">TULISAN UTAMA CHANNEL:</h3>
              <div className="space-y-3">
                <div>
                  <label className="text-slate-400 text-xs font-semibold block mb-1">Nama Channel YouTube:</label>
                  <input
                    type="text"
                    value={config.title}
                    onChange={(e) => onChange({ ...config, title: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 text-white rounded-lg px-3 py-2 text-sm font-semibold focus:outline-none focus:border-sky-500 font-mono uppercase"
                    placeholder="Contoh: RAK ANIME"
                  />
                </div>
                <div className="flex items-center gap-4 py-2">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={config.useBorderText}
                      onChange={(e) => onChange({ ...config, useBorderText: e.target.checked })}
                      className="rounded border-slate-700 bg-slate-900 text-sky-500 focus:ring-sky-500 w-4 h-4"
                    />
                    <span className="text-white text-xs font-bold">Gunakan teks melingkar di pinggir logo</span>
                  </label>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-white text-sm font-bold tracking-wide mb-3">SKEMA WARNA LOGO:</h3>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-slate-400 text-xs font-semibold block mb-1">Warna Background:</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={config.bgColor}
                      onChange={(e) => onChange({ ...config, bgColor: e.target.value })}
                      className="w-8 h-8 rounded border-0 bg-transparent cursor-pointer"
                    />
                    <span className="text-[11px] font-mono text-slate-300 select-all">{config.bgColor}</span>
                  </div>
                </div>
                <div>
                  <label className="text-slate-400 text-xs font-semibold block mb-1">Warna Aksen/Neon:</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={config.accentColor}
                      onChange={(e) => onChange({ ...config, accentColor: e.target.value })}
                      className="w-8 h-8 rounded border-0 bg-transparent cursor-pointer"
                    />
                    <span className="text-[11px] font-mono text-slate-300 select-all">{config.accentColor}</span>
                  </div>
                </div>
                <div>
                  <label className="text-slate-400 text-xs font-semibold block mb-1">Warna Figur/Maskot:</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={config.mascotColor}
                      onChange={(e) => onChange({ ...config, mascotColor: e.target.value })}
                      className="w-8 h-8 rounded border-0 bg-transparent cursor-pointer"
                    />
                    <span className="text-[11px] font-mono text-slate-300 select-all">{config.mascotColor}</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-slate-400 text-xs font-semibold">Kekuatan Glow Cahaya Neon:</label>
                <span className="text-xs text-sky-400 font-mono font-bold">{config.glowStrength} px</span>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                step="0.5"
                value={config.glowStrength}
                onChange={(e) => onChange({ ...config, glowStrength: parseFloat(e.target.value) })}
                className="w-full accent-sky-500 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-[10px] text-slate-500 font-mono block mt-1">Mengontrol intensitas drop-shadow dan blur neon di sekeliling logo.</span>
            </div>
          </div>
        )}

        {/* BOTTOM: Action and Download Panel */}
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
          <button
            onClick={triggerDownloadPNG}
            disabled={downloading}
            className="flex-1 bg-gradient-to-r from-sky-600 to-sky-500 hover:from-sky-500 hover:to-sky-400 disabled:from-sky-800 disabled:to-sky-800 text-slate-950 font-sans font-extrabold text-sm py-3 px-4 rounded-xl shadow-lg shadow-sky-950/20 transition flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4 text-slate-950" />
            {downloading ? "Memproses PNG..." : "Download Logo (High-Res PNG)"}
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
