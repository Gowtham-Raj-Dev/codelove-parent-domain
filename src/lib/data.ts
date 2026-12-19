import type { IconName } from "@/components/Icon";
import { newArticles, newBlogs } from "./articles-new";
import { deepGuides } from "./articles-deep";
import { videoGuides } from "./articles-deep-video";
import { imageCreatorGuides } from "./articles-deep-image-creator";
import { youtubeGuidesA } from "./articles-deep-youtube-a";
import { youtubeGuidesB } from "./articles-deep-youtube-b";
import { gameGuides } from "./articles-deep-games";
import { audioGuides } from "./articles-deep-audio";
import { websiteGuides } from "./articles-deep-websites";
import { launchBlogs } from "./blogs-launch";
import { deepBlogs } from "./blogs-deep";

/* ------------------------------------------------------------------ */
/*  Products                                                           */
/* ------------------------------------------------------------------ */
export type Product = {
  slug: string;
  name: string;
  icon: IconName;
  domain: string;
  url: string;
  tagline: string;
  description: string;
  features: string[];
  gradient: string; // tailwind gradient stops
  accent: string; // hex used for the illustration glow
  status: "Live" | "New" | "Beta" | "Soon";
  category: string;
  /** Product detail page, share card and structured data image. */
  image?: string;
  /** Card image on /products and the home page: the live site in a browser and a phone (1200x900). Falls back to `image`. */
  cardImage?: string;
  /** Label of the button that opens the product; defaults to "Open tool". */
  cta?: string;
  /** The product's own logo, the same icon its site uses (public/logos). */
  logo: string;
  /** Real screenshots of the live site for the product page: desktop screens with a caption, and the phone view. */
  screens: { src: string; caption: string }[];
  phone: string;
};

/** Real screenshots live in public/images/screens/<slug>-1..3.jpg and <slug>-phone.jpg. */
const shots = (slug: string, captions: [string, string, string]) => ({
  image: `/images/screens/${slug}-1.jpg`,
  screens: captions.map((caption, i) => ({ src: `/images/screens/${slug}-${i + 1}.jpg`, caption })),
  phone: `/images/screens/${slug}-phone.jpg`,
});

/** Every status except "Soon" is already live and can be opened. */
export const isProductLive = (product: Product) => product.status !== "Soon";

