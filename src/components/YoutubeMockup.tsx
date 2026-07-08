import React, { useState } from "react";
import { Laptop, Smartphone, Search, Bell, Menu, ThumbsUp, MessageSquare, Share2, CornerRightDown, ExternalLink } from "lucide-react";
import { LogoConfig, BannerConfig, AIBrandingData } from "../types";
import { FigurineRenderer } from "./VectorAssets";

interface YoutubeMockupProps {
  logoConfig: LogoConfig;
  bannerConfig: BannerConfig;
  aiData: AIBrandingData | null;
}

export const YoutubeMockup: React.FC<YoutubeMockupProps> = ({ logoConfig, bannerConfig, aiData }) => {
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const [activeTab, setActiveTab] = useState<"home" | "videos" | "about">("home");
  const [subscribers, setSubscribers] = useState("12.4K");
  const [videosCount, setVideosCount] = useState("42");
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Fallback About Page if AI is not used yet
  const defaultAbout = `Halo Otaku! Selamat datang di ${bannerConfig.title || "RAK ANIME"}! 

Channel ini didedikasikan khusus untuk Anda pecinta kultur anime, pengoleksi figure, dan dekorator kamar bertema anime. Di sini kita akan membahas tuntas:
- Unboxing Honest Review berbagai jenis Figurine (Scale Figure, Nendoroid, Figma, Prize Figure, Pop Up Parade, dll).
- Vlog hunting figure murah di Indonesia maupun langsung dari Akihabara, Jepang!
- Tips & Trick menata lemari pajangan agar estetik, merawat figure dari debu, dan membedakan figure original vs bootleg (KW).
- DIY membuat diorama atau custom LED lighting di rak anime Anda.

Dukung terus channel ini dengan menekan tombol SUBSCRIBE dan aktifkan bel notifikasinya agar tidak ketinggalan video unboxing mingguan kami! 

Stay safe, stay Otaku! Salam Rak Anime!`;

  const aboutText = aiData?.channelAbout || defaultAbout;

  // Custom mock video list tailored for Rak Anime
  const defaultVideos = [
    {
      id: "v1",
      title: "UNBOXING FIGURE LUFFY GEAR 5 TERMAHAL DI INDONESIA! SULTAN ONLY! 🔥",
      views: "158K views",
      time: "2 days ago",
      duration: "15:42",
      figurine: "shonen_hero" as const,
      color: "#EF4444",
    },
    {
      id: "v2",
      title: "Review Nendoroid Wizard Terimut 2026 - Gak Nyesel Beli Ini! 🧙‍♂️✨",
      views: "45K views",
      time: "1 week ago",
      duration: "10:15",
      figurine: "nendo_wizard" as const,
      color: "#A855F7",
    },
    {
      id: "v3",
      title: "ROOM TOUR: Kamar Otaku Rak Anime Senilai 100 Juta Rupiah! Rapi & Bebas Debu!",
      views: "240K views",
      time: "3 weeks ago",
      duration: "21:05",
      figurine: "mecha_robot" as const,
      color: "#38BDF8",
    },
    {
      id: "v4",
      title: "HATI-HATI! 5 Ciri Figure KW/Bootleg yang Sering Menipu Kolektor Pemula 🧐",
      views: "98K views",
      time: "1 month ago",
      duration: "12:50",
      figurine: "ninja_shadow" as const,
      color: "#EF4444",
    },
    {
      id: "v5",
      title: "Unboxing Chibi Magical Girl - Figurines Terlangka Langsung Dari Jepang!",
      views: "12K views",
      time: "1 month ago",
      duration: "08:14",
      figurine: "chibi_girl" as const,
      color: "#F43F5E",
    },
    {
      id: "v6",
      title: "Tutorial DIY Bikin LED Lampu Kolong Lemari Rak Figure Estetik & Murah",
      views: "34K views",
      time: "2 months ago",
      duration: "18:22",
      figurine: "kawaii_cat" as const,
      color: "#FBBF24",
    },
  ];

  // If Gemini has custom video ideas, we overlay them nicely
  const videoFeed = aiData?.videoIdeas?.map((idea, index) => {
    const defaultV = defaultVideos[index % defaultVideos.length];
    return {
      id: `ai_${index}`,
      title: idea.title,
      views: `${Math.floor(10 + Math.random() * 90)}K views`,
      time: `${index + 1} week ago`,
      duration: defaultV.duration,
      figurine: defaultV.figurine,
      color: defaultV.color,
      concept: idea.concept,
    };
  }) || defaultVideos;

  return (
    <div className="flex flex-col space-y-6" id="youtube-mockup-section">
      {/* DEVICE TOGGLE TOPBAR */}
      <div className="flex items-center justify-between bg-slate-950 border border-slate-800 rounded-xl p-3">
        <div className="flex items-center gap-2">
          <span className="text-white text-xs font-bold font-mono">SIMULATOR PREVIEW:</span>
          <p className="text-[11px] text-slate-400">Lihat kecocokan visual di beranda YouTube sungguhan</p>
        </div>

        <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-lg">
          <button
            onClick={() => setDevice("desktop")}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold font-mono transition ${
              device === "desktop" ? "bg-sky-500 text-slate-950" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Laptop className="w-3.5 h-3.5" />
            Desktop
          </button>
          <button
            onClick={() => setDevice("mobile")}
            className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs font-semibold font-mono transition ${
              device === "mobile" ? "bg-sky-500 text-slate-950" : "text-slate-400 hover:text-slate-200"
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            Mobile (HP)
          </button>
        </div>
      </div>

      {/* YOUTUBE INNER WINDOW FRAME */}
      <div
        className={`w-full mx-auto bg-[#0f0f0f] text-[#f1f1f1] rounded-2xl border border-slate-800 overflow-hidden shadow-2xl transition-all duration-300 ${
          device === "mobile" ? "max-w-md border-8 border-slate-700 h-[740px] flex flex-col" : "w-full min-h-[600px]"
        }`}
      >
        {/* Mock YouTube Topbar Search Header */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-[#0f0f0f] border-b border-[#272727] select-none">
          <div className="flex items-center gap-3">
            <Menu className="w-4 h-4 text-white opacity-80 cursor-pointer hidden sm:block" />
            {/* Logo YT icon */}
            <div className="flex items-center gap-1">
              <div className="w-6 h-4 bg-red-600 rounded flex items-center justify-center text-[10px] font-black text-white px-0.5">▶</div>
              <span className="font-extrabold text-sm tracking-tighter text-white font-sans">Premium</span>
            </div>
          </div>

          <div className="flex-1 max-w-sm mx-4 hidden sm:flex items-center bg-[#222222] border border-[#303030] rounded-full px-3 py-1">
            <input
              type="text"
              readOnly
              value={`Cari ${bannerConfig.title || "Rak Anime"}...`}
              className="bg-transparent text-xs text-slate-300 w-full outline-none"
            />
            <Search className="w-3.5 h-3.5 text-slate-400" />
          </div>

          <div className="flex items-center gap-3">
            <Search className="w-4 h-4 text-white sm:hidden cursor-pointer" />
            <Bell className="w-4 h-4 text-white opacity-80 cursor-pointer" />
            {/* Round tiny avatar */}
            <div
              className="w-6 h-6 rounded-full border border-[#444]"
              style={{ backgroundColor: logoConfig.bgColor }}
            >
              {logoConfig.customImage ? (
                <img
                  src={logoConfig.customImage}
                  alt="avatar"
                  className="w-full h-full rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="p-0.5 w-full h-full">
                  <FigurineRenderer type={logoConfig.subtitle as any || "mecha_robot"} color={logoConfig.mascotColor} className="w-full h-full" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* YouTube Inner Body Container */}
        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col">
          {/* 1. MOCK BANNER DISPLAY */}
          <div className="w-full relative overflow-hidden bg-slate-900 select-none">
            {/* In YT Desktop, the banner is centered and crops vertically to roughly 16% height */}
            <div
              className={`w-full relative ${
                device === "mobile" ? "aspect-[1546/423] h-20 sm:h-24" : "aspect-[2560/423] h-32 sm:h-40 md:h-48"
              } overflow-hidden`}
              style={{ backgroundColor: bannerConfig.bgColor }}
            >
              {/* Actual Custom SVG Banner Content inside, scaled down and cropped */}
              <div className="absolute inset-0 w-full h-full scale-[1.0] origin-center">
                {/* Simulated background templates rendered in minified banner preview */}
                <div className="w-full h-full flex items-center justify-center opacity-95">
                  <div className="text-center p-3 relative z-10">
                    <span className="text-[9px] font-mono tracking-widest text-emerald-400 font-extrabold uppercase bg-slate-950/80 px-2 py-0.5 rounded border border-emerald-500/30">
                      {bannerConfig.tagline || "• UNBOXING • REVIEW •"}
                    </span>
                    <h1 className="text-xl sm:text-2xl md:text-3xl font-black tracking-widest text-white uppercase mt-1">
                      {bannerConfig.title || "RAK ANIME"}
                    </h1>
                    <p className="text-[8px] sm:text-[10px] font-mono tracking-widest text-slate-300 uppercase leading-none opacity-80 mt-1">
                      {bannerConfig.subtitle || "Koleksi & Unboxing Figure"}
                    </p>
                  </div>
                  {/* Decorative shelf figurines back shadow */}
                  <div className="absolute bottom-1 inset-x-0 h-10 flex items-end justify-center gap-12 opacity-40">
                    {bannerConfig.figurines.map((fig) => (
                      <div key={fig.id} className="w-6 h-6">
                        <FigurineRenderer type={fig.type} color={fig.color} className="w-full h-full" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Black borders simulation */}
              <div className="absolute bottom-0 inset-x-0 h-1.5 bg-black/40"></div>
            </div>
          </div>

          {/* 2. CHANNEL HEADS UP INFO */}
          <div className="px-4 py-4 md:py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#272727]">
            {/* Left: Avatar + Titles */}
            <div className="flex items-center gap-4">
              {/* Channel Big Round Avatar Logo */}
              <div
                className="w-16 h-16 md:w-24 md:h-24 rounded-full border-4 border-[#272727] shrink-0 overflow-hidden flex items-center justify-center p-1"
                style={{ backgroundColor: logoConfig.bgColor }}
              >
                {logoConfig.customImage ? (
                  <img
                    src={logoConfig.customImage}
                    alt="avatar"
                    className="w-full h-full rounded-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <FigurineRenderer type={logoConfig.subtitle as any || "mecha_robot"} color={logoConfig.mascotColor} className="w-full h-full" />
                )}
              </div>

              {/* Text Info */}
              <div className="space-y-1">
                <h2 className="text-lg md:text-2xl font-black text-white leading-tight uppercase tracking-wide">
                  {bannerConfig.title || "RAK ANIME"}
                </h2>
                <div className="flex flex-wrap items-center gap-x-2 text-[11px] md:text-xs text-[#aaaaaa] font-mono leading-none">
                  <span className="font-bold text-white">@{bannerConfig.title.toLowerCase().replace(/\s+/g, "")}</span>
                  <span>•</span>
                  <span>
                    <input
                      type="text"
                      value={subscribers}
                      onChange={(e) => setSubscribers(e.target.value)}
                      className="bg-transparent border-b border-dashed border-slate-700 w-12 focus:outline-none focus:border-sky-500 font-bold text-white text-center"
                      title="Edit subscriber count"
                    />{" "}
                    subscribers
                  </span>
                  <span>•</span>
                  <span>
                    <input
                      type="text"
                      value={videosCount}
                      onChange={(e) => setVideosCount(e.target.value)}
                      className="bg-transparent border-b border-dashed border-slate-700 w-8 focus:outline-none focus:border-sky-500 font-bold text-white text-center"
                      title="Edit total video count"
                    />{" "}
                    videos
                  </span>
                </div>
                {/* Description snippet */}
                <p className="text-xs text-[#aaaaaa] line-clamp-1 max-w-lg select-none leading-relaxed hidden sm:block">
                  {aboutText.substring(0, 120)}...
                </p>
              </div>
            </div>

            {/* Right: Subscribe buttons */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <button
                onClick={() => setIsSubscribed(!isSubscribed)}
                className={`flex-1 md:flex-none font-sans font-bold text-xs py-2 px-5 rounded-full tracking-wide transition ${
                  isSubscribed ? "bg-[#272727] text-[#f1f1f1] hover:bg-[#3f3f3f]" : "bg-[#f1f1f1] text-[#0f0f0f] hover:bg-[#d9d9d9]"
                }`}
              >
                {isSubscribed ? "Subscribed ✔" : "Subscribe"}
              </button>
              <button className="bg-[#272727] hover:bg-[#3f3f3f] text-white py-2 px-4 rounded-full text-xs font-semibold">
                Join
              </button>
            </div>
          </div>

          {/* 3. CHANNEL TABS NAVIGATION BAR */}
          <div className="flex px-2 border-b border-[#272727] bg-[#0f0f0f] sticky top-0 z-20 select-none">
            <button
              onClick={() => setActiveTab("home")}
              className={`px-4 py-3 text-xs font-bold font-mono uppercase border-b-2 transition ${
                activeTab === "home" ? "border-white text-white" : "border-transparent text-[#aaaaaa] hover:text-white"
              }`}
            >
              Beranda
            </button>
            <button
              onClick={() => setActiveTab("videos")}
              className={`px-4 py-3 text-xs font-bold font-mono uppercase border-b-2 transition ${
                activeTab === "videos" ? "border-white text-white" : "border-transparent text-[#aaaaaa] hover:text-white"
              }`}
            >
              Video
            </button>
            <button
              onClick={() => setActiveTab("about")}
              className={`px-4 py-3 text-xs font-bold font-mono uppercase border-b-2 transition ${
                activeTab === "about" ? "border-white text-white" : "border-transparent text-[#aaaaaa] hover:text-white"
              }`}
            >
              Tentang
            </button>
          </div>

          {/* 4. TAB CONTENTS */}
          <div className="p-4 flex-1">
            {/* TAB: HOME (Featuring main trailer and sample video list) */}
            {activeTab === "home" && (
              <div className="space-y-6">
                {/* Feature video showcase block */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 bg-[#1a1a1a] p-4 rounded-xl border border-[#2c2c2c]">
                  <div className="md:col-span-5 relative aspect-video bg-black rounded-lg overflow-hidden flex items-center justify-center p-2 group cursor-pointer">
                    {/* Mock Thumbnail drawing */}
                    <div className="absolute inset-0 bg-slate-900 flex flex-col justify-between p-3 border-2 border-dashed border-red-500/30">
                      <div className="bg-red-600 text-white font-mono text-[9px] px-1 rounded self-start font-black">AI FEATURED VIDEO</div>
                      <div className="w-12 h-12 self-center text-red-500 opacity-80 group-hover:scale-110 transition duration-300">
                        <FigurineRenderer type="shonen_hero" color="#EF4444" className="w-full h-full" />
                      </div>
                      <span className="bg-black/80 text-white font-mono text-[9px] px-1 rounded self-end">12:45</span>
                    </div>
                  </div>
                  <div className="md:col-span-7 flex flex-col justify-center space-y-2">
                    <span className="bg-red-500/10 text-red-400 font-mono text-[9px] tracking-widest font-extrabold uppercase px-2 py-0.5 rounded self-start border border-red-500/20">Video Unggulan</span>
                    <h3 className="text-white text-sm md:text-base font-black leading-snug">
                      {videoFeed[0].title}
                    </h3>
                    <p className="text-slate-400 text-[10px] sm:text-xs font-mono leading-none">
                      {videoFeed[0].views} • {videoFeed[0].time}
                    </p>
                    <p className="text-slate-300 text-[11px] sm:text-xs line-clamp-3 leading-relaxed">
                      {videoFeed[0].concept || "Video perdana perkenalan channel Rak Anime! Unboxing figure mewah dari Akihabara langsung bersama rahasia menata lemari pajangan agar tidak diganggu sepupu!"}
                    </p>
                  </div>
                </div>

                {/* Grid lists */}
                <div className="space-y-3">
                  <h4 className="text-white text-xs font-bold uppercase tracking-wider font-mono">Video Terbaru:</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {videoFeed.slice(1, 4).map((vid) => (
                      <div key={vid.id} className="group cursor-pointer space-y-2 bg-[#161616] border border-[#222222] p-2.5 rounded-xl transition hover:border-[#333333]">
                        {/* Mock video card thumbnail */}
                        <div className="relative aspect-video bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center p-3">
                          <div className="absolute inset-2 border border-[#333] bg-slate-950 flex flex-col items-center justify-center p-1 rounded-lg">
                            <FigurineRenderer type={vid.figurine} color={vid.color} className="w-8 h-8 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" />
                          </div>
                          <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] font-mono px-1 rounded">{vid.duration}</span>
                        </div>
                        {/* Text */}
                        <div className="space-y-1">
                          <h5 className="text-white text-xs font-bold leading-tight line-clamp-2 group-hover:text-sky-400 transition">
                            {vid.title}
                          </h5>
                          <p className="text-[#aaaaaa] text-[10px] font-mono leading-none">
                            {vid.views} • {vid.time}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB: VIDEOS (Full Mock Video Grid) */}
            {activeTab === "videos" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#272727] pb-2">
                  <span className="text-xs text-[#aaaaaa] font-mono uppercase font-bold">Semua Video ({videoFeed.length})</span>
                  <select className="bg-[#272727] text-white text-xs py-1 px-3 rounded-md font-mono focus:outline-none">
                    <option>Terbaru (Latest)</option>
                    <option>Terpopuler (Popular)</option>
                    <option>Terlama (Oldest)</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {videoFeed.map((vid) => (
                    <div key={vid.id} className="group cursor-pointer space-y-2 bg-[#161616] border border-[#222222] p-2.5 rounded-xl transition hover:border-[#333333]">
                      {/* Thumbnail card */}
                      <div className="relative aspect-video bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center p-3">
                        <div className="absolute inset-2 border border-[#333] bg-slate-950 flex flex-col items-center justify-center p-1 rounded-lg">
                          <FigurineRenderer type={vid.figurine} color={vid.color} className="w-8 h-8 filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]" />
                        </div>
                        <span className="absolute bottom-1 right-1 bg-black/80 text-white text-[9px] font-mono px-1 rounded">{vid.duration}</span>
                      </div>
                      {/* Description */}
                      <div className="space-y-1">
                        <h5 className="text-white text-xs font-bold leading-tight line-clamp-2 group-hover:text-sky-400 transition">
                          {vid.title}
                        </h5>
                        <p className="text-[#aaaaaa] text-[10px] font-mono leading-none">
                          {vid.views} • {vid.time}
                        </p>
                        {vid.concept && (
                          <p className="text-slate-400 text-[10px] line-clamp-1 italic leading-relaxed pt-1">
                            {vid.concept}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB: ABOUT (Formatted Channel About Copy) */}
            {activeTab === "about" && (
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Main Biography Copy */}
                <div className="md:col-span-8 space-y-4">
                  <h3 className="text-white text-sm font-bold uppercase tracking-wider font-mono border-b border-[#272727] pb-1.5">Deskripsi Channel:</h3>
                  <div className="text-slate-300 text-xs leading-relaxed space-y-3 whitespace-pre-line bg-[#161616] p-4 rounded-xl border border-[#222222]">
                    {aboutText}
                  </div>
                </div>

                {/* Sidebar Stats */}
                <div className="md:col-span-4 space-y-4">
                  <h3 className="text-white text-sm font-bold uppercase tracking-wider font-mono border-b border-[#272727] pb-1.5">Statistik Channel:</h3>
                  <div className="bg-[#161616] border border-[#222222] p-4 rounded-xl space-y-3 text-xs font-mono">
                    <div className="flex items-center justify-between border-b border-[#272727] pb-2">
                      <span className="text-slate-400">Bergabung sejak:</span>
                      <span className="text-white font-bold">8 Jul 2026</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#272727] pb-2">
                      <span className="text-slate-400">Total Penayangan:</span>
                      <span className="text-emerald-400 font-bold">1,452,192 kali</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-[#272727] pb-2">
                      <span className="text-slate-400">Tautan Medsos:</span>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-sky-400 font-bold hover:underline cursor-pointer flex items-center gap-0.5">Instagram <ExternalLink className="w-2.5 h-2.5" /></span>
                        <span className="text-sky-400 font-bold hover:underline cursor-pointer flex items-center gap-0.5">TikTok <ExternalLink className="w-2.5 h-2.5" /></span>
                      </div>
                    </div>
                  </div>

                  {/* AI Grounding Tags SEO suggestions list */}
                  {aiData?.channelKeywords && (
                    <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                      <span className="text-amber-400 text-[10px] font-mono font-black tracking-widest block uppercase">🏷️ TAGS SEO REKOMENDASI AI:</span>
                      <div className="flex flex-wrap gap-1">
                        {aiData.channelKeywords.map((tag) => (
                          <span key={tag} className="bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 text-[9px] px-1.5 py-0.5 rounded font-mono">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mock Mobile phone bottom buttons placeholder */}
        {device === "mobile" && (
          <div className="bg-[#0f0f0f] border-t border-[#272727] p-2 flex justify-around select-none text-[9px] text-[#aaaaaa] font-mono uppercase font-black">
            <span className="text-white">Home</span>
            <span>Shorts</span>
            <span className="text-base leading-none -translate-y-0.5">+</span>
            <span>Subscriptions</span>
            <span>You</span>
          </div>
        )}
      </div>
    </div>
  );
};
