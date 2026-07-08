import React from "react";

// Types
import { FigurineType, StickerType } from "../types";

// Figurine Silhouette Path Renderers
export const FigurineRenderer: React.FC<{
  type: FigurineType;
  color?: string;
  className?: string;
}> = ({ type, color = "currentColor", className = "" }) => {
  switch (type) {
    case "mecha_robot":
      // A cool Gundam/Mecha style silhouette with shoulder binders, wings, and armor
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Back wings / Binders */}
          <path d="M10,25 L35,40 L30,65 L15,45 Z" fill={color} opacity="0.35" />
          <path d="M90,25 L65,40 L70,65 L85,45 Z" fill={color} opacity="0.35" />
          {/* Main Mecha Silhouette */}
          <path
            d="M50,15 L56,26 L53,30 L65,28 L59,38 L68,44 L58,49 L62,65 L55,85 L58,95 L50,90 L42,95 L45,85 L38,65 L42,49 L32,44 L41,38 L35,28 L47,30 L44,26 Z"
            fill={color}
          />
          {/* Glowing Eyes and Reactor (accentuated details) */}
          <path d="M46,31 L48,32 L47,33 Z" fill="#38BDF8" />
          <path d="M54,31 L52,32 L53,33 Z" fill="#38BDF8" />
          <circle cx="50" cy="42" r="2.5" fill="#38BDF8" />
          {/* Beam saber or weapon shadow */}
          <path d="M25,85 L30,50 L28,48 L22,83 Z" fill="#F43F5E" opacity="0.8" />
        </svg>
      );

    case "shonen_hero":
      // Dynamic anime swordsman with spiky hair, a flowing cape, and a giant katana pose
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Flowing Cape */}
          <path d="M35,35 C15,35 10,65 15,90 C32,95 40,85 45,75 Z" fill={color} opacity="0.4" />
          {/* Giant Katana */}
          <path d="M15,15 L45,38 L43,41 L13,18 Z" fill="#10B981" opacity="0.9" />
          {/* Swordsman Silhouette */}
          <path
            d="M45,20 C42,16 45,10 50,12 C52,9 56,12 55,16 C59,14 62,18 60,22 C59,25 56,26 53,27 L55,34 L68,36 L72,40 L65,44 L53,38 L48,46 L58,68 L64,88 L55,92 L47,72 L38,92 L29,88 L38,65 L44,38 L35,36 L38,32 Z"
            fill={color}
          />
          {/* Spiky hair highlight details */}
          <path d="M47,15 L50,17 L52,14 L53,18 L57,15 L55,19" stroke="#FBBF24" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );

    case "chibi_girl":
      // Cute magical girl figure with twintails, an oversized head, a frilly dress, and a star wand
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Twintails left & right */}
          <path d="M22,32 C12,32 8,55 18,65 C25,55 25,40 22,32 Z" fill={color} opacity="0.7" />
          <path d="M78,32 C88,32 92,55 82,65 C75,55 75,40 78,32 Z" fill={color} opacity="0.7" />
          {/* Wand with glowing star */}
          <path d="M80,42 L64,56 L62,54 L78,40 Z" fill="#A855F7" />
          <path d="M80,38 L82,34 L86,34 L83,31 L85,27 L81,29 L77,27 L79,31 L76,34 L80,34 Z" fill="#FBBF24" />
          {/* Body, dress & large Head */}
          <path
            d="M50,15 C35,15 32,28 32,38 C32,48 40,50 50,50 C60,50 68,48 68,38 C68,28 65,15 50,15 Z"
            fill={color}
          />
          {/* Frilly dress & legs */}
          <path d="M42,50 L32,75 L68,75 L58,50 Z" fill={color} />
          <path d="M42,75 C42,85 45,95 45,95 L48,95 L47,75 Z" fill={color} />
          <path d="M58,75 C58,85 55,95 55,95 L52,95 L53,75 Z" fill={color} />
          {/* Sparkles around head */}
          <circle cx="30" cy="22" r="1.5" fill="#FBBF24" />
          <circle cx="70" cy="22" r="1.5" fill="#FBBF24" />
        </svg>
      );

    case "nendo_wizard":
      // Cute chubby chibi wizard with a large pointed witch/wizard hat, cape, and a glowing crystal staff
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Pointy wizard hat */}
          <path d="M50,5 L72,32 L28,32 Z" fill={color} />
          <path d="M22,30 C35,28 65,28 78,30 C82,33 80,36 78,36 C65,34 35,34 22,36 C18,36 18,33 22,30 Z" fill={color} />
          {/* Large Head */}
          <path d="M50,34 C36,34 34,45 34,54 C34,62 42,64 50,64 C58,64 66,62 66,54 C66,45 64,34 50,34 Z" fill={color} />
          {/* Cape and fat wizard body */}
          <path d="M30,62 C30,75 35,90 50,92 C65,90 70,75 70,62 Z" fill={color} opacity="0.8" />
          {/* Staff with floating magical gem */}
          <path d="M28,95 L28,45 L32,45 L32,95 Z" fill="#D946EF" />
          <path d="M30,40 L34,36 L30,30 L26,36 Z" fill="#67E8F9" opacity="0.9" />
          {/* Hat Star details */}
          <path d="M50,15 L52,18 L55,18 L53,20 L54,23 L50,21 L46,23 L47,20 L45,18 L48,18 Z" fill="#FBBF24" />
        </svg>
      );

    case "ninja_shadow":
      // Dynamic jumping ninja holding a kunai, wrap ribbons blowing in the wind
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Flowing Ribbon */}
          <path d="M35,30 C20,25 10,15 15,5 C18,15 30,22 38,22 Z" fill={color} opacity="0.5" />
          <path d="M32,34 C15,36 5,45 8,55 C12,48 20,40 32,38 Z" fill={color} opacity="0.5" />
          {/* Ninja silhouette */}
          <path
            d="M50,18 C45,18 43,23 43,28 C43,33 47,35 50,35 C53,35 57,33 57,28 C57,23 55,18 50,18 Z
               M41,36 L25,48 L18,44 L15,48 L22,54 L36,44 L38,52 L28,68 L12,74 L14,78 L32,74 L42,62 L48,78 L65,94 L70,92 L55,75 L52,58 L62,54 L78,56 L85,50 L64,44 L55,36 Z"
            fill={color}
          />
          {/* Glowing visor eye slot */}
          <path d="M46,25 L54,25 L52,27 L48,27 Z" fill="#EF4444" />
        </svg>
      );

    case "kawaii_cat":
      // Cute anime catgirl sitting down, cute maid dress silhouette, hugging a pillow/toy
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cat Ears */}
          <path d="M32,25 L38,10 L44,22 Z" fill={color} />
          <path d="M68,25 L62,10 L56,22 Z" fill={color} />
          <path d="M34,22 L38,14 L41,20 Z" fill="#FDA4AF" />
          <path d="M66,22 L62,14 L59,20 Z" fill="#FDA4AF" />
          {/* Head & cute hair */}
          <path d="M50,18 C38,18 35,28 35,38 C35,46 41,48 50,48 C59,48 65,46 65,38 C65,28 62,18 50,18 Z" fill={color} />
          {/* Fluffy tail on the right side */}
          <path d="M62,65 C78,65 88,52 82,42 C78,48 72,55 62,58 Z" fill={color} opacity="0.6" />
          {/* Maid dress body sitting down */}
          <path d="M42,48 L28,82 C28,88 72,88 72,82 L58,48 Z" fill={color} />
          <path d="M36,60 L64,60 L62,75 L38,75 Z" fill="#FFF" opacity="0.4" /> {/* Apron shadow */}
          {/* Cute boots */}
          <circle cx="36" cy="84" r="5" fill={color} />
          <circle cx="64" cy="84" r="5" fill={color} />
        </svg>
      );

    default:
      return null;
  }
};