export const products: Product[] = [
  {
    slug: "videomaker",
    name: "Video Maker",
    icon: "sparkles",
    domain: "videomaker.codelove.in",
    url: "https://videomaker.codelove.in",
    tagline: "Free AI video maker",
    description:
      "Free AI video maker: type a script and get a talking cartoon video with AI voices, lip sync, subtitles and music — or a text-only video with big captions. Tamil, Hindi, Telugu & English. No watermark.",
    features: [
      "AI writes the script — you check it first",
      "66 cartoon characters, AI voices & lip sync",
      "Edit any line on the timeline; own video & music",
      "Free MP4 export up to 4K, no watermark",
    ],
    gradient: "from-orange-500 to-amber-500",
    accent: "#ff5b24",
    status: "New",
    category: "Creator",
    logo: "/logos/videomaker.svg",
    ...shots("videomaker", ["Turn a script into a talking cartoon video", "The editor: script on the left, live preview and a voice/scene/music timeline", "Write the dialogue, pick characters, export an MP4"]),
    cardImage: "/images/screens/videomaker-1.jpg",
    cta: "Make a Video",
  },
  {
    slug: "videocut",
    name: "Video Cut",
    tagline: "Free video shorts cutter & splitter in your browser",
    description:
      "Cut, trim, and split long videos into crisp 9:16 vertical Shorts, Reels, and highlights right inside your browser with zero uploads and no watermarks.",
    domain: "videocut.codelove.in",
    url: "https://videocut.codelove.in",
    icon: "scissors",
    features: [
      "15–60 s 9:16 Shorts or equal parts",
      "Blurred 9:16 background, crop or letterbox",
      "Tamil, Telugu, Hindi & English audio track picker",
      "One ZIP download — or send to UTubeFlow",
    ],
    gradient: "from-orange-500 to-rose-600",
    accent: "#f97316",
    status: "New",
    category: "Media",
    logo: "/logos/videocut.svg",
    ...shots("videocut", ["Split long videos into parts and 9:16 Shorts", "The VideoCut Studio editor with a clip loaded: trim, split, frame and add text", "See how VideoCut works in a two-minute guide"]),
    cardImage: "/images/screens/videocut-1.jpg",
    cta: "Open Video Cut",
  },
  {
    slug: "iloveconvert",
    name: "CodeLove Toolkit",
    icon: "sliders",
    domain: "toolkit.codelove.in",
    url: "https://toolkit.codelove.in",
    tagline: "54 free browser-local utilities & converters",
    description:
      "Convert, compress, resize, crop, erase backgrounds with precision brush refinement, and manage PDF or SVG files right inside your browser with zero uploads.",
    features: [
      "54 local image, PDF, vector & utility tools",
      "Split preview with manual brush & clear tools",
      "Batch ZIP export for multi-file image jobs",
      "Zero server uploads & no sign-up required",
    ],
    gradient: "from-rose-600 to-red-600",
    accent: "#e11d48",
    status: "New",
    category: "Utilities",
    logo: "/logos/iloveconvert.svg",
    ...shots("iloveconvert", [
      "54 local image, PDF, audio, developer & color utilities in one browser studio",
      "Filter across categories or press Ctrl+K to jump straight to any converter",
      "Drop files locally with instant auto-detection, batch export & zero uploads",
    ]),
    cardImage: "/images/screens/iloveconvert-1.jpg",
    cta: "Open CodeLove Toolkit",
  },
  {
    slug: "linkinbio",
    name: "Link in Bio",
    icon: "link",
    domain: "linkinbio.codelove.in",
    url: "https://linkinbio.codelove.in",
    tagline: "Micro-sites for creators",
    description:
      "Create beautiful personal profile pages for Instagram, YouTube, businesses and creators — one link for everything you do.",
    features: [
      "Unlimited links & social icons",
      "Premium themes & custom branding",
      "Built-in click analytics",
      "Mobile-first, lightning fast",
    ],
    gradient: "from-violet-500 to-fuchsia-600",
    accent: "#a855f7",
    status: "Live",
    category: "Creator",
    logo: "/logos/linkinbio.svg",
    ...shots("linkinbio", ["Build one free page for every link you share", "Icons for every network, ready for any kind of creator", "Pages for creators, freelancers, musicians and small shops"]),
    cardImage: "/images/screens/linkinbio-1.jpg",
  },
  {
    slug: "models",
    name: "3D Models",
    icon: "box",
    domain: "models.codelove.in",
    url: "https://models.codelove.in",
    tagline: "Free 3D model library",
    description:
      "Browse and download thousands of free 3D models in GLB format — characters, vehicles, buildings, props and animations — with a live in-browser viewer.",
    features: [
      "8,500+ free GLB models",
      "Characters, vehicles, buildings & props",
      "Live in-browser 3D viewer",
      "Model packs & animations",
    ],
    gradient: "from-indigo-500 to-violet-600",
    accent: "#6366f1",
    status: "Live",
    category: "3D",
    logo: "/logos/models.svg",
    ...shots("models", ["8,500+ free 3D models with a live preview on the home page", "Browse by category — here, free vehicle models", "The full catalogue: filter by category and download GLB files"]),
    cardImage: "/images/screens/models-1.jpg",
  },
  {
    slug: "voltarc",
    name: "VOLTARC",
    icon: "play",
    domain: "voltarc.codelove.in",
    url: "https://voltarc.codelove.in",
    tagline: "Instant-play browser cloud arcade",
    description:
      "Play over 10,000 dedicated HTML5 & 3D WebGL game pages (plus 36,000+ more arcade titles) organized across 180+ genres on voltarc.codelove.in — with portrait phone stages, theater mode, favorites, and zero downloads.",
    features: [
      "10,000+ dedicated game pages + 36,000+ instant HTML5 titles",
      "180+ genres with instant search & device filters",
      "Desktop widescreen & portrait phone stages",
      "Saved local favorites & recently played history",
    ],
    gradient: "from-red-600 to-rose-600",
    accent: "#ff1e42",
    status: "New",
    category: "Games",
    logo: "/logos/voltarc.svg?v=2",
    ...shots("voltarc", [
      "Over 3,080 instant-play HTML5 and 3D WebGL browser games with zero installs",
      "Trending spotlight stage, instant search & daily synced arcade deck",
      "Browse 190+ categories across desktop theater and portrait phone modes",
    ]),
    cardImage: "/images/screens/voltarc-1.jpg",
    cta: "Open Arcade",
  },
  {
    slug: "apps",
    name: "CodeLove Apps",
    icon: "smartphone",
    domain: "apps.codelove.in",
    url: "https://apps.codelove.in",
    tagline: "Free Android games & utility APKs",
    description:
      "Download free offline 3D Android games and mobile utilities including Kingdom Clash, Turbo Karts, Video Cut, Video to GIF, and JavaPlay emulator APKs directly with zero accounts or paywalls.",
    features: [
      "13+ full-screen landscape 3D Android game APKs",
      "Video Cut, Video to GIF, LinkInBio & JavaPlay tools",
      "One CodeLove Hub app with all games & tools inside",
      "100% free APK downloads with zero sign-up",
    ],
    gradient: "from-blue-600 to-sky-500",
    accent: "#2158fe",
    status: "New",
    category: "Android Apps",
    logo: "/logos/apps.svg?v=2",
    ...shots("apps", [
      "Official CodeLove Android store for free offline 3D games and creator utilities",
      "Browse 19+ Android games and tools with one-tap clean APK downloads",
      "Dedicated Android app pages with install steps, screenshots & version info",
    ]),
    cardImage: "/images/screens/apps-1.jpg",
    cta: "Browse APKs",
  },
  {
    slug: "satisfying-video-maker",
    name: "Satisfying Video Maker",
    icon: "palette",
    domain: "satisfying-video-maker.codelove.in",
    url: "https://satisfying-video-maker.codelove.in",
    tagline: "Browser physics & ASMR video studio",
    description:
      "Play interactive 60 FPS geometric physics simulations, trigger harmonic MIDI & audio notes on collisions, customize parameters, and export clean 9:16 vertical videos in your browser.",
    features: [
      "100+ interactive physics simulation presets",
      "Real-time WebAudio & harmonic MIDI collision sound",
      "Export vertical 9:16 & widescreen videos locally",
      "Zero watermarks & instant parameter controls",
    ],
    gradient: "from-emerald-500 to-cyan-600",
    accent: "#10b981",
    status: "New",
    category: "Media",
    logo: "/logos/satisfying-video-maker.svg?v=2",
    ...shots("satisfying-video-maker", [
      "Interactive 60 FPS geometric physics playground and ASMR canvas studio",
      "Tune gravity, restitution, trails & harmonic MIDI collision notes live",
      "Explore 97+ playable physics presets & export clean 9:16 Reels clips",
    ]),
    cardImage: "/images/screens/satisfying-video-maker-1.jpg",
    cta: "Launch Studio",
  },
  {
    slug: "videotogif",
    name: "Video to GIF",
    icon: "image",
    domain: "videotogif.codelove.in",
    url: "https://videotogif.codelove.in",
    tagline: "High-quality GIF creator",
    description:
      "Convert video files into optimized GIFs directly in your browser without losing quality or waiting for uploads.",
    features: [
      "High-quality output",
      "Browser-based conversion",
      "No watermarks",
      "Fast and secure",
    ],
    gradient: "from-rose-500 to-pink-600",
    accent: "#f43f5e",
    status: "Live",
    category: "Media",
    logo: "/logos/videotogif.svg",
    ...shots("videotogif", ["Convert and edit GIFs and videos right in your browser", "The Video to GIF tool: drop a clip, trim it and set the size", "Every GIF and video tool in one place"]),
    cardImage: "/images/screens/videotogif-1.jpg",
  },
  {
    slug: "videotoimages",
    name: "Video to Images",
    icon: "film",
    domain: "videotoimages.codelove.in",
    url: "https://videotoimages.codelove.in",
    tagline: "Frames, audio & media tools",
    description:
      "Extract image frames from any video, save its audio as MP3, and compress, crop or resize videos and images — all directly in your browser.",
    features: [
      "Extract frames as JPG, PNG or WebP",
      "Video to MP3 audio",
      "Compress, crop & resize video",
      "Compress, crop & resize images",
    ],
    gradient: "from-fuchsia-500 to-rose-600",
    accent: "#d946ef",
    status: "Live",
    category: "Media",
    logo: "/logos/videotoimages.svg",
    ...shots("videotoimages", ["Process videos and images privately, in your browser", "Video to Frame: turn any clip into crisp JPG, PNG or WebP frames", "The full media toolkit: frames, MP3, compress, crop and resize"]),
    cardImage: "/images/screens/videotoimages-1.jpg",
  },
  {
    slug: "games",
    name: "3D Games",
    icon: "play",
    domain: "games.codelove.in",
    url: "https://games.codelove.in",
    tagline: "Free 3D browser games",
    description:
      "Play free 3D games right in your browser — kart racing, skating, tower defense, a dungeon crawler, mini golf, puzzles and more. No download, no sign-up.",
    features: [
      "14 free 3D games, no download",
      "Racing, action, puzzle & strategy",
      "Plays on PC and phone",
      "No sign-up needed",
    ],
    gradient: "from-amber-500 to-orange-600",
    accent: "#f59e0b",
    status: "New",
    category: "Games",
    logo: "/logos/games.svg",
    ...shots("games", ["Free 3D games that run in your browser — just press play", "Every game has its own page: Night Heist, a stealth game", "The full game list, from racing to tower defense"]),
    cardImage: "/images/screens/games-1.jpg",
    cta: "Play Games",
  },
  {
    slug: "utubeflow",
    name: "UTubeFlow",
    icon: "youtube",
    domain: "utubeflow.codelove.in",
    url: "https://utubeflow.codelove.in",
    tagline: "Free YouTube automation",
    description:
      "Free YouTube automation: bulk upload and schedule YouTube videos and Shorts, and let Autopilot keep posting on time even with your PC turned off.",
    features: [
      "Bulk upload YouTube videos & Shorts",
      "Schedule posts in advance",
      "Autopilot posting with your PC off",
      "VideoCut & Video Maker built in",
    ],
    gradient: "from-red-500 to-rose-600",
    accent: "#ef4444",
    status: "New",
    category: "Creator",
    logo: "/logos/utubeflow.svg",
    ...shots("utubeflow", ["Upload once, post every day — free YouTube automation", "Make your videos inside UTubeFlow with VideoCut and Video Maker", "Bulk uploads, Autopilot and smart daily time slots"]),
    cardImage: "/images/screens/utubeflow-1.jpg",
  },
  {
    slug: "javaplay",
    name: "JavaPlay",
    icon: "smartphone",
    domain: "javaplay.codelove.in",
    url: "https://javaplay.codelove.in",
    tagline: "Free Java phone games",
    description:
      "Play old Java (J2ME) phone games free in your browser or in a tiny Android app. Pick from 163 free open-license games or open your own .jar file. No sign-up.",
    features: [
      "Play J2ME .jar games in your browser",
      "163 free open-license Java games",
      "Android app (~245 KB) & Windows app",
      "Phone keypad, touch & keyboard controls",
    ],
    gradient: "from-emerald-500 to-teal-600",
    accent: "#10b981",
    status: "New",
    category: "Games",
    logo: "/logos/javaplay.svg",
    ...shots("javaplay", ["Old Java phone games, back on your PC and phone", "163 free open-license Java games, ready to play", "Pick a game and play it with the on-screen keypad"]),
    cardImage: "/images/screens/javaplay-1.jpg",
    cta: "Play Java Games",
  },
  {
    slug: "webly",
    name: "Webly",
    icon: "sparkles",
    domain: "webly.codelove.in",
    url: "https://webly.codelove.in",
    tagline: "Website Analytics & SEO Problem Fixer",
    description:
      "All your website metrics in one place. Connect Google Analytics, Search Console and AdSense, audit 30+ SEO and speed points, and get instant copy-paste code fixes.",
    features: [
      "GA4, Search Console & AdSense in one place",
      "30+ point deep technical SEO audit",
      "Instant copy-paste code fixes & AI prompts",
      "Keyword rank tracking & broken links monitor",
    ],
    gradient: "from-indigo-600 to-purple-600",
    accent: "#4f46e5",
    status: "Live",
    category: "Analytics & SEO",
    logo: "/logos/webly.svg",
    ...shots("webly", [
      "Google Analytics, Search Console & AdSense dashboard for every domain",
      "9 dedicated SEO utilities: 30+ point site audit, broken links & PageSpeed checks",
      "Real-time traffic insights, keyword rankings & copy-paste technical fixes",
    ]),
    cardImage: "/images/screens/webly-1.jpg",
    cta: "Open Webly",
  },
  {
    slug: "noiseremover",
    name: "Noise Remover",
    icon: "sliders",
    domain: "noiseremover.codelove.in",
    url: "https://noiseremover.codelove.in",
    tagline: "Free AI noise remover & audio tools",
    description:
      "Remove fan, AC, traffic, hiss and hum from voice recordings and videos with AI, right in your browser. Hear the before and after, then download clean sound — no upload, no sign-up, no watermark.",
    features: [
      "AI noise removal (DeepFilterNet3) for voice & video",
      "Voice enhancer: clarity, leveling & loudness in one pass",
      "Video noise remover keeps the picture untouched",
      "Audio cutter, splitter, joiner & converter",
    ],
    gradient: "from-zinc-700 to-neutral-900",
    accent: "#52525b",
    status: "New",
    category: "Audio",
    logo: "/logos/noiseremover.svg",
    ...shots("noiseremover", [
      "Drop a voice recording or video and remove the background noise",
      "Voice Enhancer: noise removal, clarity, leveling and loudness in one pass",
      "Cut, split and join audio in one editor, with nothing uploaded",
    ]),
    cardImage: "/images/screens/noiseremover-1.jpg",
    cta: "Remove Noise",
  },
  {
    slug: "audiototext",
    name: "Audio to Text",
    icon: "clock",
    domain: "audiototext.codelove.in",
    url: "https://audiototext.codelove.in",
    tagline: "Free audio & video to text with timestamps",
    description:
      "Turn voice notes, songs, meetings and videos into text with the time of every line — in English, Hindi, Spanish, Tamil and 16 more languages. Edit it, then download TXT, SRT subtitles or Word. Free and private, in your browser.",
    features: [
      "Time for every line, click to jump",
      "20 languages, each in its own script",
      "Video to text & extract MP3 from video",
      "TXT, SRT, VTT & Word downloads",
    ],
    gradient: "from-blue-600 to-indigo-600",
    accent: "#2563eb",
    status: "New",
    category: "Audio",
    logo: "/logos/audiototext.svg",
    ...shots("audiototext", [
      "Drop audio or video and pick the language, or let it detect it",
      "Every line with its time: click to listen, edit, then download SRT or Word",
      "Free engine on your device, or Gemini with your own free key",
    ]),
    cardImage: "/images/screens/audiototext-1.jpg",
    cta: "Convert to Text",
  },
  {
    slug: "audiotranslator",
    name: "Audio Translator",
    icon: "globe",
    domain: "audiotranslator.codelove.in",
    url: "https://audiotranslator.codelove.in",
    tagline: "Any audio & video to English text and voice",
    description:
      "Translate speech in Hindi, Spanish, Arabic, Tamil and 16 more languages into English line by line, side by side with the original. For videos, the sound is taken out and translated. Download English subtitles or English audio that stays in sync — free, in your browser.",
    features: [
      "Original and English side by side, with times",
      "English subtitles (SRT/VTT) for YouTube",
      "Free English audio made on your device",
      "Video sound to English audio, in sync",
    ],
    gradient: "from-green-600 to-emerald-600",
    accent: "#16a34a",
    status: "New",
    category: "Audio",
    logo: "/logos/audiotranslator.svg",
    ...shots("audiotranslator", [
      "Drop audio or video in any language and translate it into English",
      "Original and English side by side, plus free English audio in sync",
      "Gemini with your own free key, or a free engine on your device",
    ]),
    cardImage: "/images/screens/audiotranslator-1.jpg",
    cta: "Translate Audio",
  },  {
    slug: "minisites",
    name: "Minisites",
    icon: "layout",
    domain: "minisites.codelove.in",
    url: "https://minisites.codelove.in",
    tagline: "Free small website builder",
    description:
      "Publish a real multi-section mini website at minisites.codelove.in/yourname — products with prices, story, photo gallery, reviews, FAQs and WhatsApp order buttons, designed separately for phones and desktops.",
    features: [
      "Your own page at minisites.codelove.in/yourname",
      "Products, gallery, story, reviews & FAQ sections",
      "Separate mobile and desktop layouts",
      "WhatsApp order buttons, QR code & view stats",
    ],
    gradient: "from-indigo-500 to-violet-600",
    accent: "#4f46e5",
    status: "New",
    category: "Creator",
    logo: "/logos/minisites.png",
    ...shots("minisites", [
      "Create a real small website that stands on its own",
      "A WhatsApp store page: buyers check prices, photos and reviews before they message",
      "Guides for launching and running a small website",
    ]),
    cardImage: "/images/screens/minisites-1.jpg",
    cta: "Make Your Site",
  },
  {
    slug: "icons",
    name: "VectorIcons",
    icon: "sparkles",
    domain: "icons.codelove.in",
    url: "https://icons.codelove.in",
    tagline: "4,100+ free SVG icons, CSS loaders & UI blocks",
    description:
      "Copy crisp MIT/CC0 SVG icons, React JSX components, data URIs, pure CSS loaders, and animated UI blocks with instant stroke weight, corner radius, size, and color customization.",
    features: [
      "4,100+ crisp vector SVG icons across 24+ categories",
      "Instant SVG, React JSX, Data URI & PNG download",
      "Built-in Pure CSS Loaders & UI Component Blocks",
      "Live stroke, size, color & backdrop controls",
    ],
    gradient: "from-violet-600 to-indigo-600",
    accent: "#6d28d9",
    status: "New",
    category: "Design",
    logo: "/logos/icons.svg",
    ...shots("icons", [
      "4,100+ crisp vector SVG icons with live stroke, size and color controls",
      "Built-in Pure CSS Loaders and copy-paste UI component blocks",
      "One-click SVG, React JSX, Data URI, or downloadable sprite export",
    ]),
    cardImage: "/images/screens/icons-1.jpg",
    cta: "Browse Icons",
  },
  {
    slug: "hdri",
    name: "HDRI Studio",
    icon: "globe",
    domain: "hdri.codelove.in",
    url: "https://hdri.codelove.in",
    tagline: "640+ free CC0 3D skies & optical lighting lab",
    description:
      "Preview and download 640+ equirectangular HDRI environment maps for Blender, Three.js, Unreal, and Unity — with a real-time PBR reflection dome, camera EV/exposure lab, and sun azimuth controls.",
    features: [
      "640+ procedural CC0 3D sky & studio HDRI maps",
      "Real-time WebGL PBR chrome, glass & clay lighting dome",
      "Interactive sun elevation, azimuth & EV exposure controls",
      "Export EXR, HDR & tonemapped equirectangular previews",
    ],
    gradient: "from-sky-500 to-indigo-600",
    accent: "#0ea5e9",
    status: "New",
    category: "3D",
    logo: "/logos/hdri.svg",
    ...shots("hdri", [
      "640+ CC0 equirectangular HDRI environment maps with real-time WebGL reflections",
      "Interactive Optical Lighting Lab: test exposure, sun elevation and azimuth",
      "Export equirectangular HDR, EXR and reference spheres straight into Blender or Three.js",
    ]),
    cardImage: "/images/screens/hdri-1.jpg",
    cta: "Open HDRI Studio",
  },
  {
    slug: "pbr-textures",
    name: "PBR Textures",
    icon: "palette",
    domain: "pbr-textures.codelove.in",
    url: "https://pbr-textures.codelove.in",
    tagline: "1,080+ seamless CC0 materials & 3D model texturer",
    description:
      "Preview 1,080+ tileable CC0 PBR material packs across 12 3D meshes, convert any photo into Normal, Roughness, Height & AO maps in your browser, or upload a .GLB/.OBJ 3D model to texture and export it.",
    features: [
      "1,080+ seamless CC0 PBR textures across 12 categories",
      "Built-in Image-to-PBR generator (Normal, Roughness, AO, Height)",
      "Upload & texture .GLB / .OBJ 3D models right in the browser",
      "512px, 1K & 2K PNG/WebP map packs + live 3D inspection",
    ],
    gradient: "from-zinc-900 to-neutral-700",
    accent: "#111827",
    status: "New",
    category: "3D",
    logo: "/logos/pbr-textures.svg",
    ...shots("pbr-textures", [
      "1,080+ seamless CC0 PBR materials previewed on 12 interactive 3D meshes",
      "Convert any photo into tileable Albedo, Normal, Roughness, Height & AO maps",
      "Upload a .GLB or .OBJ 3D model, apply any PBR texture set, and export it in 3D",
    ]),
    cardImage: "/images/screens/pbr-textures-1.jpg",
    cta: "Explore PBR Studio",
  },
];

