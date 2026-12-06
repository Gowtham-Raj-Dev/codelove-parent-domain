import type { Article } from "./data";

/*
 * Long-form rewrites of the Video guides (same slugs as before).
 * Tool settings quoted here come from the tools' own code:
 *  - GIF Studio, videotogif.codelove.in → video-to-gif/lib/toolProcessing.ts
 *  - Video to Images, videotoimages.codelove.in → video-to-images/src/components/*Workspace.tsx, VideoToImages.tsx
 */

export const videoGuides: Article[] = [
  {
    slug: "how-to-convert-video-to-gif",
    title: "How to Convert a Video to GIF (Sharp, Small and Looping)",
    excerpt:
      "Frame rate, width, colour palettes and loop settings explained with real numbers, so your GIFs look clean and stay small. Step-by-step with a free in-browser converter.",
    category: "Video",
    readingTime: "",
    author: "Gowtham",
    published: "May 22, 2026",
    updated: "Dec 6, 2026",
    gradient: "from-rose-500 to-orange-600",
    icon: "film",
    featured: true,
    image: "/images/video_to_gif_article.png",
    intro:
      "GIF is a format from 1987, and it shows: only 256 colours per frame, no sound and fairly weak compression. Yet it is still the most reliable way to send a short looping clip that plays automatically almost anywhere: chats, docs, READMEs, emails and forums. The difference between a GIF that looks crisp and one that looks like a blurry 20 MB mess comes down to four settings. This guide explains each one, then walks through converting a clip in GIF Studio, the free converter I built at videotogif.codelove.in.",
    takeaways: [
      "Keep it short. Every extra second multiplies the file size.",
      "12 to 15 fps looks smooth for most clips. Anything above 30 fps is wasted in a GIF.",
      "Width matters most: 480 px is a good default, 320 px for chat stickers, 720 px only when you need detail.",
      "An optimised palette (palettegen) gives far cleaner colours than the default 256-colour palette.",
      "If the target accepts video, an MP4 is usually several times smaller than the same GIF.",
    ],
    content: [
      {
        heading: "Why GIFs are tricky",
        paragraphs: [
          "A GIF stores each frame as an indexed image: every pixel points to one of at most 256 colours in a palette. Real video has millions of colours, so a converter has to choose which 256 to keep, and how to fake the rest with dithering (patterns of nearby colours). Get that wrong and you see banding in skies, blotchy skin and noisy shadows.",
          "Compression is the other problem. GIF uses LZW, a lossless method from the 1980s that is good at flat areas of one colour and bad at the noise and gradients in real footage. Unlike MP4, a GIF cannot just store \"what changed since the last frame\" well. So file size grows almost in proportion to width × height × number of frames.",
          "That last point is the key to everything below. Halve the width and you roughly quarter the pixels per frame. Halve the frame rate and you halve the number of frames. Halve the length and you halve it again.",
        ],
      },
      {
        heading: "Setting 1: Length and start time",
        paragraphs: [
          "Trim first, always. A reaction or a UI demo rarely needs more than 3 to 6 seconds. Find the exact moment in a video player, note the start time in seconds, and pick a duration. GIF Studio has a Start time and a Duration field (0 means the whole video). It seeks to the start before decoding, so only the part you chose is processed.",
          "For a loop that feels seamless, end on a frame that looks like the first one: a ball at the same height, a person back in the same pose. Small mismatches show up a lot when a clip repeats forever.",
        ],
      },
      {
        heading: "Setting 2: Frame rate",
        paragraphs: [
          "Video is usually 24, 30 or 60 frames per second. A GIF does not need that many. GIF Studio lets you choose 5 to 30 fps and starts at 15, which is smooth enough for most movement. For screen recordings and slow motion, 10 fps is often plenty. For fast sport or game clips, go up to 20 to 25.",
          "There is also a technical ceiling. GIF stores the delay between frames in hundredths of a second, and most browsers treat very short delays (0.01 s or less) as 0.1 s. So a \"60 fps\" GIF often plays slower than a 30 fps one. Staying at or below 30 fps avoids that trap completely.",
        ],
      },
      {
        heading: "Setting 3: Width",
        image: "/images/screens/videotogif-2.jpg",
        paragraphs: [
          "Width has the biggest effect on file size. GIF Studio defaults to 480 px wide, keeps the height in proportion, and scales with the Lanczos filter, which keeps edges sharper than a plain resize. Use 320 px for chat reactions, 480 px for most blog posts and documentation, and 640 to 720 px only when small text or detail has to stay readable.",
          "A quick way to see the effect: going from 720 px to 480 px wide cuts the pixels per frame by more than half (480² ÷ 720² ≈ 0.44). Combined with dropping from 24 fps to 15 fps, the file can end up at well under a third of its size before you change anything else.",
        ],
      },
      {
        heading: "Setting 4: Colour palette (quality)",
        paragraphs: [
          "GIF Studio offers three quality modes, and they are not just labels. They change how the 256 colours are picked.",
          "High (optimised palette) first analyses the clip and builds a custom palette from the colours that actually appear and change (palettegen with stats_mode=diff). It then maps every frame to that palette with a fine ordered dither (paletteuse with Bayer dithering). This is the mode for real footage: gradients and skin tones look much cleaner.",
          "Standard skips the analysis and uses a generic palette. It is faster and fine for flat graphics, cartoons and UI recordings that already have few colours.",
          "Small limits the palette to 64 colours. Files get noticeably smaller, and for simple animations, logos and screen captures the difference is often hard to see.",
        ],
      },
      {
        heading: "Step by step in GIF Studio",
        image: "/images/screens/videotogif-1.jpg",
        paragraphs: [
          "1. Open videotogif.codelove.in and choose Video to GIF. Drop in an MP4, MOV, WebM, MKV, AVI or MPEG file. The video is read by your own browser. Nothing is uploaded, which also means very large files take as long as your device needs.",
          "2. Set Start time and Duration so only the moment you want is used.",
          "3. Pick a frame rate (start at 15 fps) and a width (start at 480 px).",
          "4. Choose High quality for footage, Standard or Small for graphics.",
          "5. Choose Loop forever (most uses) or Play once (for a GIF that should stop on its last frame).",
          "6. Convert and download. The first conversion also downloads the FFmpeg engine (about 30 MB) once. After that it is cached and conversions start straight away.",
          "If the result is too big, change one thing at a time: width first, then frame rate, then length, then the Small palette. The GIF Compressor on the same site applies the first two for you in one click.",
        ],
      },
      {
        heading: "When not to use a GIF",
        paragraphs: [
          "If the place you are posting accepts video, a short muted MP4 set to loop is almost always the better choice. It keeps millions of colours and is usually several times smaller than the same clip as a GIF, because H.264 only stores the changes between frames. Many sites that say \"GIF\" actually convert your upload to MP4 behind the scenes for this reason.",
          "Use a GIF when you need guaranteed autoplay with no player controls: GitHub READMEs, email newsletters, some chat apps and older forums. For everything else, GIF Studio's GIF to Video tool turns an existing GIF into an MP4 with one click.",
        ],
      },
      {
        heading: "Quick reference",
        paragraphs: [
          "Chat reaction: 2 to 4 s, 320 px, 12 fps, High or Small. Documentation or UI demo: 4 to 8 s, 480 to 640 px, 10 fps, Standard (UI has few colours). Social or blog post from real footage: 3 to 6 s, 480 px, 15 fps, High. Detailed product shot: 3 to 5 s, 720 px, 15 fps, High, and check whether an MP4 would work instead.",
        ],
      },
    ],
  },
  {
    slug: "how-to-make-a-gif-smaller",
    title: "How to Make a GIF Smaller Without Ruining It",
    excerpt:
      "Why GIFs get huge, and the four levers that shrink them: width, frame rate, length and colours. Real before-and-after maths, plus when converting to MP4 is the smarter move.",
    category: "Video",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 10, 2026",
    updated: "Dec 6, 2026",
    gradient: "from-rose-500 to-pink-600",
    icon: "scissors",
    image: "/images/screens/videotogif-1.jpg",
    intro:
      "Most \"file too large\" errors with GIFs come from limits like Discord's upload cap, a CMS limit or an email size limit. The usual reaction is to run the file through a random compressor and hope. It is much faster to understand what actually makes a GIF heavy. Then you can cut exactly the right thing and keep it looking good.",
    takeaways: [
      "GIF size grows with width × height × frame count, so resizing has the biggest effect.",
      "Scaling to 75% width removes about 44% of the pixels in every frame.",
      "Dropping from 15 to 10 fps removes a third of the frames.",
      "Fewer colours (64 instead of 256) help most on flat graphics.",
      "Converting to MP4 is often several times smaller again, when the destination allows video.",
    ],
    content: [
      {
        heading: "What makes a GIF big",
        paragraphs: [
          "A GIF is a sequence of full images, each limited to 256 colours and compressed with LZW, a lossless method that likes large flat areas and hates noise. There is very little sharing between frames. So the file grows almost directly with three things: how many pixels each frame has, how many frames there are, and how \"busy\" each frame is (grain, gradients, camera shake).",
          "That gives you four levers, in order of effect: dimensions, frame rate, length and colours. Pull them one at a time and check the result after each.",
        ],
      },
      {
        heading: "Lever 1: Dimensions",
        paragraphs: [
          "Pixels per frame go up with the square of the width. Scaling a 600 px GIF to 450 px (75%) leaves 0.75 × 0.75 = 56% of the pixels, so you remove about 44% of the work in every frame. Scaling to 60% leaves just 36%.",
          "Ask where the GIF will be shown. A chat bubble is around 300 px wide, and a blog column rarely shows more than 700 px. Anything larger is downloaded and then shrunk by the browser anyway.",
          "Cropping helps too. If the action is in the middle, GIF Crop cuts away empty background before you resize. It offers 1:1, 9:16, 4:5 and 16:9 presets or a free box, and every frame is cropped the same way.",
        ],
      },
      {
        heading: "Lever 2: Frame rate",
        paragraphs: [
          "A GIF made straight from a 30 fps video carries 30 images every second. Most movement still reads fine at 10 to 15 fps. Going from 15 to 10 fps removes a third of the frames. Going from 30 to 12 removes 60%.",
          "Keep a higher rate only where smoothness is the point, like fast motion or a slow pan. Screen recordings and talking reactions look fine at 10 fps.",
        ],
      },
      {
        heading: "Lever 3: Length",
        paragraphs: [
          "Every second you cut is a saving of the same size. Trim dead time at the start and end, and look for a shorter loop inside the clip. Often the best two seconds of a five-second GIF loop better on their own.",
        ],
      },
      {
        heading: "Lever 4: Colours",
        paragraphs: [
          "A 256-colour palette with heavy dithering compresses worse than a 64-colour palette with clean flat areas. For logos, cartoons, slides and UI recordings, cutting colours barely shows and saves a lot. For real footage, fewer colours bring back banding, so use this lever last.",
          "In GIF Studio's Video to GIF tool, the Small quality mode limits the palette to 64 colours, and High builds an optimised palette for footage.",
        ],
      },
      {
        heading: "One click: the GIF Compressor",
        image: "/images/screens/videotogif-3.jpg",
        paragraphs: [
          "If you just need the file smaller now, the GIF Compressor at videotogif.codelove.in applies levers 1 and 2 together, and shows the new size before you download.",
          "Light keeps 15 fps and 90% of the width, so 81% of the pixels per frame. It is best when you need a small saving without visible change. Balanced uses 12 fps and 75% width. That is about 56% of the pixels and 80% of the frames, or very roughly 45% of the original work. It is the default for a reason. Strong uses 10 fps and 60% width, roughly a quarter of the original work, for hard limits.",
          "Real savings vary with content, because noisy footage compresses differently from flat graphics. But those ratios are a reliable guide to what each level does. Like every tool on the site, it runs in your browser and nothing is uploaded.",
        ],
      },
      {
        heading: "The bigger win: switch to MP4",
        paragraphs: [
          "If the destination accepts video, convert the GIF to MP4 instead of compressing it. H.264 stores only what changes between frames and keeps full colour, so the same clip is usually several times smaller and looks better. Set it to loop and mute and most viewers cannot tell it is not a GIF.",
          "GIF Studio's GIF to Video tool does this in one step. It also rounds the dimensions to even numbers, because H.264 requires them, and uses a pixel format that plays on every phone.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Say you have a 640 px wide, 6-second, 20 fps reaction GIF and need it well under its current size. Trim to the best 4 seconds (−33%). Scale to 480 px (−44% per frame). Drop to 12 fps (−40% of frames). Together that is 0.67 × 0.56 × 0.6 ≈ 0.23, so about a quarter of the original work, before you even touch the colours. That is usually enough to clear any chat or forum limit with the clip still looking clean.",
        ],
      },
    ],
  },
  {
    slug: "how-to-extract-frames-from-video",
    title: "How to Extract Frames from a Video (as JPG, PNG or WebP)",
    excerpt:
      "Pull still images out of any video for thumbnails, storyboards or reference: how frame rate decides how many images you get, which format to save in, and how much space it takes.",
    category: "Video",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 10, 2026",
    updated: "Dec 6, 2026",
    gradient: "from-fuchsia-500 to-rose-600",
    icon: "image",
    image: "/images/screens/videotoimages-1.jpg",
    intro:
      "A video is a stack of still images shown quickly. Pulling those images back out sounds simple, but a one-minute clip at 30 fps already holds 1,800 frames, and saving all of them as PNG can fill gigabytes. This guide explains how to get exactly the frames you need, in the right format, using the free Video to Frame tool at videotoimages.codelove.in, which runs entirely in your browser.",
    takeaways: [
      "Frames per second × seconds = number of images. 30 fps for 60 s is 1,800 frames.",
      "Extracting at a higher rate than the video's own frame rate just gives you duplicates.",
      "JPG is smallest, PNG keeps every pixel, WebP sits in between with good quality.",
      "Trim the clip to the moment you need first. It saves time and space.",
      "Browser-based extraction keeps private footage on your own device.",
    ],
    content: [
      {
        heading: "Why extract frames",
        paragraphs: [
          "The most common reason is a thumbnail. The frame a platform picks automatically is rarely the best one, and a real frame from the video is sharper than a screenshot of a player window (which captures your screen at its size, often with controls on top).",
          "Other good reasons: storyboards and shot lists, checking a movement step by step (sports technique, animation timing), getting reference images for drawing or 3D work, making a contact sheet for a client, and preparing images for training or testing computer-vision models.",
        ],
      },
      {
        heading: "How many frames will you get?",
        paragraphs: [
          "The maths is simple: extraction rate × duration. At 10 fps, a 60-second clip gives 600 images. At 30 fps, 1,800. At 60 fps, 3,600.",
          "The extraction rate is how often a frame is captured, not how many frames the video really has. If your video was recorded at 30 fps and you extract at 60 fps, every second image will be a duplicate of the one before. Check the video's frame rate (most phones record at 30, some at 60) and do not go above it.",
          "Video to Frame offers 10, 30 and 60 fps. Start with 10: it gives you a frame every tenth of a second, which is enough to find almost any moment. If the exact moment falls between two frames, trim the video to just that second and run it again at 30 or 60.",
        ],
      },
      {
        heading: "Choosing JPG, PNG or WebP",
        paragraphs: [
          "JPG is the sensible default for large batches. Files are small and every program opens them. The loss of quality is invisible at normal viewing sizes.",
          "PNG is lossless. Choose it when you will edit the frame further, or when it contains sharp text, UI or graphics where JPG artefacts would show. Expect files several times larger than JPG at the same resolution.",
          "WebP gives near-JPG sizes with better quality, and every modern browser and most editors open it. It is a good choice when the frames are going onto a website.",
        ],
      },
      {
        heading: "Plan for disk space",
        paragraphs: [
          "As a rough guide for a 1080p frame: a JPG is a few hundred kilobytes and a PNG a few megabytes. That means 1,800 frames from one minute at 30 fps can easily come to 500 MB as JPG and several gigabytes as PNG. Your browser also holds them in memory while it builds the download.",
          "So trim before you extract, use 10 fps unless you really need more, and pick JPG for big batches. Your device will thank you.",
        ],
      },
      {
        heading: "Step by step with Video to Frame",
        image: "/images/screens/videotoimages-2.jpg",
        paragraphs: [
          "1. Open videotoimages.codelove.in and choose Video to Frame.",
          "2. Drop in an MP4, WebM or MOV file (up to 2 GB). The video is decoded by your own browser. It is never uploaded, so private or unreleased footage stays on your device.",
          "3. Pick the extraction rate (10, 30 or 60 fps) and the format (JPG, PNG or WebP).",
          "4. Start the extraction. The frames appear in a grid as they are captured, so you can watch progress and spot the frames you want.",
          "5. Download everything as one ZIP (video_frames.zip, with all frames in a folder), then keep the ones you want.",
          "If the video is long and you only need one scene, cut that scene out first with any trimmer (Video Cut at videocut.codelove.in does it in the browser too). You will get the result faster and with far fewer files.",
        ],
      },
      {
        heading: "Tips for a great thumbnail frame",
        paragraphs: [
          "Look for frames where the subject is sharp. Motion blur is common in frames during movement, even when the video looked fine in playback. Pick a frame with eyes open and a clear expression. Leave space for a title if you will add text later. A frame at the start of a movement usually reads better than one in the middle of it.",
          "Once you have the frame, the Image Crop and Image Resize tools on the same site can cut it to 16:9 for YouTube, 1:1 for a profile picture or 9:16 for a story, again without uploading anything.",
        ],
      },
    ],
  },
  {
    slug: "how-video-compression-works",
    title: "How Video Compression Actually Works (and How to Shrink a Video Well)",
    excerpt:
      "Codecs, keyframes, bitrate and CRF explained without jargon, then the practical part: which settings make a video smaller without visible damage, for WhatsApp, email or the web.",
    category: "Video",
    readingTime: "",
    author: "Gowtham",
    published: "Jun 20, 2026",
    updated: "Dec 6, 2026",
    gradient: "from-rose-500 to-pink-600",
    icon: "film",
    featured: true,
    image: "/images/videocompression.png",
    intro:
      "Uncompressed 1080p video at 30 fps is about 1.5 gigabits every second, so a single minute would be over 10 GB. The fact that a phone can store hours of video at all is because of compression. Once you understand the handful of ideas behind it, the settings in any compressor stop being guesswork. This guide explains them, then shows how to use them with the free compressors on CodeLove's video tools.",
    takeaways: [
      "Codecs save space by sending only what changes between frames and dropping detail your eye will not miss.",
      "CRF is the easiest quality control. Lower is better and bigger. Around +6 roughly halves the size.",
      "Lowering resolution (1080p → 720p) is often the biggest single saving for phone viewing.",
      "H.264 MP4 plays everywhere. That is why the CodeLove compressors output it.",
      "Compressing an already-compressed video again always loses a little quality, so keep your original.",
    ],
    content: [
      {
        heading: "The core idea: send the changes, not the frames",
        paragraphs: [
          "Most of a video does not change from one frame to the next. In a talking-head shot, the wall behind the speaker is identical for minutes. A codec (H.264, H.265/HEVC, VP9, AV1) takes advantage of that. It stores a full picture now and then, called a keyframe or I-frame. For the frames in between, it stores only the movement and the differences. These are called P-frames (predicted from earlier frames) and B-frames (predicted from frames before and after).",
          "Within each picture, the codec also splits the image into small blocks and throws away fine detail the eye is least sensitive to. Colour is a good example: video stores colour at quarter resolution compared to brightness (called 4:2:0 subsampling), and almost nobody notices.",
          "This is why some videos compress better than others. Static screen recordings shrink enormously. Shaky, grainy footage of leaves in the wind barely shrinks at all, because every pixel changes every frame.",
        ],
      },
      {
        heading: "Bitrate vs CRF",
        paragraphs: [
          "Bitrate is how many bits each second of video gets, for example 5 Mbps. File size is simply bitrate × duration. A fixed bitrate is predictable, but it wastes bits on easy scenes and starves the difficult ones.",
          "CRF (Constant Rate Factor) turns that around. You ask for a constant level of quality, and the encoder spends as many bits as each scene needs. For H.264 the scale runs from 0 (lossless) to 51 (very poor). Around 18 to 20 looks almost identical to the source, 23 is the usual default, and 28 to 32 is noticeably softer but often fine on a phone. A useful rule of thumb: raising CRF by about 6 roughly halves the file size.",
          "For everyday compression, CRF is the better tool. You choose the look, and the size follows from the content.",
        ],
      },
      {
        heading: "Resolution: the setting people forget",
        paragraphs: [
          "A 1080p frame has 2.25 times the pixels of a 720p frame. If the video will mostly be watched on a phone, 720p often looks just as good, and the encoder can spend its bits on fewer pixels. Dropping resolution and keeping a moderate CRF usually beats keeping 1080p with a very high CRF.",
          "Both CodeLove video tool sites have a Video Resize tool with 1080p, 720p, 480p and 360p presets. The height is set to the preset and the width follows, so the picture is never stretched.",
        ],
      },
      {
        heading: "Using the CodeLove compressors",
        image: "/images/screens/videotoimages-3.jpg",
        paragraphs: [
          "GIF Studio (videotogif.codelove.in) has a Video Compressor with three presets mapped directly to CRF: High quality (CRF 23), Balanced (CRF 28, the default) and Small size (CRF 32). It encodes H.264 with AAC audio and moves the index to the start of the file (faststart), so the video starts playing on the web before it has fully downloaded.",
          "Video to Images (videotoimages.codelove.in) has a Video Compressor with a CRF slider from 20 to 35, starting at 28, for finer control. Slide it down if you see blockiness, and up if the file is still too big.",
          "Both run FFmpeg inside your browser tab. Nothing is uploaded, so large or private videos never leave your device. The trade-off is that very long or 4K videos take a while on slower machines, because your own device does the encoding.",
        ],
      },
      {
        heading: "Recipes for common jobs",
        paragraphs: [
          "Sending on WhatsApp or by email: resize to 720p, then compress with Balanced or Small size. For most phone clips that is a big reduction, and it still looks fine on a phone screen.",
          "Putting a video on a website: 1080p or 720p at CRF 23 to 28, H.264 MP4 with faststart. Add a poster image so the page does not show a black box while loading.",
          "Archiving: do not compress at all. Keep the original file. Compression is lossy, and every round of re-encoding loses a little more, so always compress a copy.",
          "Screen recordings: these compress extremely well. Even CRF 30 keeps text readable, because most of the screen does not move.",
        ],
      },
      {
        heading: "Why H.264 and not something newer?",
        paragraphs: [
          "H.265/HEVC and AV1 can make files noticeably smaller at the same quality, and they are the future. But H.264 MP4 is the format that plays on effectively every phone, browser, TV and editing program today, and it encodes much faster in a browser. When the goal is \"send this and know it will play\", H.264 is still the safe choice, which is why both compressors output it.",
        ],
      },
    ],
  },
  {
    slug: "best-video-formats-explained",
    title: "Best Video Formats Explained: MP4 vs WebM vs MOV vs MKV",
    excerpt:
      "Containers vs codecs, which formats play where, and the right format for YouTube, the web, editing and archiving, explained in plain language.",
    category: "Video",
    readingTime: "",
    author: "Gowtham",
    published: "Jun 18, 2026",
    updated: "Dec 6, 2026",
    gradient: "from-fuchsia-500 to-purple-600",
    icon: "film",
    image: "/images/videoformats.png",
    intro:
      "\"Will this file play?\" is the most common video question there is, and the answer is confusing because a video file is really two things: a container (the box: .mp4, .webm, .mov, .mkv) and codecs (how the video and audio inside are compressed). Two .mp4 files can behave completely differently. Once you separate those two ideas, choosing a format becomes easy.",
    takeaways: [
      "The extension is the container. Compatibility depends on the codecs inside it.",
      "MP4 with H.264 video and AAC audio plays practically everywhere.",
      "WebM (VP9 or AV1 with Opus) is efficient on the web but less universal outside browsers.",
      "MOV is Apple's container, common from iPhones and in editing (ProRes).",
      "MKV can hold many audio and subtitle tracks, which makes it great for films and dubbed shows.",
    ],
    content: [
      {
        heading: "Containers vs codecs",
        paragraphs: [
          "Think of the container as a box and the codecs as the language the contents are written in. The box (.mp4) holds a video stream, one or more audio streams, maybe subtitles, and metadata like duration and rotation. The codec (H.264, HEVC, VP9, AV1 for video. AAC, Opus, MP3 for audio) decides how each stream is compressed.",
          "A player needs to understand both. That is why an .mp4 from one camera plays fine while another .mp4 shows \"unsupported format\": the box is the same, but one uses H.264 and the other HEVC, and the player only speaks one of them.",
        ],
      },
      {
        heading: "MP4: the universal default",
        paragraphs: [
          "MP4 is the most widely supported container. With H.264 video and AAC audio, it plays on essentially every phone, browser, smart TV, editor and social platform. YouTube, Instagram and WhatsApp all accept it, and it is what YouTube recommends for uploads.",
          "MP4 can also hold HEVC (H.265) or AV1 for smaller files, but support for those is patchier, especially for HEVC in browsers. If you are not sure, H.264 is the answer.",
          "One detail matters for the web: an MP4's index (the moov atom) should sit at the start of the file (called faststart), so playback can begin before the whole file downloads. GIF Studio's Video Compressor sets this automatically.",
        ],
      },
      {
        heading: "WebM: built for the web",
        paragraphs: [
          "WebM is an open, royalty-free container made for browsers, using VP8, VP9 or AV1 video with Vorbis or Opus audio. VP9 and AV1 give good quality at low bitrates, which is why they are widely used for streaming on the web.",
          "Outside the browser, support is weaker. Some editing programs and older devices do not open WebM. Use it as a web delivery format, ideally with an MP4 fallback, not as a format to send to people.",
        ],
      },
      {
        heading: "MOV: Apple's container",
        paragraphs: [
          "MOV is Apple's QuickTime container. iPhones record MOV files, often with HEVC video, and professional editors use MOV with ProRes, a high-quality editing codec that makes very large files.",
          "MOV is fine for editing on a Mac. For sharing, convert to H.264 MP4. iPhone HEVC MOV files in particular may not play on older Windows or Android devices.",
        ],
      },
      {
        heading: "MKV: the flexible one",
        paragraphs: [
          "Matroska (MKV) can hold almost any codec, plus many audio tracks, many subtitle tracks and chapters, all in one file. That makes it popular for films and dubbed shows that carry, say, Tamil, Telugu, Hindi and English audio together.",
          "Browsers and phones do not always play MKV directly. If you need one language from a multi-track MKV as a normal MP4, Video Cut (videocut.codelove.in) lists every audio track, lets you hear each one, and exports clips that keep only the track you choose.",
        ],
      },
      {
        heading: "AVI and other older formats",
        paragraphs: [
          "AVI, WMV, FLV and 3GP still turn up in old archives. They work, but they lack modern features and often contain old codecs. Convert them to H.264 MP4 for anything you plan to share or edit today. Keep the original if it is the only copy.",
        ],
      },
      {
        heading: "Which format should you use?",
        paragraphs: [
          "Uploading to YouTube, Instagram or WhatsApp, or sending to anyone: MP4 (H.264 + AAC). Embedding on your own website: MP4 (H.264) with faststart, optionally plus a WebM (VP9/AV1) version for smaller downloads in browsers that support it. Editing: whatever your editor works best with, MOV/ProRes on a Mac, or keep the camera original. Films with several languages or subtitles: MKV. Archiving: the original camera file, untouched, plus an MP4 copy for easy viewing.",
          "All of CodeLove's in-browser video tools read MP4, MOV and WebM (and GIF Studio also MKV, AVI and MPEG), and they export H.264 MP4, so the result plays everywhere.",
        ],
      },
    ],
  },
  {
    slug: "how-to-extract-audio-from-video-as-mp3",
    title: "How to Extract Audio from a Video as MP3 (and Pick the Right Bitrate)",
    excerpt:
      "Save the soundtrack of any video as an MP3: what 128, 192 and 320 kbps really mean, how big the file will be, and why a higher bitrate cannot improve the source. Free, in your browser.",
    category: "Video",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 10, 2026",
    updated: "Dec 6, 2026",
    gradient: "from-rose-500 to-pink-600",
    icon: "play",
    image: "/images/audio_extract.jpg",
    intro:
      "Sometimes the useful part of a video is the sound: a recorded lecture, an interview, a voice note someone sent as a video, or the audio of your own vlog that you want as a podcast episode. Extracting it as an MP3 gives you a small file that plays on everything. This guide covers how to do it for free in your browser and how to choose a bitrate that makes sense.",
    takeaways: [
      "Extracting audio drops the video stream entirely, so the file is far smaller.",
      "MP3 size is bitrate × duration: 192 kbps is about 1.4 MB per minute.",
      "128 kbps suits speech, 192 kbps is a good all-round default, 320 kbps is for music.",
      "A higher bitrate cannot add quality that the source audio does not have.",
      "Only extract audio you own or have permission to use.",
    ],
    content: [
      {
        heading: "What happens when you extract audio",
        paragraphs: [
          "A video file holds separate streams: one for the picture, one or more for sound. Extracting audio means dropping the picture stream and keeping the sound. The sound inside most videos is already compressed (usually AAC), so making an MP3 means decoding it and encoding it again in MP3 format at the bitrate you choose.",
          "The result is tiny compared to the video. A 10-minute 1080p video might be a few hundred megabytes. The same 10 minutes as a 192 kbps MP3 is about 14 MB.",
        ],
      },
      {
        heading: "Bitrate and file size",
        paragraphs: [
          "Bitrate is how many kilobits of audio are stored per second, and file size follows directly from it. At 128 kbps, one minute is about 0.96 MB. At 192 kbps, about 1.44 MB. At 320 kbps, about 2.4 MB. So a one-hour lecture is roughly 58 MB at 128 kbps and 86 MB at 192 kbps.",
          "Which to choose: 128 kbps is plenty for speech (lectures, interviews, podcasts, voice notes). 192 kbps is a safe all-round default, which is why the CodeLove tool starts there. 320 kbps is the MP3 maximum and makes sense for music you care about, if the source was good quality to begin with.",
        ],
      },
      {
        heading: "Why a higher bitrate cannot fix the source",
        paragraphs: [
          "If a video's audio was recorded or uploaded at 128 kbps AAC, converting it to a 320 kbps MP3 does not bring back detail that was already thrown away. It just makes a bigger file of the same sound, and the re-encoding adds a tiny extra loss. Match the bitrate to the source, or one step above it, and save the space.",
          "Phone recordings and screen recordings usually carry 128 to 256 kbps audio. Downloaded social videos are often lower.",
        ],
      },
      {
        heading: "Step by step with Video to MP3",
        image: "/images/screens/videotoimages-1.jpg",
        paragraphs: [
          "1. Open videotoimages.codelove.in and choose Video to MP3.",
          "2. Drop in your video (MP4, WebM or MOV). It is processed inside your browser with FFmpeg and never uploaded. That matters for private recordings like meetings or interviews.",
          "3. Pick the quality: 128 kbps (good quality, smaller file), 192 kbps (high quality, recommended balance) or 320 kbps (best quality, larger file).",
          "4. Convert and download the MP3.",
          "The first run downloads the FFmpeg engine once. After that it is cached, and conversion speed depends only on your device and the length of the video.",
        ],
      },
      {
        heading: "Cleaning up the result",
        paragraphs: [
          "Audio pulled from a phone video often has background noise: fans, traffic, room echo. For speech, a noise-removal pass followed by gentle loudness levelling makes a big difference to how professional it sounds. Do that before you publish a lecture or interview as a podcast. If you only need part of the audio, trim the video first so you extract just that part.",
        ],
      },
      {
        heading: "A note on rights",
        paragraphs: [
          "Extracting audio from your own videos, or from recordings you have permission to use, is exactly what this is for. Ripping songs or soundtracks from other people's videos to republish them is not, and it can break copyright law and platform rules. If you are not sure, ask the person who made it.",
        ],
      },
    ],
  },
];