// Sticker SVG Badge Renderers
export const StickerRenderer: React.FC<{
  type: StickerType;
  className?: string;
}> = ({ type, className = "" }) => {
  switch (type) {
    case "japanese_limited":
      // "限定" (Limited) industrial/neon style warning badge
      return (
        <div className={`inline-flex items-center justify-center font-mono select-none px-3 py-1 bg-yellow-500 text-black border-2 border-black rounded shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${className}`}>
          <span className="font-bold tracking-widest text-sm mr-1">限定</span>
          <span className="text-[10px] bg-black text-yellow-500 px-1 py-0.5 rounded uppercase font-bold tracking-tight">LTD</span>
        </div>
      );

    case "japanese_figure":
      // Katakana "フィギュア" (Figure) vaporwave neon badge
      return (
        <div className={`inline-flex items-center justify-center font-sans select-none px-3 py-1 bg-fuchsia-600 text-white border-2 border-white rounded-full shadow-[0_0_10px_#d946ef] ${className}`}>
          <span className="font-extrabold tracking-wider text-xs uppercase mr-1.5 font-mono text-[9px] text-fuchsia-200">JP:</span>
          <span className="font-black text-sm tracking-widest">フィギュア</span>
        </div>
      );

    case "otaku_club":
      // Circular "OTAKU FIGURINE CLUB" seal
      return (
        <div className={`relative w-20 h-20 rounded-full border-4 border-dashed border-cyan-400 bg-slate-900 text-cyan-400 flex flex-col items-center justify-center text-center select-none shadow-[0_0_15px_rgba(34,211,238,0.3)] ${className}`}>
          <div className="text-[7px] uppercase font-bold tracking-wider opacity-80 leading-none">OTAKU</div>
          <div className="font-extrabold text-xs tracking-tight leading-none my-0.5 text-white">FIGURE</div>
          <div className="text-[8px] font-black tracking-widest text-rose-400 leading-none">CLUB</div>
          <div className="absolute -bottom-1 -right-1 bg-rose-500 text-white text-[6px] font-bold px-1 py-0.5 rounded rotate-12">100%</div>
        </div>
      );

    case "unboxing_star":
      // Burst star with "UNBOXING!" comic tag
      return (
        <div className={`relative px-4 py-2 select-none ${className}`}>
          {/* Golden Spike Star Backing using clipPath or custom SVG */}
          <div className="absolute inset-0 bg-rose-500 border-2 border-black rotate-3 shadow-[4px_4px_0px_0px_#000]" style={{ clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)" }}></div>
          <div className="absolute inset-0 bg-yellow-400 border-2 border-black -rotate-3 scale-95" style={{ clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)" }}></div>
          <span className="relative z-10 font-mono font-black text-black text-xs tracking-wider uppercase block text-center filter drop-shadow-[1px_1px_0px_white]">
            UNBOX!
          </span>
        </div>
      );

    case "review_badge":
      // "100% REVIEW" ribbon badge
      return (
        <div className={`inline-flex items-center bg-slate-950 text-emerald-400 border border-emerald-500 px-3 py-1 rounded font-mono text-[10px] tracking-widest shadow-[0_0_8px_rgba(16,185,129,0.3)] select-none ${className}`}>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-2"></span>
          <span className="font-bold">100% HONEST REVIEW</span>
        </div>
      );

    case "new_weekly":
      // Tech-tag with "NEW WEEKLY" text
      return (
        <div className={`inline-flex bg-gradient-to-r from-red-600 to-amber-600 text-white font-mono uppercase font-black text-[9px] px-2 py-0.5 rounded tracking-widest border border-red-400 select-none ${className}`}>
          NEW VIDEO WEEKLY
        </div>
      );

    default:
      return null;
  }
};