/* ------------------------------------------------------------------ */
/*  Product detail pages — explanation + "how it works"               */
/* ------------------------------------------------------------------ */
export type ProductStep = { icon: IconName; title: string; text: string };
export type ProductDetail = {
  /** A longer, richer explanation shown on the dedicated page. */
  overview: string;
  /** Short tags describing who/what it's for. */
  highlights: string[];
  /** Step-by-step "how it works" walkthrough. */
  steps: ProductStep[];
  /** Product-specific FAQs. */
  faqs: { q: string; a: string }[];
};

export const productDetails: Record<string, ProductDetail> = {
  videomaker: {
    overview:
      "Video Maker is CodeLove's free AI video maker. Type a dialogue and 66 ready-made cartoon characters act it out with AI voices from Google Gemini, lip sync worked out from the real sound, word-by-word subtitles, background music and sound effects. Prefer no characters? Text-only mode turns the same script into big captions on a plain screen. It works in Tamil, Tanglish, Telugu, Hindi, Hinglish and English, runs entirely in your browser with your own free Gemini key, and exports an MP4 for YouTube Shorts, Instagram Reels and YouTube — up to 4K, with no watermark.",
    highlights: ["Free AI video maker", "AI voices & lip sync", "Text-only mode", "No watermark"],
    steps: [
      { icon: "fileText", title: "Write the script", text: "Type one line per turn, like Meena: Hello! — or let the AI (Gemini, ChatGPT or any AI) write it in your language, then check every line before it is used." },
      { icon: "user", title: "Pick the look", text: "Choose cartoon characters and voices, or go text-only with big captions on a plain colour screen." },
      { icon: "sparkles", title: "Add AI voices", text: "Press play: Gemini speaks every line with your free key, mouths sync to the sound, music and effects play underneath." },
      { icon: "download", title: "Export the MP4", text: "Download for Shorts, Reels or YouTube up to 4K — or send it straight to UTubeFlow to schedule." },
    ],
    faqs: [
      { q: "Is Video Maker really free?", a: "Yes. The site is free with no sign-up and no watermark. The AI voices use Google Gemini through your own free API key, which allows several videos a day." },
      { q: "Can I make a video without cartoon characters?", a: "Yes. Text-only mode shows big word-by-word captions on a plain screen with the same AI voices, music and sound effects." },
      { q: "Which languages does it support?", a: "Tamil, Tanglish, Telugu, Hindi, Hinglish and English, with matching subtitle fonts for each. The AI script writer checks that every line is in the voice language you picked." },
      { q: "Can I change a line after the video is made?", a: "Yes. Click any line on the timeline to change the words, speaker, mood, subtitle or the pause before it, or move and delete lines. Only the changed lines are recorded again." },
      { q: "Can I use my own video or music?", a: "Yes. Use your own video as the background (with its sound and a start point) and your own music track. Both stay in your browser for next time." },
    ],
  },
  videocut: {
    overview:
      "Video Cut is CodeLove's free online video shorts cutter and clip splitter. Drop in any MP4, WebM, or MOV file to trim exact timestamps, split long videos into vertical 9:16 Shorts and Reels, or export clean clips — all processed privately inside your browser with no uploads and no watermarks.",
    highlights: ["Video Shorts cutter", "9:16 vertical crop", "Runs in-browser", "No watermarks"],
    steps: [
      { icon: "film", title: "Load your video", text: "Open any long video, podcast, or recording right from your device — nothing uploads to a server." },
      { icon: "scissors", title: "Pick cuts & Shorts clips", text: "Mark start and end timestamps or split out punchy segments ready for YouTube Shorts and Reels." },
      { icon: "sliders", title: "Frame 9:16 or 16:9", text: "Choose portrait 9:16 framing for Shorts or keep widescreen framing with clean local export settings." },
      { icon: "download", title: "Download clean clips", text: "Save your cut videos straight to your device with zero watermarks and no sign-up." },
    ],
    faqs: [
      { q: "Can I use Video Cut as a video shorts cutter?", a: "Yes. Video Cut is built to trim and split long videos into bite-sized clips formatted for YouTube Shorts, Instagram Reels, and vertical feeds." },
      { q: "Does Video Cut upload my videos or add a watermark?", a: "No. Processing runs locally in your browser so files stay private on your device and exports have no watermarks." },
      { q: "Is Video Cut free to use?", a: "Yes, Video Cut is 100% free with no account required." },
      { q: "Can I keep only the Tamil (or Hindi, Telugu, English) audio?", a: "Yes. If an MP4 or MKV file has several audio tracks, Video Cut lists them all, lets you hear each one live, and your exported parts keep only the track you pick." },
      { q: "Can I schedule the clips on YouTube?", a: "Yes. Send to UTubeFlow puts every clip, already titled Part 1, Part 2…, into your UTubeFlow upload list, where it can be scheduled one per day without downloading anything." },
    ],
  },
  iloveconvert: {
    overview:
      "CodeLove Toolkit puts 54 browser-local file, image, PDF, audio, and vector conversion tools inside one distraction-free split studio. Upload one image or a batch, inspect live side-by-side results with precision manual brush and clear controls where relevant, and download clean files without uploading anything to a server.",
    highlights: ["54 local utilities", "Split studio preview", "Batch ZIP downloads", "Zero file uploads"],
    steps: [
      { icon: "search", title: "Pick a converter tool", text: "Select any utility across image conversion, compression, background editing, PDF, SVG, or media extraction." },
      { icon: "image", title: "Drop your files", text: "Load single or multiple files directly in your browser tab — nothing leaves your device." },
      { icon: "sliders", title: "Refine interactively", text: "Adjust dimensions, format quality, or touch up edges cleanly with live preview updates." },
      { icon: "download", title: "Export ready files", text: "Download individual results or grab a single ZIP archive for multi-file batches." },
    ],
    faqs: [
      { q: "Are files uploaded to external servers on CodeLove Toolkit?", a: "No. All 54 conversion and editing workflows execute in memory inside your own browser using WebAssembly, HTML5 Canvas, and Web APIs." },
      { q: "Can I process multiple images at once?", a: "Yes. Most image utilities support multi-file uploads and package all processed outputs into a single ZIP download." },
      { q: "Are exports watermarked or paywalled?", a: "No. Every converter works without limits, sign-ups, or watermarks." },
    ],
  },
  linkinbio: {
    overview:
      "Link in Bio turns the single link social platforms give you into a beautiful, high-converting mini-site. Add every important destination — your shop, videos, latest post, booking form and socials — behind one shareable URL. Choose premium themes, add your own branding and watch real click analytics that Instagram and TikTok keep hidden from you.",
    highlights: ["Unlimited links", "Premium themes", "Click analytics", "Mobile-first"],
    steps: [
      { icon: "user", title: "Create your page", text: "Sign up and claim your personal handle — your page goes live at a clean, shareable link in seconds." },
      { icon: "link", title: "Add your links", text: "Add unlimited links, social icons and buttons, then drag to reorder them exactly how you want." },
      { icon: "palette", title: "Make it yours", text: "Pick a premium theme, add your logo, colours and profile image so it matches your brand perfectly." },
      { icon: "search", title: "Share & track", text: "Drop the link in your bio and watch built-in analytics show which links your audience actually taps." },
    ],
    faqs: [
      { q: "Do I need an account?", a: "Yes — an account lets your page save across devices and keeps your links and analytics in sync." },
      { q: "Can I use my own branding?", a: "Absolutely. Premium themes support custom colours, logos and profile imagery for a fully branded page." },
      { q: "Does it show analytics?", a: "Yes. You get built-in click analytics so you can see which links perform best with your audience." },
    ],
  },
  models: {
    overview:
      "3D Models is a free library of thousands of ready-to-use 3D assets in GLB format. Browse characters, vehicles, buildings, props and animations by category, collection or pack, inspect any model from every angle in the live in-browser viewer, and download it for your game, web or AR project. Every model page shows its licence, so you always know how you can use it.",
    highlights: ["8,500+ models", "GLB format", "Live 3D viewer", "Licence on every model"],
    steps: [
      { icon: "search", title: "Browse the library", text: "Explore by category, collection or pack, or search for the exact asset you need." },
      { icon: "box", title: "Preview in 3D", text: "Open any model in the live viewer and rotate, zoom and inspect it right in your browser." },
      { icon: "fileText", title: "Check the licence", text: "Each model page lists its licence and credits, so you know how the model can be used." },
      { icon: "download", title: "Download the GLB", text: "Download the file and drop it into your game engine, 3D tool or web project." },
    ],
    faqs: [
      { q: "What format are the models in?", a: "Models are provided as GLB (binary glTF), a widely supported format that works with tools such as Blender, Godot and three.js." },
      { q: "Are the models free?", a: "Yes — browsing and downloading is free. Each model has its own licence shown on its page, so check it before using a model in your project." },
      { q: "Do I need an account?", a: "No. You can browse, preview and download models without signing up." },
    ],
  },
  voltarc: {
    overview:
      "VOLTARC (voltarc.codelove.in) is CodeLove's free online browser arcade featuring 10,000+ dedicated game pages and 36,000+ instant HTML5 and 3D WebGL games across 180+ genres. Play widescreen action, racing, and puzzle games on desktop or switch seamlessly to portrait mobile stages with keyboard, mouse, and touch controls.",
    highlights: ["10,000+ pages", "36,000+ library", "180+ genres", "No login"],
    steps: [
      { icon: "search", title: "Browse or filter", text: "Explore 180+ genres, trending picks, or search instantly across 10,000+ dedicated pages and 36,000+ arcade titles." },
      { icon: "play", title: "Launch the stage", text: "Press Play Now to start the game directly in the browser with audio unlocked on your tap." },
      { icon: "smartphone", title: "Adapt screen mode", text: "Play full-bleed widescreen on PC or centered portrait theater view on touch devices." },
      { icon: "star", title: "Save favorites", text: "Bookmark favorite titles and jump back into recently played games stored locally in your browser." },
    ],
    faqs: [
      { q: "Do VOLTARC games work on mobile phones?", a: "Yes. You can filter the library specifically for Android and iOS touch-compatible or portrait-mode games." },
      { q: "Are downloads or plugins required?", a: "No. Every title runs natively inside modern browsers using HTML5 and WebGL." },
      { q: "Where are my favorites stored?", a: "Favorites and play history stay privately in your browser's local storage with no account needed." },
    ],
  },
  apps: {
    overview:
      "CodeLove Apps (apps.codelove.in) is the official Android APK distribution hub for CodeLove's offline 3D games and creator utilities. Install Kingdom Clash, Turbo Karts, Crypt Knight, Cannon Cove, Video Cut, Video to GIF, Link in Bio, and JavaPlay — or get the all-in-one CodeLove Hub APK — completely free with no account required.",
    highlights: ["Free Android APKs", "13+ 3D mobile games", "Mobile video tools", "Zero accounts needed"],
    steps: [
      { icon: "search", title: "Pick an app or game", text: "Browse Android 3D games, strategy titles, and creator utilities on apps.codelove.in." },
      { icon: "download", title: "Download the APK", text: "Tap Download APK on any app page to save the verified Android package directly." },
      { icon: "smartphone", title: "Allow & install once", text: "Open the APK from Downloads on Android and tap Install when prompted." },
      { icon: "play", title: "Play or edit offline", text: "Launch full-screen landscape 3D games or use Android video utilities right on your phone." },
    ],
    faqs: [
      { q: "Are all APKs on apps.codelove.in free?", a: "Yes. Every CodeLove Android game and tool APK is 100% free with no paywalls or subscriptions." },
      { q: "What is the CodeLove Hub app?", a: "CodeLove Hub bundles every CodeLove 3D game and browser tool into one lightweight Android shell (~3 MB) so you can launch everything without separate installs." },
      { q: "Do games support full-screen landscape touch controls?", a: "Yes. Every Android game opens directly in full-screen landscape with dedicated mobile touch controls." },
      { q: "How do updates work for installed APKs?", a: "Just download the newer APK from apps.codelove.in and tap Install — Android updates cleanly right over the existing app." },
    ],
  },
  "satisfying-video-maker": {
    overview:
      "Satisfying Video Maker is an interactive browser physics sandbox and video creator. Run 100+ deterministic kinetic, bouncing-ball, Pendulum, Domino, and orbital physics simulations at 60 FPS with synthesized WebAudio harmonic collision sounds, then record clean vertical 9:16 or widescreen clips for Reels, Shorts, and creative loops.",
    highlights: ["100+ physics presets", "Synthesized audio", "9:16 Reels export", "60 FPS canvas"],
    steps: [
      { icon: "palette", title: "Pick a simulation", text: "Explore bouncing geometric rings, kinetic art engines, or orbital particle systems." },
      { icon: "sliders", title: "Tune speed & audio", text: "Adjust gravity, restitution, color gradients, and harmonic musical scales live." },
      { icon: "play", title: "Preview 60 FPS motion", text: "Watch deterministic collisions trigger real-time visual trails and WebAudio notes." },
      { icon: "download", title: "Export clean video", text: "Capture 9:16 or 16:9 video loops straight in your browser without watermarks." },
    ],
    faqs: [
      { q: "Does Satisfying Video Maker include collision sound effects?", a: "Yes. Every bounce and surface trigger can play synthesized musical notes tuned cleanly in real time via the Web Audio API." },
      { q: "Can I export vertical videos for Shorts and Reels?", a: "Yes. You can render clean 9:16 vertical canvases ready to share with no watermarks." },
      { q: "Is any software installation required?", a: "No. Everything simulates and records right inside modern desktop and mobile browsers." },
    ],
  },
  videotogif: {
    overview:
      "Video to GIF is a dedicated utility that runs entirely inside your browser. Convert any video file into an optimized GIF animation without uploading a single byte to a server. Because processing happens locally on your device, it's private, watermark-free and lightning fast.",
    highlights: ["Runs in-browser", "No uploads", "No watermarks", "High quality"],
    steps: [
      { icon: "film", title: "Add your video", text: "Drop a video into the tool — it loads instantly and stays on your device, never touching a server." },
      { icon: "sliders", title: "Adjust settings", text: "Select the portion of the video you want and adjust the framerate and size." },
      { icon: "zap", title: "Convert locally", text: "Everything is processed right in your browser for full privacy." },
      { icon: "download", title: "Download GIF", text: "Download the finished GIF with no watermark and no waiting on uploads in the cloud." },
    ],
    faqs: [
      { q: "Are my videos uploaded anywhere?", a: "No. All processing happens locally in your browser, so your files never leave your device." },
      { q: "Is there a watermark?", a: "No. Exports are completely clean with no branding added." },
      { q: "Is it completely free?", a: "Yes, you can convert as many videos to GIFs as you want for free." },
    ],
  },
  videotoimages: {
    overview:
      "Video to Images is a set of video and image tools that run entirely inside your browser. Extract frames from a video as JPG, PNG or WebP images, save a video's audio as MP3, and compress, crop or resize both videos and images. Because processing happens locally on your device, your files are never uploaded.",
    highlights: ["Runs in-browser", "No uploads", "No watermarks", "Video & image tools"],
    steps: [
      { icon: "search", title: "Pick a tool", text: "Choose what you need: frame extraction, video to MP3, or compress, crop and resize for video and images." },
      { icon: "film", title: "Add your file", text: "Drop a video or image into the tool — it loads instantly and stays on your device, never touching a server." },
      { icon: "sliders", title: "Adjust settings", text: "Set the frame rate, output format, quality or dimensions to match what you need." },
      { icon: "download", title: "Download the result", text: "Save the frames, audio or converted file straight to your device with no watermark." },
    ],
    faqs: [
      { q: "Are my files uploaded anywhere?", a: "No. All processing happens locally in your browser, so your files never leave your device." },
      { q: "What formats can frames be saved in?", a: "Frames can be exported as JPG, PNG or WebP images from MP4, WebM or MOV video." },
      { q: "Is there a limit?", a: "No, you can process as many files as you need. Very large files depend on your device's available memory." },
    ],
  },
  games: {
    overview:
      "3D Games is a collection of free 3D games that run straight in your web browser. Race karts, skate, defend towers, explore dungeons or play mini golf — every game loads in seconds on a PC or a phone, with nothing to install and no account to create. The games are built from the CodeLove 3D model library.",
    highlights: ["Free to play", "No download", "PC & mobile", "No sign-up"],
    steps: [
      { icon: "search", title: "Pick a game", text: "Browse the collection and open any game that catches your eye." },
      { icon: "play", title: "Press play", text: "The game loads right in your browser tab — no installer, no app store." },
      { icon: "smartphone", title: "Play anywhere", text: "Use keyboard and mouse on a PC or touch controls on your phone." },
      { icon: "star", title: "Come back for more", text: "New games are added to the collection regularly." },
    ],
    faqs: [
      { q: "Are the games free?", a: "Yes. Every game is free to play with no sign-up." },
      { q: "Do I need to download anything?", a: "No. The games run in your browser on PC and phone." },
      { q: "Where can I play?", a: "Open games.codelove.in and pick any game from the list." },
    ],
  },
  utubeflow: {
    overview:
      "UTubeFlow is free YouTube automation for creators. Upload a whole batch of YouTube videos and Shorts at once, set when each one should go live, and let Autopilot publish them on schedule — even while your PC is switched off. No paid plans, no per-video limits.",
    highlights: ["Completely free", "Bulk upload", "Videos & Shorts", "Autopilot posting"],
    steps: [
      { icon: "youtube", title: "Connect your channel", text: "Sign in with Google and connect the YouTube channel you want to post to." },
      { icon: "layers", title: "Add your videos", text: "Drop in a batch of videos or Shorts and fill in titles, descriptions and tags." },
      { icon: "clock", title: "Set the schedule", text: "Choose when each video should go live, or spread the batch across the days ahead." },
      { icon: "zap", title: "Let Autopilot post", text: "Autopilot publishes every video on time, even with your PC turned off." },
    ],
    faqs: [
      { q: "Is UTubeFlow really free?", a: "Yes. Bulk uploading, scheduling and Autopilot posting are free to use." },
      { q: "Does my PC need to stay on?", a: "No. Once Autopilot is set up, your scheduled videos and Shorts are posted even when your PC is off." },
      { q: "Does it work with YouTube Shorts?", a: "Yes. You can bulk upload and schedule both regular YouTube videos and Shorts." },
      { q: "Can I make videos inside UTubeFlow?", a: "Yes. VideoCut (split long videos into Shorts) and Video Maker (script to cartoon video) open right inside UTubeFlow, and finished clips land in Ready to Post." },
    ],
  },
  javaplay: {
    overview:
      "JavaPlay brings back the Java (J2ME) games from old keypad phones. Open a .jar game right in your browser, or install the small Android app (about 245 KB) or the Windows app. The site has a free catalog of 163 open-license Java games ready to play, and you can also load .jar files you already have. An on-screen phone keypad, touch and your computer keyboard all work as controls, and you can record your gameplay as a video. It is free and needs no sign-up.",
    highlights: ["Completely free", "No sign-up", "Browser & Android", "163 free games"],
    steps: [
      { icon: "search", title: "Pick a game", text: "Browse the 163 free open-license Java games, or open a .jar file you already have." },
      { icon: "play", title: "Play in your browser", text: "The game starts right in the browser tab — nothing to install." },
      { icon: "smartphone", title: "Use phone keys", text: "Play with the on-screen phone keypad, touch, or your computer keyboard." },
      { icon: "download", title: "Get the Android app", text: "Install the tiny JavaPlay app (about 245 KB) to play Java games on your Android phone." },
    ],
    faqs: [
      { q: "Is JavaPlay free?", a: "Yes. The player, the Android app and the 163 games in the catalog are free, with no sign-up." },
      { q: "Can I play my own .jar games?", a: "Yes. Open any J2ME .jar file in the browser player or the Android app. Only play games you have the right to use." },
      { q: "Where do I get the Android app?", a: "Download it from javaplay.codelove.in/download/JavaPlay.apk. It is about 245 KB. A Windows app (.exe) is available on the same site." },
      { q: "Can I record my gameplay?", a: "Yes. JavaPlay can record your gameplay as a video you can save and share." },
    ],
  },
  webly: {
    overview:
      "Webly brings Google Analytics, Search Console, Core Web Vitals, and AdSense site-health audits into one focused workspace. Scan 30+ technical SEO, sitemap, meta tag, canonical, and asset-loading checks and copy ready-to-apply fixes for Next.js, HTML, and static sites.",
    highlights: ["30+ SEO audits", "GA4 & Search Console", "AdSense health check", "Copy-paste fixes"],
    steps: [
      { icon: "globe", title: "Add your property", text: "Enter your site URL or connect your read-only Search Console & Analytics properties." },
      { icon: "search", title: "Run full site scan", text: "Check canonical URLs, sitemaps, meta descriptions, headings, broken links, and AdSense tags." },
      { icon: "code", title: "Review exact issues", text: "Pinpoint missing structured data, slow pages, or indexing blockers sorted by impact." },
      { icon: "check", title: "Apply verified fixes", text: "Use the copy-paste code patches and re-audit immediately to confirm resolution." },
    ],
    faqs: [
      { q: "What does Webly audit automatically?", a: "Webly checks robots.txt, sitemap coverage, canonical tags, title and description length, Open Graph cards, broken assets, and analytics/AdSense script placement." },
      { q: "Does Webly modify my live website automatically?", a: "No. Webly reads public pages and connected read-only Google metrics, then provides clear diagnostic fixes for you to apply." },
      { q: "Can Webly help prepare sites for AdSense review?", a: "Yes. Its site health scanner checks required policy links (About, Contact, Privacy, Terms), thin HTML text counts, ads.txt presence, and script installation." },
    ],
  },
  noiseremover: {
    overview:
      "Noise Remover cleans up voice recordings and videos in your browser. An AI model (DeepFilterNet3, or the lighter RNNoise in Fast mode) removes steady background noise like fans, AC, traffic and hiss, and a 50/60 Hz hum filter finds electrical buzz automatically. The Voice Enhancer adds clarity, levels the volume and sets a standard loudness for YouTube or podcasts. The Video Noise Remover cleans only the sound and puts it back without re-encoding the picture. Cutter, splitter, joiner and converter tools are included too. Files up to 2 GB are processed on your own device, so nothing is uploaded.",
    highlights: ["AI noise removal", "Voice enhancer", "Video sound cleanup", "Nothing uploaded"],
    steps: [
      { icon: "cloud", title: "Drop a file", text: "Add a voice recording or a video: MP3, WAV, M4A, AAC, OGG, OPUS, FLAC, MP4, MOV, MKV or WebM, up to 2 GB." },
      { icon: "sliders", title: "Clean it", text: "The AI removes background noise and the hum filter takes out 50/60 Hz buzz. The Voice Enhancer also adds clarity and loudness levelling." },
      { icon: "play", title: "Compare", text: "Switch between Original and Cleaned to hear exactly what changed before you save." },
      { icon: "download", title: "Download", text: "Save clean audio, or the same video with clean sound. No watermark, no sign-up." },
    ],
    faqs: [
      { q: "Is my recording uploaded anywhere?", a: "No. The AI model and FFmpeg run inside your browser tab, so your audio and video never leave your device." },
      { q: "What noise can it remove?", a: "Steady noise like fans, AC, traffic, hiss and electrical hum is removed well. Room echo, keyboard clicks, wind and distant voices are reduced." },
      { q: "Does the video noise remover lower my video quality?", a: "No. Only the sound is cleaned; the video stream is copied back unchanged, without re-encoding." },
    ],
  },
  minisites: {
    overview:
      "Minisites lets anyone publish a small but complete website at minisites.codelove.in/yourname. Build it from ready sections: your story, products with photos and prices, a photo gallery, promo banners, stats, customer reviews, FAQs and WhatsApp contact or order buttons. Phones and desktops get their own layouts, a theme studio sets colours, backgrounds and buttons, and every page comes with a QR code and simple view and click stats. It is built for small shops, home businesses, freelancers, creators and portfolios that need more than a link-in-bio page.",
    highlights: ["Your own /yourname page", "Products & WhatsApp orders", "Mobile + desktop layouts", "Free to publish"],
    steps: [
      { icon: "user", title: "Claim your name", text: "Sign in and pick your address: minisites.codelove.in/yourname." },
      { icon: "layout", title: "Add sections", text: "Story, products, gallery, banners, stats, reviews, FAQs and contact — add only what you need." },
      { icon: "palette", title: "Pick a look", text: "Choose the phone and desktop layouts and set colours, backgrounds and buttons in the theme studio." },
      { icon: "rocket", title: "Publish & share", text: "Share the link or its QR code, and see how many people view the page and tap each button." },
    ],
    faqs: [
      { q: "How is Minisites different from Link in Bio?", a: "Link in Bio is a single page of links. Minisites is a small website with sections for products, gallery, story, reviews and FAQs, and separate layouts for phone and desktop." },
      { q: "Can customers order on WhatsApp?", a: "Yes. Product and contact sections can carry WhatsApp buttons, so buyers check prices and photos first and then message you directly." },
      { q: "Is it free?", a: "Yes. Creating and publishing a mini website is free." },
    ],
  },
  audiototext: {
    overview:
      "Audio to Text writes down what was said in any audio or video file, with the time of every line. Pick English, Hindi, Spanish, Tamil or 16 other languages, or let it detect the language. The free engine runs OpenAI's open Whisper model on your own device; the Gemini engine uses your own free Google key for the best accuracy on mixed speech, with speaker labels. Click any line to hear it again, fix words in place, convert Tamil to Tanglish in one click, and download TXT, SRT or VTT subtitles, Word or JSON. Video files work too: the sound is pulled out automatically, and you can download it as MP3.",
    highlights: ["Time for every line", "20 languages", "Video to text", "Nothing uploaded to us"],
    steps: [
      { icon: "cloud", title: "Upload or record", text: "Drop any audio or video file (MP3, WAV, M4A, OPUS, MP4, MOV, MKV, WebM) or record your voice right on the page." },
      { icon: "globe", title: "Pick the language", text: "English, Hindi, Spanish, Tamil and 16 more, or auto detect. Free engine or Gemini." },
      { icon: "clock", title: "Read with times", text: "Every line shows the second it was said. Click to listen, search, and edit any word." },
      { icon: "download", title: "Download", text: "TXT, SRT and VTT subtitles, Word or JSON — and the MP3 of a video." },
    ],
    faqs: [
      { q: "Is Audio to Text free?", a: "Yes. The free engine runs on your device, and the Gemini engine uses your own free Google key, so nobody pays." },
      { q: "Can it write Tamil speech as Tanglish?", a: "Yes. Pick Tanglish before converting, or press the Tanglish button on a finished Tamil transcript." },
      { q: "Are my files uploaded?", a: "Not to us. The free engine works fully on your device; with Gemini, the sound goes straight from your browser to Google with your own key." },
    ],
  },
  audiotranslator: {
    overview:
      "Audio Translator turns speech in 20 languages into English. Upload a voice note, speech, song or video and see every line in English next to the original words, with the time it was said. The Gemini engine uses your own free Google key for natural, meaning-first translation (into English or 17 other languages); a free on-device Whisper engine gives rough English without a key. For a video, only its sound is used. Then make English audio with Kokoro, an open voice model that runs in your browser: in sync mode every English line starts when the original did and is fitted into the same time, so the MP3 lines up with the video. English subtitles download too.",
    highlights: ["20 languages to English", "English subtitles", "Free English audio", "Video sound in sync"],
    steps: [
      { icon: "cloud", title: "Upload", text: "Drop audio or video in any of 20 languages, or record your voice." },
      { icon: "globe", title: "Translate", text: "Every line is translated into English with its time, side by side with the original." },
      { icon: "play", title: "Make English audio", text: "Pick one of nine natural English voices; each line is fitted to its original time, made on your device, free." },
      { icon: "download", title: "Download", text: "English SRT subtitles, text, Word, or the English audio as MP3." },
    ],
    faqs: [
      { q: "Is the translation free?", a: "Yes. Translation uses your own free Google Gemini key and the English voice is made on your device, so there is nothing to pay." },
      { q: "Can I get English subtitles for a video in another language?", a: "Yes. Translate the video, then download Subtitles (.srt) and upload them in YouTube Studio or your editor." },
      { q: "Does it copy the speaker's voice?", a: "No. You choose from nine natural English voices; there is no voice cloning." },
    ],
  },
  icons: {
    overview:
      "VectorIcons is a free, zero-signup vector workstation packed with 4,100+ crisp SVG icons, Pure CSS loaders, and production UI component blocks. Adjust stroke width, pixel size, corner roundness, and color on the fly, inspect icons against dark or light backdrops, and copy clean SVG, React JSX, Data URI, CSS mask, or download ready-to-use SVG files and sprite sheets.",
    highlights: ["4,100+ SVG icons", "CSS loaders & UI blocks", "React JSX & SVG copy", "100% free & MIT"],
    steps: [
      { icon: "search", title: "Search or browse", text: "Filter 4,100+ vector icons by name, tag, or 24+ domain categories like AI, Fintech, UI, and 3D." },
      { icon: "sliders", title: "Tune stroke & size", text: "Customize stroke width, pixel dimensions, color hex, and backdrop directly in the inspector." },
      { icon: "code", title: "Pick output format", text: "Copy clean SVG markup, React JSX component code, CSS Data URI, or switch tabs for Pure CSS loaders." },
      { icon: "download", title: "Export & build", text: "Download individual SVGs, PNG rasterizations, or full multi-icon ZIP bundles with zero sign-up." },
    ],
    faqs: [
      { q: "Are the icons free for commercial projects?", a: "Yes. All icons, CSS loaders, and UI blocks are free to use in personal and commercial sites with no attribution required." },
      { q: "Can I copy React JSX directly?", a: "Yes. Click any icon or loader to switch between SVG, React JSX, Tailwind/CSS, and Data URI with one-click copy." },
      { q: "What else is included besides icons?", a: "VectorIcons includes dedicated Pure CSS Loaders (spinners, skeletons, pulse rings) and ready-to-copy UI Component Blocks." },
    ],
  },
  hdri: {
    overview:
      "HDRI Studio gives 3D artists, game developers, and Three.js builders instant access to 640+ free CC0 procedural equirectangular environment skies and studio lighting rigs. Inspect reflections on live PBR chrome, frosted glass, and matte clay spheres in the WebGL dome, adjust sun elevation, azimuth, exposure (EV), and color temperature, then export high-dynamic-range files ready for Blender, Unreal Engine, Unity, or Three.js.",
    highlights: ["640+ CC0 3D skies", "WebGL reflection lab", "Sun & EV controls", "Blender & Three.js ready"],
    steps: [
      { icon: "globe", title: "Pick an environment", text: "Browse outdoor golden hours, neon cyberpunk cities, softbox photo studios, overcast skies, and sci-fi domes." },
      { icon: "sliders", title: "Test reflections live", text: "Orbit the live WebGL preview dome across mirror chrome, brushed metal, dielectric glass, and clay shaders." },
      { icon: "zap", title: "Tune EV & sun angle", text: "Rotate azimuth, shift sun altitude, or dial EV stops inside the Optical Lighting Lab before exporting." },
      { icon: "download", title: "Download HDR / EXR", text: "Export equirectangular HDR, EXR, or tonemapped panoramas for Blender World shaders or Three.js PMREMGenerator." },
    ],
    faqs: [
      { q: "Do these HDRIs work in Blender and Three.js?", a: "Yes. Every equirectangular 2:1 panorama loads directly into Blender World nodes, Three.js RGBELoader/EXRLoader, Unreal Engine, and Unity." },
      { q: "Are the skies CC0 licensed?", a: "Yes. All 640+ HDRI environments generated in HDRI Studio are CC0 public domain — free for games, architectural renders, and commercial apps." },
      { q: "Can I preview how a 3D material looks under each sky?", a: "Yes. Toggle between chrome, brushed aluminum, matte clay, and glass test spheres right inside the live 3D viewer." },
    ],
  },
  "pbr-textures": {
    overview:
      "PBR Textures combines a library of 1,080+ seamless CC0 3D materials with an interactive browser Model Texturer and an Image-to-PBR generator. Preview every wood, stone, metal, fabric, tile, or sci-fi material across 12 live 3D meshes, turn any regular photo into aligned Albedo, Normal, Roughness, Height, and Ambient Occlusion maps, or upload your own .GLB / .OBJ model (or import models from models.codelove.in) to texture and export it in 3D.",
    highlights: ["1,080+ CC0 textures", "Photo to PBR maps", "3D GLB/OBJ texturer", "1K & 2K map packs"],
    steps: [
      { icon: "palette", title: "Pick or generate maps", text: "Choose from 1,080+ seamless materials across 12 categories or upload any photo in Image-to-PBR mode." },
      { icon: "box", title: "Test across 12 meshes", text: "Orbit spheres, cubes, cylinders, vases, cloth, and preset .GLB assets with live UV tiling, normal depth, and roughness." },
      { icon: "layout", title: "Texture your 3D model", text: "Drop in any .GLB or .OBJ file (including downloads from models.codelove.in) to wrap it in crisp PBR channels." },
      { icon: "download", title: "Export maps or GLB", text: "Download individual 512px/1K/2K PNG or WebP PBR maps, ZIP texture packs, or your newly textured .GLB model." },
    ],
    faqs: [
      { q: "Can I upload my own 3D model and apply PBR textures?", a: "Yes. Open the Model Texturer tab or drop any .GLB or .OBJ file into the 3D viewport to apply any material or custom photo-generated PBR set and export it back as a .GLB." },
      { q: "Does Image-to-PBR upload my photos to a server?", a: "No. Albedo, Normal, Roughness, Height, and Ambient Occlusion maps are synthesized 100% locally in your browser." },
      { q: "Does it pair with models.codelove.in?", a: "Yes. You can grab free .GLB assets from models.codelove.in and immediately wrap them in custom seamless PBR textures inside pbr-textures.codelove.in." },
    ],
  },
};

