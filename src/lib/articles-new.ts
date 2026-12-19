import type { Article } from "./data";

/*
 * General how-to guides (Dec 19, 2026). These answer common creator and website questions on their own merits:
 * each explains the task in general first and mentions a CodeLove tool at most once, at the end.
 */

// The 8 guides that lived here were rewritten as long-form articles (Dec 8, 2026):
// YouTube & Shorts -> articles-deep-youtube-a.ts / articles-deep-youtube-b.ts, Games -> articles-deep-games.ts.
export const newArticles: Article[] = [
  {
    slug: "youtube-shorts-size-length-and-format",
    title: "YouTube Shorts Size, Length and Format: The Specs That Actually Matter",
    excerpt:
      "The resolution, aspect ratio, length, frame rate, file format and safe areas for YouTube Shorts, explained with the reasons behind each number, so your Shorts look sharp and nothing important hides under the buttons.",
    category: "YouTube & Shorts",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 19, 2026",
    updated: "Dec 19, 2026",
    gradient: "from-red-500 to-orange-600",
    icon: "youtube",
    intro:
      "Most Shorts problems are not about creativity. They are a caption hidden behind the like button, a blurry picture from a badly scaled export, a video that uploads as a normal landscape video, or a music clip that gets the Short blocked. All of these come from a handful of technical settings. This guide goes through each one, with the reason behind the number, so you can set up your editor once and stop guessing.",
    takeaways: [
      "Make Shorts vertical, 9:16, at 1080 × 1920 pixels. Square also counts as a Short, but vertical fills the screen.",
      "A Short can be up to three minutes long, but copyrighted music in longer Shorts carries more risk.",
      "Export MP4 with H.264 video and AAC audio, at the frame rate you filmed in.",
      "Keep text and faces away from the bottom fifth and the right edge, where YouTube draws its buttons and title.",
      "Most quality loss happens at export: upload the best file you have, not a file squeezed by a messaging app.",
    ],
    content: [
      {
        heading: "What makes a video a Short",
        paragraphs: [
          "YouTube decides whether an upload is a Short from two things: its shape and its length. A video that is square or taller than it is wide, and no longer than three minutes, is treated as a Short. It appears in the Shorts feed, plays in a loop and gets the Shorts layout with buttons on the right. A landscape video of the same length is a normal video, even if you add #Shorts to the title.",
          "The three-minute limit applies to Shorts uploaded since October 2024; before that the limit was 60 seconds. Older articles still quote 60 seconds, which is why advice online often disagrees. Length is measured on the uploaded file, so a 3:02 video becomes a regular video even if it is vertical.",
          "Because shape decides the format, the single most important setting is the canvas size in your editor. Set it before you start editing, not at export, or every caption and crop you place will move.",
        ],
      },
      {
        heading: "Resolution and aspect ratio",
        paragraphs: [
          "Use a 9:16 canvas at 1080 pixels wide and 1920 pixels tall. That matches the shape of almost every phone screen, so the Short fills the display with no bars. It is also the size YouTube's own Shorts camera records, and most phone editors offer it as the default vertical preset.",
          "You can upload a larger file, such as 2160 × 3840 from a 4K phone, and YouTube will accept it. But on a phone the extra pixels are rarely visible, and the file takes longer to upload and process. If you film in 4K, editing at 1080 × 1920 is a sensible default. Going lower, such as 720 × 1280, is noticeably softer on modern phones, especially for text.",
          "Square 1:1 videos also count as Shorts, but they leave bars above and below on a phone. Use square only when you reuse the same file somewhere that needs it. A 4:5 portrait video, common on Instagram, also qualifies, but it too leaves empty space in the Shorts player.",
        ],
      },
      {
        heading: "Turning landscape footage into vertical",
        paragraphs: [
          "If your footage is landscape (16:9), there are three honest ways to fit it into 9:16, and each has a cost. Cropping keeps a vertical slice of the frame and fills the screen, but you lose about two-thirds of the width, so it only works when the action stays in the middle or you move the crop with the subject.",
          "Letterboxing places the whole landscape frame in the middle with bars above and below. Nothing is lost, but the picture is small. It suits screen recordings and slides, where every part of the frame matters. A blurred-background fill is the same idea with a blurred, zoomed copy of the video behind it instead of black bars, which looks less empty.",
          "A good rule: crop when there is one subject, such as a person talking; letterbox or blur when the whole frame carries information. Do not stretch a landscape video to fill 9:16. People notice distorted faces immediately.",
        ],
      },
      {
        heading: "Length: what three minutes really means",
        paragraphs: [
          "Being allowed three minutes does not mean a Short should be three minutes. Shorts are judged on how many viewers keep watching and how many watch again. A tight 30-second Short that people watch to the end usually does better than a 2-minute one that loses most viewers halfway.",
          "Decide the length from the idea, not the limit. A single tip, reaction or reveal fits in 15 to 40 seconds. A short story or a step-by-step result can earn 60 to 90 seconds if every part moves forward. Longer Shorts work best when the opening promises something that only pays off at the end.",
          "There is also a copyright reason to be careful with length. YouTube has said that Shorts longer than one minute that receive a Content ID claim can be blocked rather than monetised. If you use popular music, the safest choice is the audio library inside the Shorts editor, or keeping the Short under a minute.",
        ],
      },
      {
        heading: "File format, frame rate and bitrate",
        paragraphs: [
          "Export an MP4 file with H.264 video and AAC audio. This is the combination YouTube recommends for uploads, and every editor and phone can produce it. HEVC (H.265) files from iPhones also upload fine, but H.264 is the safe default when an editor asks.",
          "Keep the frame rate you filmed in. If you recorded at 30 frames per second, export at 30; if you recorded at 60, export at 60. Converting 30 to 60 does not add smoothness, and converting 60 to 30 throws away motion. Mixing clips with different frame rates in one edit is the most common cause of stuttery Shorts, so set the project frame rate to match most of your footage.",
          "For bitrate, YouTube's guidance for 1080p is about 8 Mbps at 30 fps and about 12 Mbps at 60 fps. Many editors choose this automatically with a 'high quality' preset. A much higher bitrate does not hurt, because YouTube re-encodes everything, but a low one bakes in blocky artefacts that YouTube's encoder then makes worse. Audio at 48 kHz stereo is ideal.",
        ],
      },
      {
        heading: "Safe areas: where not to put text",
        paragraphs: [
          "The Shorts player draws its own interface over your video. The channel name, title and the music line sit along the bottom, and the like, comment, share and remix buttons sit in a column on the right. Anything you place there is partly hidden on most phones.",
          "As a practical rule, keep captions, faces and important objects inside the middle of the frame: leave roughly the bottom 20 to 25 percent clear, leave a strip of about 15 percent on the right, and leave a little room at the very top for the search and camera icons. On a 1080 × 1920 canvas, keeping on-screen text between about 300 and 1400 pixels from the top is a comfortable zone.",
          "Many editors let you import a transparent 'safe zone' overlay as a guide layer. If yours does not, export a test frame, open it on your phone in the Shorts player and see what is covered. Doing this once for a caption style saves you from fixing every Short later.",
        ],
      },
      {
        heading: "Captions and readability",
        paragraphs: [
          "A large share of Shorts viewers watch with the sound low or off at first, so on-screen captions often decide whether someone stays. Use short lines of three to six words, a bold sans-serif font, and a thin dark outline or shadow so the text reads on bright and dark backgrounds. Avoid placing captions at the very bottom, where they collide with the title.",
          "Captions should follow speech closely. Text that appears too early gives away the punchline, and text that lags behind feels broken. If you write in Tamil, Hindi or another Indian script, check that the font you use supports the script fully; otherwise vowel signs can appear detached from their letters.",
        ],
      },
      {
        heading: "Uploading without losing quality",
        paragraphs: [
          "Upload the original export, not a copy that passed through WhatsApp, Telegram or email. Messaging apps compress video heavily to save data, and that loss cannot be recovered. If you edit on a computer and upload from a phone, move the file with a cable, a cloud drive or a file-transfer app that keeps the original.",
          "After upload, YouTube processes the Short at lower quality first and adds the full-quality version a few minutes later. If it looks soft right after publishing, wait before re-uploading. Re-uploading the same video can also be treated as duplicate content.",
          "Finally, choose the cover frame and write a plain title that says what the Short is about. The hashtag #Shorts is not needed for a video to count as a Short; shape and length already decide that. If you are cutting Shorts from long landscape videos, Video Cut at videocut.codelove.in can handle the 9:16 crop, blur or letterbox for you in the browser.",
        ],
      },
    ],
  },
  {
    slug: "how-to-record-clear-voice-at-home",
    title: "How to Record Clear Voice at Home Without a Studio",
    excerpt:
      "Room, distance, levels and settings for recording clean voice-overs, podcasts and video narration at home with a phone or a cheap microphone, plus a simple editing chain to finish the sound.",
    category: "Audio",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 19, 2026",
    updated: "Dec 19, 2026",
    gradient: "from-blue-600 to-emerald-600",
    icon: "sliders",
    intro:
      "Viewers forgive a soft picture much more easily than bad sound. Echo, hiss, a fan in the background or a voice that jumps from quiet to loud makes people leave within seconds. The good news is that clear voice depends far more on where and how you record than on expensive equipment. A phone in the right spot of a furnished room often beats a costly microphone in an empty one. This guide covers the room, the microphone position, the levels and a short editing chain.",
    takeaways: [
      "Echo from bare walls is the biggest problem. Record in a room with soft furniture, curtains and clothes.",
      "Get the microphone close: about 15 to 20 cm from your mouth, slightly to the side to avoid pops.",
      "Set the level so your loudest words peak around −12 to −6 dBFS, never touching 0.",
      "Switch off fans, AC and notifications, and record ten seconds of silence for noise reduction.",
      "Edit gently: cut low rumble, reduce noise lightly, then raise the overall loudness to about −14 to −16 LUFS.",
    ],
    content: [
      {
        heading: "Why the room matters more than the microphone",
        paragraphs: [
          "When you speak in a room, the microphone hears your voice twice: once directly, and again a few milliseconds later as reflections from walls, floor and ceiling. Hard, flat surfaces like painted walls, tiles and glass reflect almost all of the sound, which is why an empty room sounds hollow and echoey on a recording even if it sounds fine to your ears.",
          "No microphone can remove those reflections, and software that tries usually makes the voice sound thin or watery. The fix is to record where there is less to reflect. Bedrooms with a bed, curtains and a cupboard of clothes are often the best rooms in a house. A walk-in wardrobe, or simply sitting facing an open cupboard full of clothes, works surprisingly well.",
          "If you must record in a bare room, add soft things around you: a thick blanket hung behind the microphone, pillows on the desk, a rug on the floor. You are not trying to soundproof the room, only to stop the sound from bouncing straight back into the microphone.",
        ],
      },
      {
        heading: "Find and remove background noise before you press record",
        paragraphs: [
          "Sit quietly for half a minute and listen. You will hear things you normally ignore: a ceiling fan, an AC compressor, a fridge, traffic, a computer fan, a ticking clock. Each of these ends up in the recording, and the constant hums are the hardest to remove later without damaging the voice.",
          "Turn off what you can for the length of the take. Put your phone in airplane mode or do-not-disturb, because message sounds and the buzzing interference from mobile signals can both reach the recording. Close windows and doors, and record at quieter times of day if your street is busy.",
          "Before you start speaking, record about ten seconds of silence in the same position. This 'room tone' is useful later: noise-reduction tools learn the noise from it, and you can use it to fill gaps when you cut out mistakes so the background does not suddenly drop to silence.",
        ],
      },
      {
        heading: "Microphone position and distance",
        paragraphs: [
          "Distance is the most powerful setting you have. Every time you halve the distance between your mouth and the microphone, your voice gets much louder compared with the room and the noise. A phone held at arm's length picks up mostly room; the same phone 15 to 20 cm away picks up mostly you.",
          "Do not speak straight into the microphone. Air bursts from 'p' and 'b' sounds hit it and make loud pops. Place it slightly to the side or just below your mouth, pointing at your mouth, and speak past it. A pop filter helps; a thin sock stretched over a wire frame or a folded handkerchief in front of the microphone does the same job.",
          "Keep the distance constant. Leaning in and out changes both loudness and tone through the take. Mark the position of the phone or microphone with tape, sit the same way each time, and keep notes so a series of videos sounds consistent.",
        ],
      },
      {
        heading: "Which microphone: phone, lapel or USB",
        paragraphs: [
          "A modern phone's main microphone is good enough for clear voice when it is close and the room is treated. Use the voice memo or recorder app rather than a video app if you are recording narration, and choose the highest quality or uncompressed (WAV) setting if the app offers it.",
          "A wired or wireless lapel microphone clipped about a hand's width below your chin is the easiest upgrade for talking-head videos, because it stays at the same distance however you move. Clip it on the side you face more often and keep it away from clothes that rub against it.",
          "A USB microphone on a desk stand suits narration and podcasts recorded at a computer. Dynamic microphones pick up less of the room than condenser microphones, which makes them more forgiving in untreated rooms, at the cost of needing to be closer to your mouth.",
        ],
      },
      {
        heading: "Setting the recording level",
        paragraphs: [
          "Digital audio has a hard ceiling at 0 dBFS. Anything louder is cut off, which sounds like crackling distortion and cannot be repaired. So the goal is not to record as loud as possible but to leave headroom.",
          "Do a test with the loudest thing you will say, such as a laugh or an excited line. Adjust the input gain so those peaks reach around −12 to −6 dBFS on the meter, and normal speech sits a little lower. Many phone apps have no gain control; in that case control the level with distance instead.",
          "If the app has automatic gain control or 'voice enhancement', try a short test with it on and off. Automatic gain raises the noise during pauses and can make the background breathe in and out. For a quiet room, off usually sounds more natural.",
        ],
      },
      {
        heading: "How to speak for a recording",
        paragraphs: [
          "Drink water before you start and avoid milk or very sweet drinks, which make mouth clicks worse. Sit or stand upright, because slouching squeezes the breath and flattens the voice. Speak a little slower than in conversation, and smile slightly on friendly lines; it really is audible.",
          "Do not stop the recording when you make a mistake. Pause for two seconds, clap once or say 'again', and repeat the sentence from the start. The pause and the clap show up as a clear mark on the waveform, so you can find and cut mistakes quickly while editing.",
          "Record a script in short sections rather than one long take. Your voice and energy stay fresher, and if something goes wrong, such as a noise outside, you lose only one section.",
        ],
      },
      {
        heading: "A simple editing chain",
        paragraphs: [
          "Edit in this order, and do each step gently. First, cut mistakes and long pauses. Second, apply a high-pass filter at about 70 to 90 Hz to remove rumble from traffic, desks and handling, which voices do not need.",
          "Third, apply noise reduction, using the room tone you recorded as the noise sample. Reduce only until the hiss is quieter, not gone; strong settings create a metallic, underwater sound that is worse than mild hiss. Fourth, a light compressor evens out loud and quiet words. Finally, raise the overall loudness: around −14 LUFS suits YouTube and social video, and around −16 LUFS is common for podcasts. YouTube turns down louder uploads anyway, so pushing further only adds distortion.",
          "Listen to the result on headphones and on a phone speaker, because many viewers will hear it on the phone. If you want to try noise removal without installing software, Noise Remover at noiseremover.codelove.in runs in the browser and keeps the file on your device.",
        ],
      },
    ],
  },
  {
    slug: "how-to-add-tamil-subtitles-that-display-correctly",
    title: "How to Add Tamil Subtitles That Display Correctly (SRT, Fonts and Timing)",
    excerpt:
      "How SRT subtitle files work, why Tamil text turns into boxes or broken letters, which encoding and fonts to use, how long each line should be, and how to choose between Tamil script and Tanglish.",
    category: "Audio",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 19, 2026",
    updated: "Dec 19, 2026",
    gradient: "from-blue-600 to-emerald-600",
    icon: "fileText",
    intro:
      "Subtitles make a video easier to follow, help people who watch without sound, and let viewers who speak another language understand you. With Tamil, though, things often go wrong in ways that do not happen with English: letters show as empty boxes or question marks, vowel signs float away from their consonants, or lines run off the screen. Almost all of these have simple causes. This guide explains the SRT format, the encoding and font problems behind broken Tamil text, and the timing rules that make subtitles comfortable to read.",
    takeaways: [
      "An SRT file is plain text: a number, a start and end time, and one or two lines of text for each subtitle.",
      "Always save SRT files as UTF-8. Other encodings turn Tamil into boxes or question marks.",
      "For burned-in subtitles, use a font with full Tamil support and an editor that shapes complex scripts.",
      "Keep each subtitle to two short lines and on screen long enough to read: roughly 1 to 7 seconds.",
      "Choose Tamil script or Tanglish by audience, and do not mix both within one subtitle file.",
    ],
    content: [
      {
        heading: "What an SRT file is",
        paragraphs: [
          "SRT (SubRip Text) is the most widely supported subtitle format. It is a plain text file, which you can open in Notepad. Each subtitle is a block of three parts: a counter (1, 2, 3 and so on), a timing line such as 00:00:04,200 --> 00:00:06,900, and one or two lines of text. A blank line separates one block from the next.",
          "The times use hours, minutes, seconds and milliseconds, with a comma before the milliseconds. A dot instead of the comma, a missing blank line or a missing arrow is enough for some players to reject the whole file or silently skip subtitles, so if a file does not load, check those three things first.",
          "YouTube, Facebook, VLC, most TVs and nearly every video editor read SRT. There are richer formats, such as WebVTT for websites and ASS for styled anime subtitles, but if you only make one file, make an SRT.",
        ],
      },
      {
        heading: "Why Tamil shows as boxes or question marks",
        paragraphs: [
          "Computers store text as numbers, and an encoding decides which numbers mean which letters. Modern systems use Unicode with the UTF-8 encoding, which covers Tamil and every other script. Older programs sometimes save text in a regional 'ANSI' encoding that has no Tamil letters at all. When a Tamil subtitle is saved that way, the letters are replaced by question marks and are lost for good.",
          "So the first rule is simple: save every subtitle file as UTF-8. In Windows Notepad, choose File, Save as, and pick UTF-8 in the Encoding box. In most code editors the encoding is shown in the status bar and can be changed there. If you receive a file that already shows question marks, the text cannot be recovered from that file; you need the original.",
          "Empty boxes are a different problem. They mean the text is stored correctly but the font on that device has no Tamil letters. This happens on some older TVs and set-top boxes. Online platforms such as YouTube use their own fonts, so this rarely affects uploads, but it matters for burned-in subtitles and offline players.",
        ],
      },
      {
        heading: "Broken letters and detached vowel signs",
        paragraphs: [
          "Tamil is a complex script: vowel signs attach to consonants, and some signs are drawn before the consonant even though they are typed after it. For example, in கொ the sign on the left and the sign on the right belong to one consonant. Software has to 'shape' the text to draw these combinations correctly.",
          "Some video editors and caption plugins, especially older ones, do not shape complex scripts. They draw each code point separately, so you see the consonant with a dotted circle next to it, or a vowel sign standing alone. The file is fine; the program drawing it is not. The fix is to use an editor that supports complex scripts, or to burn the subtitles with a tool that does.",
          "Before you burn subtitles into a long video, export a 10-second test with your longest and most complicated words and check it on a phone. It takes a minute and avoids re-exporting a whole video.",
        ],
      },
      {
        heading: "Soft subtitles or burned-in captions",
        paragraphs: [
          "Soft subtitles are a separate SRT file uploaded with the video. Viewers can turn them on or off, YouTube can index the text, and you can fix a typo later without re-exporting. For YouTube long videos this is usually the best choice: upload the SRT in YouTube Studio under Subtitles and set the language to Tamil.",
          "Burned-in captions are drawn into the picture during export. They always show, look the same on every device and can be styled with colours and outlines, which is why most Shorts and Reels use them. The cost is that they cannot be turned off or corrected without a new export.",
          "Many creators do both: styled burned-in captions for Shorts, and a clean SRT for long videos. If you burn them in, pick a Tamil font designed for screens, such as Noto Sans Tamil or Mukta Malar, both free under open licences. Thin, decorative fonts become hard to read on phones.",
        ],
      },
      {
        heading: "Line length and how much text fits",
        paragraphs: [
          "A subtitle should be readable at a glance. The usual guideline is at most two lines, each around 35 to 42 characters. Tamil words are often longer than English words, so fewer words fit: plan for about four to six words per line rather than seven or eight.",
          "Break lines at natural pauses, not in the middle of a phrase. Keep a name together with its title, a number with its unit, and a verb with its helper word. If a sentence does not fit in two lines, split it into two subtitles rather than squeezing it.",
          "For vertical videos the screen is narrow, so use shorter lines still: one line of two to four words at a time, centred, is common in Shorts. Shorter chunks also feel faster and match the pace of short videos.",
        ],
      },
      {
        heading: "Timing: how long each subtitle stays",
        paragraphs: [
          "Show each subtitle long enough to read it twice comfortably. A common comfort limit is about 15 to 20 characters per second of display time. In practice that means no subtitle shorter than about one second, and none longer than about seven seconds, after which viewers start rereading.",
          "Start a subtitle when the speaker starts the phrase, or a fraction of a second earlier, and end it shortly after they finish. Leave a small gap between subtitles so the eye notices the change. When the speaker pauses for a long time, let the screen go empty rather than keeping old text up.",
          "If all subtitles are early or late by the same amount, the timing is offset, not wrong. Most subtitle editors can shift every time code at once by a fixed number of milliseconds, which is much faster than fixing lines one by one.",
        ],
      },
      {
        heading: "Tamil script or Tanglish?",
        paragraphs: [
          "Tamil script is the natural choice for viewers who read Tamil comfortably, and YouTube can match it to Tamil search. Tanglish, Tamil written in English letters, is easier for many younger viewers and for Tamil speakers who grew up outside Tamil Nadu and read Tamil slowly.",
          "Choose based on your audience and stay consistent. Mixing scripts inside one file is harder to read than either alone. If your audience is split, a practical approach is to use Tanglish for the burned-in captions on Shorts, where reading speed matters most, and upload a Tamil-script SRT for long videos.",
          "Spoken Tamil in videos is often colloquial. Subtitles do not need to be formal written Tamil; matching the way you speak keeps them in sync with your voice. Just keep spellings consistent within a video.",
        ],
      },
      {
        heading: "Making the first draft faster",
        paragraphs: [
          "Typing subtitles by hand takes several times the length of the video. A faster workflow is to let speech recognition make a first draft with time codes, then correct names, numbers and mixed-language words by hand. Correcting is much quicker than typing.",
          "Whatever tool you use, always proofread before publishing: recognition makes mistakes on fast speech, background music and words borrowed from English. Audio to Text at audiototext.codelove.in can make a timestamped Tamil draft and export it as SRT, which you can then fix in any text editor saved as UTF-8.",
        ],
      },
    ],
  },
  {
    slug: "image-size-for-websites",
    title: "What Size Should Images Be on a Website? Dimensions and File Sizes That Load Fast",
    excerpt:
      "How wide website images should be for each layout slot, how many kilobytes they should weigh, which format to use, and the HTML settings (srcset, width and height, lazy loading) that make pages load fast.",
    category: "Image",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 19, 2026",
    updated: "Dec 19, 2026",
    gradient: "from-purple-500 to-violet-600",
    icon: "image",
    intro:
      "Images are usually the heaviest part of a web page. A single photo straight from a phone can be 4,000 pixels wide and 4 MB, when the space it is shown in is 800 pixels wide and a 120 KB file would look identical. Oversized images slow down the page, use visitors' mobile data and hurt search rankings through Core Web Vitals. This guide gives practical sizes for each kind of image, explains why, and covers the few HTML settings that make the biggest difference.",
    takeaways: [
      "Size images to the space they are shown in, times two for sharp screens. Most content images need 1,200 to 1,600 px width.",
      "Aim for roughly under 200 KB for a large hero image, under 100 to 150 KB for content images and under 50 KB for thumbnails.",
      "Use WebP or AVIF for photos, PNG only for screenshots or transparency, and SVG for logos and icons.",
      "Always set width and height on images so the page does not jump while they load.",
      "Lazy-load images below the fold, but never the main image at the top of the page.",
    ],
    content: [
      {
        heading: "Start from the space, not the photo",
        paragraphs: [
          "The right width for an image depends on how wide it is displayed, not on how big the original is. Measure the slot: a blog column might be 720 pixels wide, a product card 360, a full-width banner as wide as the screen. That number in CSS pixels is your starting point.",
          "Modern phones and many laptops have high-density screens that use two or three physical pixels for each CSS pixel. To look sharp there, an image needs about twice the displayed width. So a 720-pixel column wants an image around 1,440 pixels wide. Going to three times rarely shows a visible difference for photos and costs a lot more data.",
          "In practice that gives a handful of useful sizes. Full-width hero images: 1,600 to 2,000 pixels wide. Images inside an article: 1,200 to 1,600. Cards and grid items: 600 to 800. Small thumbnails and avatars: 200 to 400. Anything larger than about 2,400 pixels is almost never needed on a web page.",
        ],
      },
      {
        heading: "How many kilobytes is reasonable",
        paragraphs: [
          "Dimensions decide how many pixels there are; compression decides how many bytes each pixel costs. There is no single correct file size, because a photo of a forest compresses worse than a photo of a clear sky, but rough budgets keep pages fast.",
          "As a guide: a large hero image under about 200 KB, a normal content image under 100 to 150 KB, a card image under 60 to 80 KB, and a thumbnail under 30 to 50 KB. If a whole page of images adds up to more than 1 to 2 MB, it will feel slow on a mobile connection.",
          "If an image is well over budget, reduce its dimensions first, because halving the width removes three-quarters of the pixels. Then lower the quality setting. For photos, a WebP or JPEG quality around 70 to 80 usually looks the same as 100 to most people at a fraction of the size.",
        ],
      },
      {
        heading: "Choosing the format",
        paragraphs: [
          "Photos and anything with smooth gradients belong in a lossy format. WebP is supported by all current browsers and is typically 25 to 35 percent smaller than JPEG at similar quality. AVIF is smaller still and also widely supported now, though it is slower to encode. JPEG remains a safe fallback that opens everywhere.",
          "PNG is lossless, which makes it large for photos but right for screenshots with sharp text, interface images and graphics that need a transparent background. A screenshot saved as JPEG gets blurry halos around letters; saved as PNG or lossless WebP it stays crisp.",
          "Logos, icons and simple illustrations should be SVG where possible. An SVG is a drawing described in code, so it stays sharp at any size and is often only a few kilobytes. Do not paste a photo into an SVG file; that keeps all the photo's weight and adds none of the benefits.",
        ],
      },
      {
        heading: "Serve different sizes with srcset",
        paragraphs: [
          "A phone and a large desktop monitor need different image widths for the same slot. Instead of sending the biggest version to everyone, you can list several versions and let the browser pick. The srcset attribute lists the files with their widths, and the sizes attribute tells the browser how wide the image will be shown.",
          "For example, an article image might list versions at 600, 1,000 and 1,600 pixels wide, with sizes set to 100vw on small screens and 720px on larger ones. A phone then downloads the 600 or 1,000-pixel file, and a sharp laptop screen gets the 1,600-pixel one. Many website builders and frameworks generate these versions automatically when you upload an image.",
          "If you hand-write HTML and do not want to manage several files, at least export one well-sized version. A single correctly sized image is a bigger win than a srcset full of oversized ones.",
        ],
      },
      {
        heading: "Stop the page from jumping",
        paragraphs: [
          "When a browser does not know an image's size in advance, it shows the text first and then pushes it down when the image arrives. Readers lose their place, and Google measures this as Cumulative Layout Shift, one of the Core Web Vitals used in search ranking.",
          "The fix is to set the width and height attributes on every image tag, using the image's real pixel dimensions. Browsers use them to reserve the right shape of space before the image loads, even when CSS makes the image responsive with max-width: 100% and height: auto. For images in fixed-shape boxes, the CSS aspect-ratio property does the same job.",
        ],
      },
      {
        heading: "Lazy loading, and the one image you should not lazy-load",
        paragraphs: [
          "Adding loading=\"lazy\" to an image tells the browser to fetch it only when the visitor scrolls near it. On long pages with many images this saves a lot of data and makes the first screen appear faster. Use it for everything below the first screen.",
          "Do not lazy-load the main image at the top of the page, such as the hero banner or the first product photo. That image is often the Largest Contentful Paint, the moment Google uses to judge when the page looks loaded; a good score is within 2.5 seconds. Lazy-loading it delays exactly the thing being measured. For that one image, you can instead add fetchpriority=\"high\" so the browser fetches it early.",
        ],
      },
      {
        heading: "A quick checklist before you upload",
        paragraphs: [
          "Before an image goes on your site, check five things. Is it cropped to the shape of the slot, so the browser is not scaling away half of it? Is it about twice the displayed width and no more? Is it WebP, AVIF or JPEG for photos, PNG for screenshots, SVG for logos? Is it within the kilobyte budget for its slot? Does it have useful alt text that describes it for screen readers and search?",
          "Also strip location data from photos taken on a phone. Many phones store the GPS position in the file's metadata, and some image tools keep it when exporting. Most compressors remove metadata by default; check that yours does.",
          "To resize and compress images without installing software, the image tools in Toolkit at toolkit.codelove.in run in the browser, so your photos are not uploaded anywhere.",
        ],
      },
    ],
  },
];

// The 6 blog posts that lived here were rewritten as long-form posts in blogs-deep.ts (Dec 8, 2026).
export const newBlogs: Article[] = [];
