/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type StudioTab = "branding_studio" | "youtube_mockup" | "ai_assistant";
export type PreviewDevice = "desktop" | "mobile" | "tv";

export type BannerTemplate = 
  | "rak_koleksi"   // Glowing LED display shelf with anime figures
  | "neon_gamer"    // Cyberpunk vaporwave gaming setup with display case
  | "manga_grid"    // Monochrome manga comic action grid with figure silhouettes
  | "minimalist_gold" // Elegant gold outline shelf and display with premium font
  | "retro_synth";  // 80s synthwave neon grid with miniature wireframes

export type LogoTemplate =
  | "cyber_neon"    // Glowing hexagonal shield with robot mecha or figurine pose
  | "otaku_pastel"  // Warm, rounded cute chibi figurine character on a tiny shelf
  | "shonen_fire"   // Dynamic fire radial pattern with action sword pose
  | "manga_halftone" // Classic halftone dot comic circle with ink sketch figure
  | "minimal_line";  // Super clean gold/black geometric circle with line-art shelf

export type FigurineType =
  | "mecha_robot"   // Gundam style miniature
  | "shonen_hero"   // Sword action pose figurine
  | "chibi_girl"    // Cute magical girl figure
  | "nendo_wizard"  // Chibi wizard holding a staff
  | "ninja_shadow"  // Dynamic ninja throwing a star
  | "kawaii_cat";   // Adorable catgirl figurine

export type StickerType =
  | "japanese_limited"  // "限定" badge
  | "japanese_figure"   // "フィギュア" text
  | "otaku_club"        // "Otaku Club" seal
  | "unboxing_star"     // "Unboxing!" comic star
  | "review_badge"      // "100% Review" ribbon
  | "new_weekly";       // "NEW VIDEO WEEKLY" banner

export interface FigurineSticker {
  id: string;
  type: FigurineType;
  x: number; // Percentage width (0 - 100)
  y: number; // Percentage height (0 - 100)
  scale: number; // Scaling factor
  flipped: boolean;
  color: string; // Figurine custom glow / highlight color
}

export interface DecoSticker {
  id: string;
  type: StickerType;
  x: number;
  y: number;
  scale: number;
  rotation: number; // Degrees
}

export interface BannerConfig {
  template: BannerTemplate;
  title: string;
  subtitle: string;
  tagline: string;
  textColor: string;
  accentColor: string;
  bgColor: string;
  ledColor: string;
  showGrid: boolean;
  showSafeAreas: boolean;
  figurines: FigurineSticker[];
  stickers: DecoSticker[];
}

export interface LogoConfig {
  template: LogoTemplate;
  title: string;
  subtitle: string;
  bgColor: string;
  accentColor: string;
  mascotColor: string;
  useBorderText: boolean;
  customImage: string | null; // Base64 or uploaded URL
  glowStrength: number; // 0 to 10
}

export interface VideoIdea {
  title: string;
  concept: string;
  thumbnailIdea: string;
}

export interface ImageGenerationPrompt {
  type: string;
  prompt: string;
  style: string;
}

export interface AIBrandingData {
  channelSlogan: string[];
  channelAbout: string;
  videoIdeas: VideoIdea[];
  imageGenerationPrompts: ImageGenerationPrompt[];
  channelKeywords: string[];
}

export interface ChannelMetadata {
  subscribersCount: string;
  videosCount: string;
  joinDate: string;
  avatarUrl: string;
  bannerUrl: string;
  isSubscribed: boolean;
}