/** Returns a product merged with its detail content, or null if unknown. */export function getProduct(slug: string) {
  const product = products.find((p) => p.slug === slug);
  if (!product) return null;
  return { ...product, detail: productDetails[slug] ?? null };
}

/* ------------------------------------------------------------------ */
/*  Stats                                                              */
/* ------------------------------------------------------------------ */
export type Stat = { value: number; suffix: string; label: string };


/* ------------------------------------------------------------------ */
/*  Why choose                                                         */
/* ------------------------------------------------------------------ */
export type Value = { icon: IconName; title: string; text: string };
export const values: Value[] = [
  { icon: "cloud", title: "Cloud based", text: "Access every tool from any browser, on any device, with nothing to install or update." },
  { icon: "zap", title: "Blazing fast", text: "Edge-delivered and heavily optimised for near-instant loads and smooth interactions." },
  { icon: "shield", title: "Secure by design", text: "Static sites served over HTTPS, and most tools need no account, so there is no password to leak." },
  { icon: "lock", title: "Privacy first", text: "Most tools process your files locally in the browser — your data rarely leaves your device." },
  { icon: "gift", title: "Genuinely free", text: "Core tools are free to use with no forced sign-ups, no trials and no hidden paywalls." },
  { icon: "smartphone", title: "Fully responsive", text: "Pixel-perfect experiences from small phones to ultrawide desktop displays." },
  { icon: "sparkles", title: "Always improving", text: "New tools, features and guides ship regularly, shaped by feedback from the people who use them." },
  { icon: "palette", title: "Modern UI", text: "A cohesive, accessible design system that feels premium across every single product." },
];

/* ------------------------------------------------------------------ */
/*  Learning center categories                                        */
/* ------------------------------------------------------------------ */
export type Category = {
  icon: IconName;
  title: string;
  slug: string;
  blurb: string;
  gradient: string;
};
export const categories: Category[] = [
  { icon: "film", title: "Video", slug: "video", blurb: "GIFs, frames, formats & compression.", gradient: "from-rose-500 to-pink-600" },
  { icon: "image", title: "Image", slug: "image", blurb: "Formats, compression, cropping & resizing.", gradient: "from-purple-500 to-violet-600" },
  { icon: "link", title: "Creator", slug: "creator", blurb: "Link-in-bio pages & growing your audience.", gradient: "from-violet-500 to-fuchsia-600" },
  { icon: "box", title: "3D Models", slug: "3d-models", blurb: "GLB files, licences & using models in projects.", gradient: "from-indigo-500 to-violet-600" },
  { icon: "youtube", title: "YouTube & Shorts", slug: "youtube", blurb: "Cutting Shorts, AI cartoon videos & scheduling uploads.", gradient: "from-red-500 to-orange-600" },
  { icon: "play", title: "Games", slug: "games", blurb: "Free 3D browser games & classic Java phone games.", gradient: "from-amber-500 to-emerald-600" },
  { icon: "sliders", title: "Audio", slug: "audio", blurb: "Speech to text, translation, subtitles & noise removal.", gradient: "from-blue-600 to-emerald-600" },
  { icon: "layout", title: "Websites", slug: "websites", blurb: "Small business sites, SEO checks & traffic basics.", gradient: "from-teal-500 to-indigo-600" },
];

/* ------------------------------------------------------------------ */
/*  Featured articles                                                  */
/* ------------------------------------------------------------------ */
export type ArticleSection = { heading: string; paragraphs: string[]; image?: string };
export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  author: string;
  published: string;
  updated: string;
  gradient: string;
  icon: IconName;
  featured?: boolean;
  /** Short intro shown at the top of the article body. */
  intro: string;
  /** Bullet-point summary shown in a highlighted card. */
  takeaways: string[];
  /** The body of the article, rendered as headed sections. */
  content: ArticleSection[];
  image?: string;
};

export const articles: Article[] = [
  ...deepGuides,
  ...videoGuides,
  ...imageCreatorGuides,
  ...youtubeGuidesA,
  ...youtubeGuidesB,
  ...gameGuides,
  ...audioGuides,
  ...websiteGuides,
  ...newArticles,
];

/** Returns a single article by slug, or null if unknown. */
export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug) ?? null;
}

/** Returns a learning-center category by slug, or null if unknown. */
export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug) ?? null;
}

/** Returns the learning-center category an article belongs to, matched by its category title. */
export function getCategoryByTitle(title: string) {
  return categories.find((c) => c.title.toLowerCase() === title.toLowerCase()) ?? null;
}

/** Returns every article whose category matches the given name (case-insensitive). */
export function articlesByCategory(name: string) {
  const term = name.toLowerCase();
  return articles.filter((a) => a.category.toLowerCase() === term);
}

/** All distinct categories that actually have articles, for blog filtering. */
export const articleCategories = Array.from(new Set(articles.map((a) => a.category))).sort();

/** Learning-center categories annotated with their real, published article count. */
export type CategoryWithCount = Category & { count: number };
export const categoriesWithCounts: CategoryWithCount[] = categories.map((c) => ({
  ...c,
  count: articlesByCategory(c.title).length,
}));

/** Only the categories that currently have at least one published article. */
export const activeCategories = categoriesWithCounts.filter((c) => c.count > 0);

/* ------------------------------------------------------------------ */
/*  Documentation                                                      */
/* ------------------------------------------------------------------ */
export type Doc = { icon: IconName; title: string; text: string; steps: number; href: string };
export const docs: Doc[] = [
  { icon: "rocket", title: "Getting Started", text: "Understand the CodeLove ecosystem and find the right web studio or built-in tool in minutes.", steps: 4, href: "/products" },
  { icon: "sliders", title: "Built-In Browser Tools", text: "Compress WebP images, crop social ratios, estimate MP4 bitrates, and check SEO meta locally.", steps: 8, href: "/tools" },
  { icon: "box", title: "Using 3D Models", text: "Find, preview and download GLB models, and check each licence before you use them.", steps: 5, href: "/learn/3d-models" },
  { icon: "film", title: "Editing Video", text: "Crop, resize, compress and cut Shorts cleanly right inside your browser.", steps: 7, href: "/learn/video" },
  { icon: "image", title: "Making GIFs & Frames", text: "Turn clips into GIFs and extract image frames while keeping your files private.", steps: 5, href: "/learn/image" },
  { icon: "link", title: "Building a Bio Page", text: "Create, theme and publish your personal Link in Bio profile.", steps: 6, href: "/learn/creator" },
  { icon: "sliders", title: "Audio to Text & Subtitles", text: "Transcribe or translate speech, make SRT subtitles and clean up background noise.", steps: 4, href: "/learn/audio" },
  { icon: "layout", title: "Small Business Websites", text: "Plan a simple site, check it in Search Console and keep it fast.", steps: 3, href: "/learn/websites" },
];

/* ------------------------------------------------------------------ */
/*  Navigation                                                        */
/* ------------------------------------------------------------------ */
export const navLinks = [
  { label: "Products", href: "/products" },
  { label: "Learning Center", href: "/learn" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
  { label: "Community", href: "/community" },
];

/* ------------------------------------------------------------------ */
/*  Resources hub — cards for the /resources landing page             */
/* ------------------------------------------------------------------ */
export type ResourceCard = {
  icon: IconName;
  title: string;
  blurb: string;
  href: string;
  cta: string;
  gradient: string;
};

export const resourceHub: ResourceCard[] = [
  {
    icon: "rocket",
    title: "Learning Center",
    blurb: "Hundreds of tutorials, explainers and guides organised by topic — from your first line of code to advanced automation.",
    href: "/learn",
    cta: "Browse topics",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    icon: "fileText",
    title: "Blog & Articles",
    blurb: "In-depth reads, product deep-dives and how-tos published every week. Stay sharp with practical, no-fluff writing.",
    href: "/blog",
    cta: "Read the blog",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    icon: "film",
    title: "Video & GIF Guides",
    blurb: "Formats, compression, frame extraction and GIFs explained in plain language.",
    href: "/learn/video",
    cta: "Read the guides",
    gradient: "from-slate-600 to-slate-800",
  },
  {
    icon: "zap",
    title: "Free Tools",
    blurb: "Every CodeLove product on its own fast, free subdomain — video, audio and image tools, a link-in-bio builder and a 3D model library.",
    href: "/products",
    cta: "Explore tools",
    gradient: "from-amber-500 to-orange-600",
  },
  {
    icon: "box",
    title: "Free 3D Models",
    blurb: "Thousands of free GLB models you can preview in the browser and download for games, web and AR projects.",
    href: "/products/models",
    cta: "Browse models",
    gradient: "from-pink-500 to-rose-600",
  },
];

/* ------------------------------------------------------------------ */
/*  Legal & policy pages — rendered by /legal/[slug]                   */
/* ------------------------------------------------------------------ */
export type LegalSection = {
  heading: string;
  paragraphs: string[];
  /** Optional external links listed under the paragraphs. */
  links?: { label: string; href: string }[];
};
export type LegalPage = {
  slug: string;
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export const legalPages: LegalPage[] = [
  {
    slug: "privacy",
    title: "Privacy Policy",
    description: "How CodeLove handles the limited data involved in using our tools, including analytics, cookies and advertising.",
    updated: "December 2026",
    intro:
      "CodeLove is a set of free websites and tools made by Gowtham, an independent developer in India. This page explains in plain language what data is involved when you use codelove.in and the CodeLove sites (*.codelove.in), why, and what you can do about it.",
    sections: [
      {
        heading: "Files you open in our tools",
        paragraphs: [
          "Many CodeLove tools process your files directly in your browser, so those files are not sent to us. Each product page says how that tool works.",
          "Some tools offer optional AI features that use Google Gemini with your own Gemini API key (for example Audio to Text, Audio Translator and Video Maker). When you use those features, the audio, video or text you choose is sent from your browser straight to Google's API under your key and Google's terms. Your key is stored only in your browser's local storage, and we never receive it.",
          "Tools that publish something for you, such as a Link in Bio page or a Minisites website, store the content you publish so that it can be shown to visitors. You can edit or delete it from your account.",
        ],
      },
      {
        heading: "Visit statistics",
        paragraphs: [
          "We use Google Analytics to understand which pages and tools are used. It collects data such as pages viewed, approximate location, device and browser type.",
          "We also run a small first-party counter on our sites. It records visit counts per day: pages viewed, time spent, clicks on links and buttons, the referring site, device type, browser and time zone. On sites where you sign in, it also records which account signed in and when, so that we can see which tools are used regularly. This data is stored in Google Firebase, is visible only to the site owner, and is never sold or shared for advertising.",
        ],
      },
      {
        heading: "Community board and contact",
        paragraphs: [
          "Messages you post on the Community board are public, along with the name you enter. Do not post personal details there. You can edit or delete your own message from the browser you posted it from, or ask us to remove it.",
          "The contact form opens your own email app. We only receive what you choose to send, and we use it only to reply to you.",
        ],
      },
      {
        heading: "Cookies & local storage",
        paragraphs: [
          "We use local storage for small preferences such as your light/dark theme and tool settings. Analytics and advertising cookies are described below and on our Cookie Policy page.",
        ],
      },
      {
        heading: "Advertising",
        paragraphs: [
          "We use, or may use, Google AdSense to show ads on CodeLove sites. Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to our sites and other sites on the Internet.",
          "You can opt out of personalised advertising in Google Ads Settings, and opt out of other vendors' use of cookies for personalised advertising at aboutads.info.",
        ],
        links: [
          { label: "Google Ads Settings", href: "https://adssettings.google.com" },
          { label: "Opt out of personalised advertising (aboutads.info)", href: "https://www.aboutads.info" },
          { label: "How Google uses information from sites that use its services", href: "https://policies.google.com/technologies/partner-sites" },
        ],
      },
      {
        heading: "Your choices",
        paragraphs: [
          "You can clear cookies and local storage from your browser at any time, block cookies in your browser settings, or use a browser extension that blocks analytics. Visitors in the European Economic Area, the UK and Switzerland are asked for consent before personalised ads are shown, and can change that choice later.",
          "If you have a question about your data or want something removed, email gowtham@codelove.in and I will reply as soon as I can.",
        ],
      },
      {
        heading: "Children",
        paragraphs: [
          "CodeLove is not directed at children under 13, and we do not knowingly collect personal information from them. If you believe a child has posted personal details on the Community board, contact us and it will be removed.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "When a tool changes the way it handles data, this page is updated and the date at the top changes.",
        ],
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    description: "The terms for using CodeLove's free online tools and websites: fair and lawful use, your rights to the files you process, availability, changes and liability.",
    updated: "December 2026",
    intro:
      "These terms apply to codelove.in and every CodeLove site on a codelove.in subdomain. CodeLove is run by Gowtham, an independent developer in India. By using any of these sites you agree to the terms below. They are written to be short and fair: use the tools honestly and they stay free for everyone.",
    sections: [
      {
        heading: "Using our tools",
        paragraphs: [
          "CodeLove tools are provided for lawful personal and commercial use. You are responsible for the content you process and for having the rights to it. Do not use our tools to break the law, to infringe copyright or other people's rights, or to create content that harasses, deceives or harms others.",
          "Do not try to break, overload or misuse the sites: no automated scraping that slows them down, no attempts to get around limits or security, and no uploading of malware. We may apply fair-use limits to keep the tools available for everyone.",
        ],
      },
      {
        heading: "Your files and your content",
        paragraphs: [
          "You keep all rights to the files you open in our tools and to what you make with them. Many tools work entirely in your browser, so the file never reaches us. Each product page explains how its tool handles files.",
          "Some tools publish something for you, such as a Link in Bio page or a Minisites website. You keep ownership of what you publish there, and you give CodeLove permission to store it and show it to visitors for as long as it is published. You can edit or delete it from your account at any time.",
          "We may remove published pages or Community board messages that break the law or these terms, such as spam, scams, hate, sexual content involving minors, or content that infringes someone else's rights. To report something, email gowtham@codelove.in with the link.",
        ],
      },
      {
        heading: "Accounts",
        paragraphs: [
          "Some CodeLove sites let you sign in with Google or an email address. Keep your sign-in secure; you are responsible for what is done with your account. You can stop using an account at any time and ask for it and its data to be deleted.",
        ],
      },
      {
        heading: "Third-party services",
        paragraphs: [
          "A few features connect to other services when you ask them to, for example Google Gemini with your own API key, or YouTube when you upload a video through UTubeFlow. Your use of those services is also governed by their own terms and privacy policies, and their limits and availability are outside our control.",
        ],
      },
      {
        heading: "Advertising",
        paragraphs: [
          "CodeLove is free to use and is supported by advertising on some sites. Ads are provided by third parties such as Google AdSense. Clicking an ad takes you to the advertiser's site, which has its own terms. Please do not click ads that do not interest you just to support us: that breaks the ad networks' rules.",
        ],
      },
      {
        heading: "Availability & changes",
        paragraphs: [
          "CodeLove is a young and evolving project. Tools may change, move or be temporarily unavailable, and a tool may be retired. We may update these terms as the platform grows; the date at the top of this page changes when we do. Continued use means you accept the current version.",
        ],
      },
      {
        heading: "Liability",
        paragraphs: [
          "Our tools are provided “as is” without warranties of any kind. To the extent permitted by law, CodeLove is not liable for any loss of data, income or other damage arising from use of the tools or the sites. Always keep your own backups of important files.",
          "These terms are governed by the laws of India.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          "Questions about these terms can be sent to gowtham@codelove.in.",
        ],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Cookie Policy",
    description: "How and why CodeLove uses cookies and local storage: theme preferences, Google Analytics, advertising cookies, and how you can control or delete them.",
    updated: "December 2026",
    intro:
      "This page explains the browser storage and cookies CodeLove sites use, what each kind is for, and how you can control it. Cookies are small text files a site saves in your browser; local storage is a similar store that stays on your device and is not sent with every request.",
    sections: [
      {
        heading: "Essential storage",
        paragraphs: [
          "We use local storage for essentials like remembering your light or dark theme, your tool settings and work you have not saved yet. Sites with sign-in also keep your sign-in session in the browser. These are needed for the sites to work the way you expect and stay on your device.",
          "If you add your own Gemini API key to an AI feature, the key is saved only in your browser's local storage so you do not have to paste it again. We never receive it.",
        ],
      },
      {
        heading: "Visit counter",
        paragraphs: [
          "Our own small visit counter keeps a random visitor ID in local storage so that it can tell a new visit from a returning one. It is used only to count visits, pages and clicks for the site owner, and is never used for advertising.",
        ],
      },
      {
        heading: "Analytics",
        paragraphs: [
          "Some CodeLove sites use Google Analytics, which sets cookies to measure how the site is used and which tools are useful. This data is aggregated and not used to personally identify you.",
        ],
      },
      {
        heading: "Advertising cookies",
        paragraphs: [
          "We use, or may use, Google AdSense to show ads. Google and other third-party vendors use cookies to serve ads based on your prior visits to this website or other websites. You can opt out of personalised advertising at any time using the links below.",
          "Visitors in the European Economic Area, the UK and Switzerland see a consent message before personalised ads are shown. You can accept, refuse, or choose per purpose, and change your choice later from the privacy and cookie settings link on the page.",
        ],
        links: [
          { label: "Google Ads Settings", href: "https://adssettings.google.com" },
          { label: "Opt out of personalised advertising (aboutads.info)", href: "https://www.aboutads.info" },
          { label: "How Google uses information from sites that use its services", href: "https://policies.google.com/technologies/partner-sites" },
        ],
      },
      {
        heading: "Managing cookies",
        paragraphs: [
          "You can delete or block cookies and local storage in your browser settings at any time, or browse in a private window so nothing is kept after you close it. Doing so may reset preferences such as your chosen theme, sign you out, and remove tool settings saved on your device.",
          "Blocking advertising cookies does not stop ads from appearing; it only makes them less personalised.",
        ],
      },
    ],
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    description: "Important notes about relying on CodeLove tools and content: tools provided as is, guides that are not professional advice, and links to third-party sites.",
    updated: "December 2026",
    intro:
      "CodeLove aims to be accurate and helpful, but our tools and articles are provided for general use and information only. Please read this before relying on them for anything important.",
    sections: [
      {
        heading: "Tools",
        paragraphs: [
          "Our utilities are provided in good faith and “as is.” Results can vary depending on your input file, your device and your browser. Please check important output yourself, especially for anything critical, and keep the original files.",
          "AI features, such as speech-to-text, translation, script writing and video generation, can make mistakes. They may mishear words, mistranslate, or produce text that sounds confident but is wrong. Always review AI output before you publish or share it.",
        ],
      },
      {
        heading: "Content",
        paragraphs: [
          "Articles and guides reflect our understanding at the time of writing and may become outdated as platforms like YouTube, Google or browsers change their rules and features. Each article shows when it was last updated.",
          "Nothing on CodeLove is professional, legal, medical or financial advice. For decisions in those areas, talk to a qualified professional.",
        ],
      },
      {
        heading: "Copyright and fair use",
        paragraphs: [
          "Tools that edit, convert or download media are meant for files you own or have permission to use. Having a tool that can process a file does not give you the right to reuse someone else's work. You are responsible for respecting copyright and the terms of the platforms you post to.",
        ],
      },
      {
        heading: "Our own products",
        paragraphs: [
          "CodeLove's guides sometimes mention CodeLove tools, because we build them for the same problems the guides explain. We do not receive payment from other companies for mentioning their products, and we say so clearly if that ever changes.",
        ],
      },
      {
        heading: "External links",
        paragraphs: [
          "We sometimes link to third-party sites and services. We are not responsible for their content, policies or availability, and a link is not an endorsement.",
        ],
      },
    ],
  },
  {
    slug: "editorial-policy",
    title: "Editorial Policy",
    description: "How we research, write, fact-check and update the guides, tutorials and blog posts on CodeLove, and how to report a mistake.",
    updated: "December 2026",
    intro:
      "We want everything you read on CodeLove to be clear, current and genuinely useful. Here is how guides and blog posts are planned, written, checked and kept up to date.",
    sections: [
      {
        heading: "What we write about",
        paragraphs: [
          "CodeLove's guides cover the everyday problems behind our tools: making and editing short videos, images and GIFs, audio and subtitles, 3D assets, browser games and simple websites. A topic is chosen because people actually run into it, often from questions on the Community board, search queries or our own work making videos and sites.",
          "Blog posts are different: they announce and explain changes to CodeLove itself, such as a new tool or a big update.",
        ],
      },
      {
        heading: "How we write",
        paragraphs: [
          "Guides are written by Gowtham, the developer who builds CodeLove, from hands-on use of these tools and techniques. We favour plain language, practical steps, real numbers and honest trade-offs over hype, and we say when a free option is not the best choice.",
          "AI writing tools are sometimes used to help draft or tidy the text. They never decide the facts: settings, sizes and limits of CodeLove tools are taken from the tools' own code, and general claims are checked against official documentation or tested before an article goes live.",
        ],
      },
      {
        heading: "Accuracy & updates",
        paragraphs: [
          "Technology moves quickly, so we revisit and update articles when platforms or tools change. Each article shows when it was published and when it was last updated, and an update changes that date only when the content really changed.",
        ],
      },
      {
        heading: "Independence",
        paragraphs: [
          "We do not accept payment for reviews or mentions. When a guide mentions a CodeLove tool, it is because we built it for that job; we still explain how to do the task in general, so the guide is useful even if you never use our tool.",
        ],
      },
      {
        heading: "Corrections",
        paragraphs: [
          "If you spot a mistake or something out of date, tell us — we will review and fix it. Getting it right matters more to us than being first.",
        ],
      },
    ],
  },
];

export const getLegalPage = (slug: string) => legalPages.find((p) => p.slug === slug);

export const footerColumns = [
  {
    title: "Products",
    links: [
      { label: "Link in Bio", href: "/products/linkinbio" },
      { label: "3D Models", href: "/products/models" },
      { label: "Video to GIF", href: "/products/videotogif" },
      { label: "Video to Images", href: "/products/videotoimages" },
      { label: "Video Cut", href: "/products/videocut" },
      { label: "Video Maker", href: "/products/videomaker" },
      { label: "3D Games", href: "/products/games" },
      { label: "UTubeFlow", href: "/products/utubeflow" },
      { label: "JavaPlay", href: "/products/javaplay" },
      { label: "Webly – Website Tools", href: "https://webly.codelove.in" },
      { label: "Minisites – Small Website", href: "/products/minisites" },
      { label: "Noise Remover", href: "/products/noiseremover" },
      { label: "Audio to Text", href: "/products/audiototext" },
      { label: "Audio Translator", href: "/products/audiotranslator" },
      { label: "VectorIcons", href: "/products/icons" },
      { label: "HDRI Studio", href: "/products/hdri" },
      { label: "PBR Textures", href: "/products/pbr-textures" },
      { label: "All Products", href: "/products" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Resource Hub", href: "/resources" },
      { label: "Learning Center", href: "/learn" },
      { label: "Blog & Articles", href: "/blog" },
    ],
  },
  {
    title: "Learn",
    links: [
      { label: "Video Guides", href: "/learn/video" },
      { label: "Image Guides", href: "/learn/image" },
      { label: "Creator Guides", href: "/learn/creator" },
      { label: "3D Model Guides", href: "/learn/3d-models" },
      { label: "YouTube & Shorts Guides", href: "/learn/youtube" },
      { label: "Game Guides", href: "/learn/games" },
      { label: "Audio Guides", href: "/learn/audio" },
      { label: "Website Guides", href: "/learn/websites" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Gowtham", href: "/about" },
      { label: "Community", href: "/community" },
      { label: "Contact", href: "/contact" },
      { label: "Editorial Policy", href: "/legal/editorial-policy" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/legal/privacy" },
      { label: "Terms of Service", href: "/legal/terms" },
      { label: "Cookie Policy", href: "/legal/cookies" },
      { label: "Disclaimer", href: "/legal/disclaimer" },
    ],
  },
];

export const blogs: Article[] = [
  ...launchBlogs,
  ...deepBlogs,
  ...newBlogs,
];

export const blogCategories = ["All", "Announcements", "Updates"];


/* ------------------------------------------------------------------ */
/*  Stats                                                              */
/* ------------------------------------------------------------------ */
// Reading time is worked out from the real word count (about 200 words a minute), never typed by hand.
function readingTimeOf(a: Article) {
  const text = [a.intro, ...a.takeaways, ...a.content.flatMap((s) => [s.heading, ...s.paragraphs])].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 200))} min read`;
}
for (const a of [...articles, ...blogs]) a.readingTime = readingTimeOf(a);

export const stats: Stat[] = [
  { get value() { return products.length; }, suffix: "+", label: "Products & tools" },
  { get value() { return articles.length; }, suffix: "+", label: "Guides & articles" },
  { value: 8, suffix: "", label: "Built-in browser tools" },
  { value: 100, suffix: "%", label: "Free to use" },
  { value: 0, suffix: "", label: "Paywalls or watermarks" },
];
