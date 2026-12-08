import type { Article } from "./data";

/*
 * Long-form rewrites of the product blog posts (same slugs as before).
 * Facts come from each product's own repo (code + git log), checked on Dec 8, 2026:
 *  - Video Maker, videomaker.codelove.in → video-maker/src/engine/* (66 characters, 30 voices, 20 backgrounds)
 *  - Video Cut, videocut.codelove.in → video-cut/src/lib/* (ffmpeg-processor, ai-transcribe, ai-clips, audio-detector)
 *  - UTubeFlow, utubeflow.codelove.in → youtube-for-all/README.md, src/lib/autopilot/Code.gs.txt, schedule.ts, quota.ts
 *  - JavaPlay, javaplay.codelove.in → java-game-emu/web/engine/*, web/games/catalog.json (163 games), web/version.json
 *  - 3D games, games.codelove.in → games.codelove.in/src/lib/games.ts + manifests (14 playable games)
 *  - 3D Models, models.codelove.in → three-d-models/src/data/library.json (8,575) + catalog.json (140)
 *  - Video to Images → video-to-images/src/components/*
 *  - GIF toolkit, videotogif.codelove.in → video-to-gif/lib/toolProcessing.ts, lib/ffmpeg.ts
 */

export const deepBlogs: Article[] = [
  {
    slug: "video-maker-november-update",
    title: "Video Maker Update: AI Scripts You Check First, Timeline Editing and Your Own Media",
    excerpt:
      "Pick the voice language, let AI write the script, confirm it, then fine-tune any line on the timeline, with your own background video and music.",
    category: "Updates",
    readingTime: "",
    author: "Gowtham",
    published: "Nov 16, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-orange-500 to-amber-500",
    icon: "sparkles",
    featured: true,
    image: "/images/screens/videomaker-2.jpg",
    intro:
      "I launched Video Maker on November 12. Four days later I shipped the biggest change it has had so far. The first version assumed you would type the whole dialogue yourself, and that once a video was voiced you were done with it. Neither turned out to be true. Most people wanted the AI to write the first draft, and almost everyone wanted to fix one line without recording the whole video again. This post explains what changed, how it works underneath, and what I added in the weeks after.",
    takeaways: [
      "Write with AI now starts from the voice language, and lines written in the wrong script are flagged before anything is recorded.",
      "A Check the script step means nothing is voiced until you confirm it.",
      "Click any clip on the timeline to edit it. Only the lines you change are recorded again.",
      "Your own background video and music stay in your browser and are never uploaded.",
    ],
    content: [
      {
        heading: "What was wrong with the first version",
        paragraphs: [
          "Video Maker turns a short dialogue into a talking cartoon video. The voices come from Google Gemini, using the visitor's own free API key, straight from the browser. That key has a daily limit, and the first version spent it carelessly. If you changed one word in line seven, the whole script was recorded again.",
          "The other problem was language. Many people make Tamil and Tanglish Shorts. When they asked an AI for a Tamil script, it often came back in English letters, or half in one script and half in another. The voice then read it with the wrong accent, and the mistake only showed up after the voices were already made.",
        ],
      },
      {
        heading: "Voice language first, then the script",
        image: "/images/screens/videomaker-2.jpg",
        paragraphs: [
          "Write with AI now begins by asking which language the video should speak. There are six choices in the code: Tamil, Tanglish, English, Telugu, Hindi and Hinglish. The prompt that goes to Gemini is built around that choice, and it asks the AI to give each character a role that fits the story, so the cast talks the way family members or friends actually would.",
          "When the reply comes back, every line is checked against the chosen language. This is a check of the letters, not the grammar: a Tamil video expects Tamil script, a Tanglish video expects Latin letters. Any line that fails is marked, and Fix with Gemini rewrites just those lines. The text streams in as it is written, a model that stays silent is dropped in favour of the next one, and you can stop it at any time.",
          "If you do not have a Gemini key, you can copy the exact prompt into any other AI chat and paste the answer back. The paste is cleaned up for you, so stray headings and formatting do not end up as dialogue.",
        ],
      },
      {
        heading: "Nothing is recorded until you confirm",
        paragraphs: [
          "The new Check the script step sits between writing and recording. It shows the title, every line and which character plays whom. You can edit anything, ask for a new draft, or press Make it with voice when it reads well.",
          "I added this because recording is the expensive part. Reading a script takes ten seconds, and catching a wrong name or an awkward line there saves a slice of the free voice limit. It also changes how the tool feels: the AI suggests, and you decide.",
        ],
      },
      {
        heading: "Timeline editing and per-line voices",
        paragraphs: [
          "Every line is now a clip on the timeline. Click one to change the words, the speaker, the mood, the subtitle or the pause before it. You can also move, duplicate and delete lines. There are eight moods in the engine, from happy and shocked to deadpan and sleepy, and each one changes how the character acts on screen.",
          "Under the hood, Gemini records up to two speakers in one request, as long as the run is at most six lines and about 700 letters. Video Maker then cuts that audio back into single lines at the pauses. Each finished line is stored in your browser's IndexedDB, keyed to its exact words and voice. Edit one line and only that line is sent to Gemini again. The rest come from storage, even after you reload the page.",
        ],
      },
      {
        heading: "Your own background video and music",
        paragraphs: [
          "Scene, then Video lets you use your own clip as the background, with its own sound and a start point you choose. Audio, then Add your own music lets you pick a track and where it starts, and the music can get quieter automatically while someone is speaking.",
          "Both files stay in the browser. They are read locally and drawn into each frame of the export, so a private family clip never leaves your device. The cost is that they live only in that browser: open the project on another computer and you will need to add them again.",
        ],
      },
      {
        heading: "Inside UTubeFlow, and what came after",
        paragraphs: [
          "Video Maker also runs inside UTubeFlow, my free YouTube scheduler. In this update it started following UTubeFlow's light or dark theme and filling the screen like an app, without the page scrolling underneath it. A finished video goes straight to Ready to Post.",
          "Two more changes followed. On November 29 the home page got voice previews in several languages and a pure black night theme. On December 5 I added a create page that makes a video from a simple popup without opening the full editor: write or generate a script, connect Gemini, pick the cast and the look, and render. When the MP4 is ready it can be handed to UTubeFlow in a linked tab, with a one-tap fallback if the browser blocks it.",
          "What I learned is that a creative tool has to respect the user's limits as much as its own features. The free voice quota is small, so the most useful work in this update was not a new effect but making sure nothing is recorded twice. The parts I still want to improve are the language check, which only looks at letters and cannot tell a natural sentence from a stiff one, and the fact that everything depends on Gemini's free tier, which Google can change at any time.",
        ],
      },
    ],
  },
  {
    slug: "introducing-video-maker",
    title: "Introducing Video Maker: Script to Talking Cartoon Video, Free",
    excerpt:
      "Type a dialogue and 66 cartoon characters act it out with AI voices, lip sync, captions and music. Tamil, Hindi, Telugu and English. No watermark.",
    category: "Announcements",
    readingTime: "",
    author: "Gowtham",
    published: "Nov 12, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-orange-500 to-amber-500",
    icon: "sparkles",
    featured: true,
    image: "/images/screens/videomaker-1.jpg",
    intro:
      "Video Maker turns writing into video. You type a short conversation, one line per turn, and cartoon characters act it out with AI voices, mouths that move with the sound, word-by-word captions and background music. I built it because a lot of good Tamil comedy ideas never become Shorts: the writing is the easy part, and the animation is where people give up. This post covers what it does, how it works inside the browser, and the trade-offs I chose.",
    takeaways: [
      "66 characters in two drawing styles, 30 voices and 20 backgrounds, all in the browser.",
      "Voices come from Google Gemini through your own free API key. There is no CodeLove server in the middle.",
      "Lip sync is worked out from the real recorded sound, not guessed from the text.",
      "Export as MP4 from 720p up to 4K in 9:16, 16:9 or 1:1, with no watermark.",
    ],
    content: [
      {
        heading: "Why I built it",
        image: "/images/screens/videomaker-1.jpg",
        paragraphs: [
          "Short dialogue skits work well on Shorts and Reels. Two characters, a setup and a punchline. But making one usually means learning an animation tool, recording your own voice for every character, or paying for an AI video service that charges per minute and stamps its logo on the result.",
          "I wanted the only skill needed to be typing. If you can write a funny two-person conversation in Tamil, Tanglish, Hindi, Telugu or English, you should be able to post it as a video the same day, for free.",
        ],
      },
      {
        heading: "How a script becomes a scene",
        paragraphs: [
          "The script format is simple. Each line looks like Name (mood): the words, with an optional subtitle after a bar, and a line such as [bg: park] changes the background. A video can have up to 40 lines. The parser matches names to the cast, so the same character keeps the same look and voice all the way through.",
          "Every frame is drawn in code on an HTML canvas at 30 frames per second. The characters are not images or video clips. They are shapes drawn on the fly, which is why they can react, point, face-palm or change mood on any line. There are two styles: Classic, with 42 characters, and Slim, with 24. There are 20 backgrounds, and the last line lands as a punchline with a small camera push and reactions from the others.",
          "There is also a Text-only mode that drops the characters and shows big captions on a plain screen. It suits facts, quotes and short stories where a cartoon would get in the way.",
        ],
      },
      {
        heading: "Voices from your own Gemini key",
        paragraphs: [
          "The voices use Google Gemini text-to-speech, and there are 30 voices to choose from. Your API key is stored on your device and the browser talks to Google directly. I chose this because it keeps the site a plain static page with no server bill, and because it means I never see your key or your scripts.",
          "To make a free key go further, Video Maker records up to two speakers in a single request and then cuts the audio back into separate lines at the pauses. If you add more than one key, it builds a pool of every key and every Gemini voice model and switches automatically when one hits a limit. A per-minute limit gets a short rest. A daily limit is skipped until it resets.",
          "The honest downside is that you need a key at all. Getting one from Google AI Studio takes a couple of minutes, but it is a step many people have never done, and the free limits belong to Google, not to me.",
        ],
      },
      {
        heading: "Lip sync from the real sound",
        paragraphs: [
          "Once a line is recorded, Video Maker measures it in tiny slices. How loud each slice is decides how far the mouth opens. How bright the sound is, measured by how often the wave crosses zero, decides how wide the mouth is. Hissy sounds like ee and s come out wide, and round sounds like oo and m come out narrow.",
          "This is far simpler than real phoneme matching, but it follows the actual voice, pauses included, so a character never keeps talking after the sound has stopped. The captions are timed from the same audio, so they pop in word by word as the line is spoken.",
        ],
      },
      {
        heading: "Export in the browser",
        paragraphs: [
          "When you press export, the frames are encoded with the browser's WebCodecs API and packed into an MP4 file in the page itself. You can pick 720p, 1080p, 1440p or 2160p, in 9:16 for Shorts and Reels, 16:9 for YouTube or 1:1 for posts. Browsers without WebCodecs fall back to the older MediaRecorder API.",
          "One bug taught me a lot. Some graphics card encoders simply stop accepting frames on large videos. Video Maker now notices when the encoder stalls and starts again on the software encoder, which is slower but finishes. Render time depends on your device. A phone will take longer than a laptop, and 4K takes longer than 1080p.",
        ],
      },
      {
        heading: "Made for Shorts, and what changed since",
        paragraphs: [
          "Video Maker connects to UTubeFlow, my free YouTube scheduler. A finished video can be sent straight to its Ready to Post list, titled and ready to schedule.",
          "Since launch the tool has grown quickly. On launch day I added the Classic and Slim styles and more characters. On November 13 the editor got a multi-track timeline and Text-only mode. On November 16 came AI scripts with a language check and a confirm step, and per-line editing. In December I added a simpler create page that makes a video from a popup without the full editor.",
          "It is not a replacement for real animation. The characters are simple and the acting is a set of poses and moods. But for a quick skit with a good line, it does the job without a watermark or a subscription. You can try it at videomaker.codelove.in.",
        ],
      },
    ],
  },
  {
    slug: "introducing-video-cut",
    title: "Introducing Video Cut: Split Long Videos into Shorts in Your Browser",
    excerpt:
      "A free video shorts cutter: split a long video into 9:16 Shorts with a blurred background, pick the audio track, add captions, text and music, and download one ZIP. Nothing is uploaded.",
    category: "Announcements",
    readingTime: "",
    author: "Gowtham",
    published: "Nov 5, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-orange-500 to-rose-600",
    icon: "scissors",
    featured: true,
    image: "/images/screens/videocut-1.jpg",
    intro:
      "Cutting a long video into Shorts is one of the most useful things a creator can do with old content, and one of the most boring. You scrub, mark, export, reframe for a phone screen and repeat twenty times. I built Video Cut so that whole job happens in one browser tab, without uploading the video anywhere. It started on November 5 as a simple splitter. A month later it also writes captions and follows the speaker's face. Here is how it works and where it still falls short.",
    takeaways: [
      "Split by equal parts or by Short length, and export every part as one ZIP.",
      "Blur fill, crop or letterbox turns a landscape video into a 9:16 Short.",
      "Pick which audio track to keep from dubbed files with several languages.",
      "Captions and Auto Frame run locally with Whisper and MediaPipe models cached in your browser.",
    ],
    content: [
      {
        heading: "Cutting without a server",
        image: "/images/screens/videocut-2.jpg",
        paragraphs: [
          "Video Cut is a static website. There is no upload step because there is no server to upload to. The cutting is done by ffmpeg compiled to WebAssembly, running inside your browser. You load an MP4, MOV, MKV or WebM file, choose equal parts or Shorts of a set length, and every clip is produced on your own machine.",
          "When the only change is a cut, Video Cut copies the video stream as it is instead of re-encoding it. That is why Original mode finishes in seconds and loses no quality. When you change the frame, add text or blur the background, every frame has to be redrawn and encoded again, which takes real time on a slow computer.",
          "One small lesson: some WebM and MKV files carry no duration in their header. Video Cut works around it by seeking far past the end, which forces the browser to find out how long the video really is.",
        ],
      },
      {
        heading: "Framing a wide video for a tall screen",
        paragraphs: [
          "Most long videos are 16:9, and Shorts are 9:16. Video Cut offers several ways to fit one into the other. Blur fill places a large, blurred and darkened copy behind the sharp original, which is the look most people expect on Shorts. Crop fills the whole screen and lets you slide the centre left or right. Letterbox keeps the full picture with plain bars. You can also keep the original ratio.",
          "The blur is drawn on a quarter-size copy of each frame and then scaled up. It looks the same to the eye but renders several times faster, which matters when you export twenty clips at once.",
        ],
      },
      {
        heading: "Choosing the audio language",
        paragraphs: [
          "Many dubbed films and shows come as one file with several audio tracks, for example Tamil, Hindi, Telugu and English. Video Cut reads the list of tracks, cleans up their labels and lets you pick the one to keep. Only that track goes into the exported clips, so a Tamil Short never plays the English audio by mistake.",
        ],
      },
      {
        heading: "Captions and Auto Frame",
        paragraphs: [
          "In early December I added the features people asked for most. Captions are written by Whisper speech recognition, running in the browser through the Transformers.js library. The model is downloaded from Hugging Face the first time and then cached by the browser, so later runs start faster. For Tamil, Video Cut can use a Whisper model fine-tuned on Tamil or the larger Whisper large-v3-turbo. There are caption presets and font choices, and a Tanglish option that writes Tamil speech in English letters.",
          "Tamil captions needed real work. Letters went missing when fonts had not loaded yet, some output contained broken bytes, and Tamil sometimes came back written in another Indian script. The December 5 update waits for fonts, cleans the text and converts those lines back to Tamil. For songs and lyrics, where Whisper struggles, you can optionally use your own Gemini key instead.",
          "Auto Frame uses MediaPipe's BlazeFace face detector to find the speaker and move the 9:16 frame with them, so a person on the left side of a wide shot stays on screen. The clip finder that suggests the best moments is not a large AI model judging your content. It scores parts of the video by voice energy, how fast people are talking, questions and certain hook words, then cuts on sentence boundaries. It is fast and private, but it can miss a moment that is funny for reasons sound alone cannot show.",
        ],
      },
      {
        heading: "Straight to YouTube scheduling",
        paragraphs: [
          "Video Cut connects to UTubeFlow. One click sends every clip, already titled, into UTubeFlow's upload list, where it can be scheduled one per day. Inside UTubeFlow, Video Cut opens as an embedded studio, so you can cut and schedule without switching sites. Clips can also carry their own titles and descriptions, and the newer version suggests tags and hashtags from the captions.",
        ],
      },
      {
        heading: "Limits and what I learned",
        paragraphs: [
          "Doing everything in the browser has clear costs. The speech models are large downloads the first time. Long videos need plenty of memory, and a low-end phone may struggle with a full-length film. Re-encoded exports are slower than a desktop editor with full hardware access. Caption accuracy for fast Tamil speech and songs is better than it was, but it is not perfect, so I added an inline editor to fix lines by hand.",
          "The thing I learned is that progress bars matter more than I thought. An early version had a bar that jumped backwards when one stage finished and the next began, and people assumed it had crashed. It now moves forward only, weighted by how much work each stage really is. You can try Video Cut at videocut.codelove.in.",
        ],
      },
    ],
  },
  {
    slug: "introducing-utubeflow",
    title: "Introducing UTubeFlow: Free YouTube Automation",
    excerpt:
      "Bulk upload and schedule YouTube videos and Shorts, and let Autopilot publish them on time, even with your PC switched off. No paid plans.",
    category: "Announcements",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 20, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-red-500 to-rose-600",
    icon: "youtube",
    featured: false,
    image: "/images/screens/utubeflow-1.jpg",
    intro:
      "Scheduling tools for YouTube usually cost a monthly fee, and YouTube Studio makes you schedule videos one at a time. I wanted something in between: add a folder of Shorts, give each one a time slot, close the laptop and let them go out on schedule. UTubeFlow does that for free, because it runs on tools Google already gives every account. This post explains how it is put together, what it honestly cannot do, and how it changed after launch.",
    takeaways: [
      "UTubeFlow is a control panel. Your videos and tokens stay in your own Google account.",
      "Autopilot is a small Apps Script in your account that uploads due videos every 30 minutes, even with your PC off.",
      "Daily time slots fill themselves: each new video takes the next free slot.",
      "YouTube's free API quota allows about six uploads a day per Google Cloud project, and UTubeFlow respects that.",
    ],
    content: [
      {
        heading: "How it stays free",
        image: "/images/screens/utubeflow-3.jpg",
        paragraphs: [
          "UTubeFlow is a front-end app hosted as a static site. My Firebase project handles only the Google sign-in and a few small documents: your settings and the list of videos. It never holds video files or YouTube tokens.",
          "Each user connects their own Google Cloud project with their own OAuth client. That sounds like extra work, and it is, but it is also the reason the tool can be free. Every upload uses your project's YouTube quota, not a shared one that I would have to pay for or ration. When you upload directly from the browser, the file goes from your computer to YouTube, and scheduling uses YouTube's own publish time setting.",
        ],
      },
      {
        heading: "Autopilot: uploads with your PC switched off",
        paragraphs: [
          "Direct uploads need the browser tab to stay open. Autopilot removes that need. When you turn it on, UTubeFlow creates three things in your Google account through the Apps Script API: a Drive folder for the video files, a queue sheet, and a script attached to that sheet. You never have to open any of them.",
          "Every 30 minutes the script reads the queue and picks the videos whose publish time is within the next 26 hours. It copies each one from Drive to YouTube in 16 MB pieces as a private video with a publish time, and YouTube makes it public at the exact minute. Apps Script stops any run at six minutes, so the script gives itself four and a half and continues on the next run if a file is large. If a video is due in less than ten minutes, it is published right away instead.",
          "One tricky case was a browser upload that stops halfway because the tab was closed. Autopilot leaves rows the browser is still uploading alone, and only takes one over after two hours of silence. That rule exists to avoid the worst bug a scheduler can have: the same video uploaded twice.",
        ],
      },
      {
        heading: "Time slots and bulk uploads",
        paragraphs: [
          "You set the times of day you like to publish, for example 9:00 and 18:00. When you add a batch of videos, each one takes the next free slot, looking up to 90 days ahead and keeping at least 15 minutes of lead time so the upload can finish. Titles come from the file names and can be edited in a list before anything is sent.",
          "A health check tests YouTube, Drive and Autopilot with one button and tells you in plain words what to fix. Most problems turn out to be a missing permission or a test user that was not added in Google Cloud.",
        ],
      },
      {
        heading: "The honest limits",
        paragraphs: [
          "YouTube gives each project 10,000 API units a day, and one upload costs 1,600. That works out to about six uploads a day. Autopilot counts its own uploads per Pacific-time day, stops at its daily limit, and tries again after the quota resets. If you need more, the answer is a quota increase from Google, not a cleverer app.",
          "Setup is the price of free. You create a Google Cloud project, an OAuth client and a test user, and I wrote a click-by-click guide with videos in English and Tamil for that. YouTube may also lock videos uploaded by projects that have not passed its API audit as private, and the guide points to Google's audit form. The browser sign-in token lasts about an hour, though Autopilot keeps working without it.",
        ],
      },
      {
        heading: "What changed after launch",
        paragraphs: [
          "The first version went live on October 20. The day after, I added a creator chat and a public channels page. On November 6 I removed the chat and the admin messages again. It was more to moderate than it was worth, and it pulled the product away from its one job.",
          "The bigger changes were studios. On November 6 Video Cut opened inside the Upload page, so a long video could be cut into Shorts and queued in one place. On November 10 came a Ready to Post page with a bulk editor for titles and descriptions. On November 13 Video Maker joined it. On November 19 I added Clip Studio inside Ready to Post: trim, split and join clips, change the frame, add timed text and adjust the voice, with the final MP4 made in the browser using WebCodecs.",
        ],
      },
      {
        heading: "What I learned",
        paragraphs: [
          "Building on someone else's free tier forces honesty. I cannot promise a hundred uploads a day because Google does not give them, so UTubeFlow shows a local estimate of the quota used today and explains the limit instead of hiding it.",
          "The design choice I am happiest with is that there is nothing of yours on my side to lose. If UTubeFlow disappeared tomorrow, your videos would still be in your Drive and your queue would still be a sheet you own. You can start at utubeflow.codelove.in.",
        ],
      },
    ],
  },
  {
    slug: "introducing-javaplay",
    title: "Introducing JavaPlay: Old Java Phone Games, Back in Your Hand",
    excerpt:
      "A J2ME emulator written from scratch: play .jar games in your browser, in a 245 KB Android app or on Windows, with a real phone keypad.",
    category: "Announcements",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 20, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-emerald-500 to-teal-600",
    icon: "smartphone",
    featured: false,
    image: "/images/screens/javaplay-1.jpg",
    intro:
      "Many of us played our first mobile games on a keypad phone. Those games were small Java programs, packed as .jar files, written for a standard called J2ME. Modern phones cannot run them. JavaPlay can. I wrote its engine from scratch in JavaScript, so the same code runs in a browser tab, inside a tiny Android app and in a Windows app. This post explains how the engine works, the problems that took the longest, and what still does not run.",
    takeaways: [
      "A Java bytecode virtual machine plus MIDP 2.0 and the Nokia UI API, about 5,600 lines of JavaScript.",
      "One engine, three shells: the website, a 245 KB Android app and a Windows desktop app.",
      "It detects each game's screen size, orientation and touch support on its own.",
      "163 openly licensed games in the free library, or open a .jar you already own.",
    ],
    content: [
      {
        heading: "Why write an emulator from scratch",
        image: "/images/screens/javaplay-2.jpg",
        paragraphs: [
          "I wanted something you could open in a browser tab, with no Java installed and nothing to configure. That meant the virtual machine itself had to be JavaScript. Writing it myself also meant I understood every part, which turned out to matter, because most of the work was not the VM but the many small ways real games bend the rules.",
          "The engine does not use code from any other emulator. It is twelve files and roughly 5,600 lines. The first working version was committed on October 20 under the name KeyPlay, and the Android app at that point was 168 KB.",
        ],
      },
      {
        heading: "What is inside the engine",
        paragraphs: [
          "At the bottom are a DEFLATE decoder and a JAR reader, plus a small PNG decoder, because games load their images from inside the .jar. Above that is a class file parser and a bytecode interpreter that handles all the opcodes, exceptions, monitors and green threads. Java games expect several threads at once, and green threads let one JavaScript thread take turns running them.",
          "On top of the VM sit the libraries games call: the CLDC 1.1 basics such as strings, collections and streams; MIDP 2.0 screens, canvases, graphics, fonts, forms and lists; the game API with sprites, tiled layers and layer managers; record stores for saves; the media players; and Nokia's UI API, which many older games depend on. Sound is rebuilt with the Web Audio API, including a small MIDI synthesizer, tone sequences and Nokia ringtone formats.",
          "To check the VM, I compile a test program and compare its output with a real Java virtual machine. There is also a headless runner that boots a game without a screen, and a browser test that presses keys and takes screenshots.",
        ],
      },
      {
        heading: "Guessing the right screen",
        paragraphs: [
          "Keypad phones had many screen sizes, and a game made for one looks broken on another. JavaPlay tries several clues in order. First it reads the size keys some games put in their manifest. Then it looks for a size in the file name or the game's name. If that fails, it opens the game's images and scores them against seventeen common phone resolutions, because a full-screen splash image usually gives the size away.",
          "Orientation and touch were harder. Some games were made sideways, some only for touch phones, and some Gameloft landscape builds need to be turned 270 degrees. Version 2.6.2 taught the engine to run 480 by 800 touch games at full size with their own on-screen pad. Each fix came from one specific game that did not work, which is how most emulator work goes.",
        ],
      },
      {
        heading: "One engine, three apps",
        paragraphs: [
          "The website at javaplay.codelove.in runs the engine directly. The Android app is a small native shell that copies the same web files into the APK and shows them in a WebView. Because the engine is plain JavaScript, the APK is only 245 KB today. It checks a version file on the website and can download and install updates itself.",
          "On November 10 I added a Windows app built with Electron. It is much larger, about 90 MB, because Electron ships its own browser. In return it can open .jar files when you double-click them, browse game sites inside the app, map a keyboard or gamepad, and save gameplay recordings to your Videos folder.",
          "All three show a phone keypad below the game: two soft keys, a D-pad, and the number keys 0 to 9. On a wide screen the controls split to the sides so the game screen can be bigger. Keypad themes, control sizes and key remapping are in the menu.",
        ],
      },
      {
        heading: "Free games, or your own",
        paragraphs: [
          "JavaPlay does not ship any commercial games. The free library has 163 games released under open licences. Most are MIT (100 games) or GPL-2.0 (47), with a few under BSD, GPL-3.0, Apache and other licences. Each entry lists its author, licence and source link.",
          "You can also open any .jar file you already have. The Android and Windows apps include links to sites that host old Java games. Please only play games you have the right to use.",
        ],
      },
      {
        heading: "What does not work yet",
        paragraphs: [
          "Not every Java game runs. The engine covers MIDP 2.0 and the Nokia UI API, which is what most 2D games use. Games built on the 3D graphics API for J2ME, or on extras that only certain phones had, will not start. Some games run but draw something slightly wrong, and I fix those one at a time as I find them.",
          "What I learned is that compatibility is a long tail. Most simple games ran early on. Many of the games after that taught me something new about how a particular phone behaved twenty years ago. If a game you care about does not run, that is useful to hear about, because it usually points to a missing piece that other games need too.",
        ],
      },
    ],
  },
  {
    slug: "fourteen-free-3d-games",
    title: "14 Free 3D Games, Built Entirely from Our Model Library",
    excerpt:
      "Racing, skating, tower defense, stealth, rhythm and a Tamil horror puzzle, all free in the browser and all made from free CodeLove 3D models.",
    category: "Announcements",
    readingTime: "",
    author: "Gowtham",
    published: "Nov 1, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-amber-500 to-orange-600",
    icon: "play",
    featured: false,
    image: "/images/screens/games-1.jpg",
    intro:
      "The 3D Models library started as a place to download free assets. Then I gave myself a test: how many good games can I make using only those models? The answer, as of December 2026, is fourteen finished games you can play right now at games.codelove.in, in the browser, on a computer or a phone, with no download and no sign-up. This post goes through what they are, the shared engine underneath them, and what I learned making them run well on cheap phones.",
    takeaways: [
      "14 playable games across 14 genres, from kart racing to a Tamil horror puzzle.",
      "Every game loads its 3D models from the CodeLove library. The site ships 978 model files.",
      "A shared toolkit handles loading, sound, music, shortcuts and phone-friendly resolution.",
      "Patti Veedu and Kingdom Clash also have free Android apps.",
    ],
    content: [
      {
        heading: "The line-up",
        image: "/images/screens/games-3.jpg",
        paragraphs: [
          "Turbo Karts is a kart racer with nine circuits in three cups, drift mini-turbos, a shop, and online races of up to six players. Skate Rush is an endless runner through city traffic. Saucer Siege is tower defense with medieval towers against flying saucers. Cannon Cove is an open sea with ten trading ports, twelve ships and online battles with friends.",
          "Crypt Knight is an action roguelite with five worlds and 50 stages. Order Up! is a burger-cooking time-management game. Hex Haven is a calm puzzle about laying hex tiles. Sky Hop is a platformer across floating islands. Siege Smash is a trebuchet physics puzzle. Beat Street is a rhythm game. Putt Paradise is nine holes of mini golf.",
          "Kingdom Clash is the biggest: a base-building strategy game with a Town Hall, troops, heroes and spells, online raids against rival villages and a 100-stage campaign. Night Heist is a stealth game with 40 heists across five districts, finished and released on November 14. Patti Veedu is a first-person Tamil horror puzzle set in a Chettinad mansion, where you survive five nights and listen for Paatti's anklet bells. It plays in Tamil or English.",
        ],
      },
      {
        heading: "One library, one toolkit",
        paragraphs: [
          "Each game describes itself in a small manifest file: its title, genre, controls, tips for keyboard and touch, and the exact list of library models it loads. The site reads those manifests to build each game's page, so the page always lists the real models a game uses.",
          "The games share a toolkit. Models stream in a few at a time with a progress bar that counts real bytes. One Web Audio graph handles music and sound effects. Music is made by a small step sequencer with synthesized instruments, so most games ship no audio files at all. Kingdom Clash is the exception and uses recorded tracks by Kevin MacLeod under a CC BY licence, credited in its settings. Every game supports the same shortcuts: Esc or P to pause, M for music, N for sound effects, H for help and F for full screen.",
          "Patti Veedu is the one game that does not follow the shared structure. It started as a separate project with its own engine and menus. The site frames it full screen, and its yard trees, plants, rocks and lanterns come from the library.",
        ],
      },
      {
        heading: "Making 3D run on cheap phones",
        paragraphs: [
          "The hardest problem was not gameplay but sharpness. Phones have very dense screens. Render at full density and a cheaper phone stutters. Render low and the game looks soft. On November 14 I added an adaptive resolution helper. A game starts at a safe level, climbs toward the screen's own sharpness while frames stay smooth, and steps down as soon as they do not. A level that proved too slow is never tried again, so the picture does not flicker back and forth.",
          "Touch controls were the other half. Each game lists touch versions of its controls, and phones see on-screen buttons instead of keyboard shortcuts. Several games have a separate layout for landscape phones.",
        ],
      },
      {
        heading: "Testing a stealth game properly",
        paragraphs: [
          "Night Heist taught me to test levels with code. Its heist logic lives in a pure simulation file with no graphics, and a solver plays every heist. A script proves that all 40 can be finished with three stars, then drives the real game in Chrome to check retry, pause, the shop, saves and phone layouts. Without that, a single impossible level could have slipped through.",
        ],
      },
      {
        heading: "Apps, Playables and other builds",
        paragraphs: [
          "Two games have free Android apps you can download from their pages: Patti Veedu, about 4.7 MB, and Kingdom Clash, about 32 MB. Both need Android 7.0 or newer.",
          "Six games also build as stand-alone bundles for YouTube Playables: Skate Rush, Sky Hop, Crypt Knight, Cannon Cove, Turbo Karts and Patti Veedu. Those builds follow YouTube's rules: progress goes to YouTube's cloud save, pause and mute come only from YouTube, and there are no links out. I also made a stand-alone build of Night Heist for a game portal, which I am still polishing.",
        ],
      },
      {
        heading: "What I learned, and what's next",
        paragraphs: [
          "Working from a fixed library is a useful limit. I could not model a missing prop, so I designed around what existed, and that pushed some games in directions I would not have chosen otherwise. It also kept the games honest about their sources: every model a game loads is copied from the library project by a sync script, and each game's page lists the collections it came from.",
          "A few more games are partly built. I used to list them as coming soon, but an empty placeholder page is not useful to anyone, so they are now hidden from search and only appear once they are playable. The fourteen above are the real count. You can play them at games.codelove.in.",
        ],
      },
    ],
  },
  {
    slug: "introducing-3d-models",
    title: "Introducing 3D Models: A Free GLB Library",
    excerpt:
      "A CodeLove product with more than 8,700 free 3D models you can preview in the browser and download as single GLB files, with the licence shown on every model.",
    category: "Announcements",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 10, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-indigo-500 to-violet-600",
    icon: "box",
    featured: true,
    image: "/images/screens/models-1.jpg",
    intro:
      "3D Models is a different kind of CodeLove product. It is not a tool that changes your files but a library: free 3D assets you can inspect in your browser and download for your own games, apps, videos and renders. I did not make the models. They come from creators who released them under open licences. What I built is the way to find them, preview them, download them cleanly, and know exactly what you are allowed to do with them.",
    takeaways: [
      "8,715 models: 140 rigged Microsoft Rocketbox characters and animals, plus 8,575 from open libraries.",
      "Nearly all are CC0 or public domain. The licence is shown on every page and written into every file.",
      "Each model is one GLB file with its textures inside. Whole collections download as a zip.",
      "A scene builder and a GLB viewer run entirely in the browser.",
    ],
    content: [
      {
        heading: "What is in the library",
        image: "/images/screens/models-1.jpg",
        paragraphs: [
          "The library holds 8,715 models. 140 of them come from the Microsoft Rocketbox Avatar Library, released under the MIT licence: 115 rigged humans and 25 animals, with 20 animation clips that play on the characters. The other 8,575 come from open sources: Kenney's low-poly kits, KayKit, Polygonal Mind, NASA's 3D resources and, since December 7, 1,935 models from 46 Quaternius packs.",
          "By count, the biggest categories are props (2,625), buildings (2,236), space (885) and nature (864), followed by vehicles, food, furniture, characters, weapons and animals. They are grouped into more than 130 collections, so you can browse a whole matching kit instead of hunting for pieces that do not fit together.",
        ],
      },
      {
        heading: "Licences in plain sight",
        paragraphs: [
          "Of the 8,575 library models, 8,315 are CC0 and 244 are public domain, which means you can use them for anything, including commercial work, with no credit required. A handful use licences that ask for a credit or forbid changes, and their pages say so clearly.",
          "I went one step further than a licence page. When you download a single GLB, the licence and credit are written into the file itself, inside the glTF asset block. If the file gets separated from its download page years later, the notice is still inside it.",
          "Curation also means removing things. On December 7 I removed a category of fan-made models based on characters from a commercial game, because I could not be confident about their rights. A free library is only useful if you can trust what is in it.",
        ],
      },
      {
        heading: "Preview, download, build",
        paragraphs: [
          "Every model has its own page with a live 3D preview built on three.js and React Three Fiber, plus the triangle count, file size and licence. Rigged characters can play the animation clips, and a colour editor lets you recolour a model before downloading.",
          "Downloads come in two forms. Model only gives you the single GLB file. Complete pack gives you a zip with the model, every animation clip for Rocketbox characters, the licence, an attribution file and a readme. Whole collections are available as packs too. The zips are built in your browser with the fflate library, so the server stores each model only once.",
          "The scene builder lets you place models together, copy, scatter and arrange them, add lights and animation, and export the result as one GLB, a zip or a PNG. It also has an AI scene option that uses your own Gemini key to build or edit a scene from a prompt. The viewer opens your own GLB files for a quick look, and those files never leave your browser.",
        ],
      },
      {
        heading: "Hosting thousands of files cheaply",
        paragraphs: [
          "The site first ran on Firebase App Hosting, and the bills taught me something. Next.js was serving the model files with no cache time, so every request for a model or thumbnail went all the way to the server instead of the CDN. On October 17 I added long cache headers, and on October 18 I moved the whole site to GitHub Pages as a static export.",
          "GitHub Pages has a size limit of about 1 GB per site, and the library is bigger than that. So the export is split across three repositories, one for the main pages, one for the library files and one for the model pages, pushed in small batches. That limit shapes real decisions. I wrote support for another large model source but left it switched off, because it would not fit, and I trimmed the structured data on model pages to keep the model repository under the limit.",
          "The gallery is built to stay light. The first page of 30 cards is rendered ahead of time, and each Load more fetches only the next small page of results instead of the whole catalogue.",
        ],
      },
      {
        heading: "What the library is for, and what's next",
        paragraphs: [
          "The library is also the base of my own work. The fourteen browser games at games.codelove.in are built from these models, and the games site copies every model it needs straight from this project, so the games and the library always use the same files.",
          "There are limits. Most models are stylised and low-poly, which suits games and quick scenes but not photo-real work. Quality varies between sources, and some older models have texture quirks after conversion. I add new sources only when their licences are clear and the files fit. You can browse it all at models.codelove.in.",
        ],
      },
    ],
  },
  {
    slug: "video-to-frame-is-now-video-to-images",
    title: "Video to Frame Is Now Video to Images",
    excerpt:
      "My frame extractor has grown into a set of eight video and image tools, all running in your browser. Here is how each one works and where it falls short.",
    category: "Updates",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 10, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-fuchsia-500 to-rose-600",
    icon: "film",
    featured: false,
    image: "/images/screens/videotoimages-1.jpg",
    intro:
      "Video to Frame started in June 2026 as one tool with one job: pull still images out of a video. People kept asking for the next step, such as saving the audio, shrinking the file or cropping it for a phone screen, so the product grew to eight tools and took a new name to match: Video to Images. This post explains how each tool works under the hood, why everything runs in your browser, and the limits that come with that choice.",
    takeaways: [
      "Eight tools: Video to Frame, Video to MP3, Video Compressor, Video Crop, Video Resize, Image Compressor, Image Crop and Image Resize.",
      "Your video or image is processed on your own device and never uploaded.",
      "Video tools use ffmpeg compiled to WebAssembly. Image tools use the browser's canvas.",
      "No account and no watermark, but large files are limited by your device's memory.",
    ],
    content: [
      {
        heading: "How Video to Frame works",
        image: "/images/screens/videotoimages-1.jpg",
        paragraphs: [
          "Video to Frame loads your video into a hidden video player in the page. It then jumps to each moment in turn, waits for the browser to show that frame, draws it onto a hidden canvas and saves it as an image. You choose how many frames per second to take, 10, 30 or 60, and the format: JPEG, PNG or WebP. When it finishes, every frame is packed into one ZIP file, numbered in order.",
          "This approach is simple and works in every modern browser without extra downloads. The cost is memory. Each frame is kept in the page until you download the ZIP, and a one-minute clip at 30 frames per second is 1,800 images. On a long video, pick 10 frames per second or trim the clip first. For a single thumbnail, a short clip is all you need.",
        ],
      },
      {
        heading: "The video tools",
        paragraphs: [
          "The other four video tools use ffmpeg, the standard open-source video program, compiled to WebAssembly so it runs inside the browser. The ffmpeg engine itself is downloaded once from a public CDN the first time you use one of these tools. That download is the program, not your video. Your file is read straight from your disk into the page.",
          "Video to MP3 drops the picture and saves the audio at 128, 192 or 320 kbps. Video Compressor re-encodes the video with the H.264 codec at a quality level you set between 20 and 35, starting at 28, which is a good balance for web video. Lower numbers keep more detail, and higher numbers make smaller files.",
          "Video Resize scales a clip to 1080p, 720p, 480p or 360p while keeping its shape, and makes sure the width is an even number, because the H.264 encoder refuses odd sizes. Video Crop lets you draw a box with a fixed 1:1, 16:9 or 9:16 shape, or freehand, and then cuts the video to that box.",
        ],
      },
      {
        heading: "The image tools",
        paragraphs: [
          "The three image tools do not need ffmpeg. They use the canvas built into every browser. Image Compressor redraws your picture and saves it as a JPEG at the quality you choose, starting at 70 percent. Because it always outputs JPEG, transparent areas in a PNG become solid. If you need to keep transparency, use Image Resize instead.",
          "Image Resize has quick presets for common sizes and a quality slider. When the source is a PNG, it saves as WebP so that the quality setting can shrink the file while keeping transparency. Image Crop uses a draggable crop box and high-quality smoothing when it draws the result.",
        ],
      },
      {
        heading: "Why local-first, and what it costs",
        paragraphs: [
          "I chose to process everything on your device for two reasons. The first is privacy: a family video or a work screenshot should not have to travel to a stranger's server to be cropped. The second is that it keeps the site a simple static page with no processing servers to pay for, which is why it can stay free with no upload limits.",
          "There are real costs. The browser version of ffmpeg used here is single-threaded, because the faster multi-threaded version needs special security headers that a simple static host does not send. That makes compression slower than desktop software, sometimes much slower on a long 4K file. Very large files can also run out of memory on phones and low-RAM laptops.",
        ],
      },
      {
        heading: "What I want to improve",
        paragraphs: [
          "Video to Frame is the oldest tool and shows it. It cannot yet pick a start and end time, so you have to trim the video elsewhere first, and it holds every frame in memory instead of writing them out as it goes. Those are the two things I most want to change.",
          "Each video tool also loads its own copy of the ffmpeg engine, so switching from one to another means loading it again. Sharing one copy across the site would make switching faster. If you bookmarked the old frame extractor, Video to Frame is still the first tool in the list at videotoimages.codelove.in.",
        ],
      },
    ],
  },
  {
    slug: "video-to-gif-is-a-full-gif-toolkit",
    title: "Video to GIF Is Now a Full GIF Toolkit",
    excerpt:
      "Converting a clip is only the first step. Video to GIF now includes tools to crop, resize, compress and convert GIFs back to video, all in your browser.",
    category: "Updates",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 10, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-rose-500 to-pink-600",
    icon: "play",
    featured: false,
    image: "/images/screens/videotogif-1.jpg",
    intro:
      "Making a GIF is rarely one step. You convert the clip, see that the file is too large, crop away the edges, shrink it and try again. Video to GIF launched in July 2026 as a single converter. It now has eight tools that cover that whole loop, all running in your browser with nothing uploaded. This post explains exactly what each tool does, with the real settings from the code, and where the toolkit still has rough edges.",
    takeaways: [
      "Eight tools: Video to GIF, GIF to Video, GIF Resize, GIF Crop, GIF Compressor, Video Crop, Video Resize and Video Compressor.",
      "The converter builds an optimised colour palette for each GIF, which gives much cleaner colours.",
      "GIF to Video turns a heavy GIF into a far lighter MP4.",
      "Everything runs on ffmpeg in your browser. Your files are never uploaded.",
    ],
    content: [
      {
        heading: "One engine for every tool",
        image: "/images/screens/videotogif-1.jpg",
        paragraphs: [
          "Every tool in the toolkit is a small recipe for ffmpeg, the open-source video program, compiled to WebAssembly so it runs inside the page. The engine is loaded once, the first time you need it, and then shared by every tool for the rest of your visit.",
          "I chose the single-threaded build on purpose. The multi-threaded build is faster, but it only works when the server sends special cross-origin isolation headers, and GitHub Pages, where the site is hosted, does not send them. A slower tool that works everywhere beat a faster one that fails silently.",
          "A small detail that makes it feel smoother: if you drop a file on the home page and then open a tool, the file is handed over in memory, so you do not have to pick it again.",
        ],
      },
      {
        heading: "Video to GIF, with real settings",
        paragraphs: [
          "The converter has six settings. Start time and duration choose the part of the video to use, and the tool seeks to the start before decoding, so it does not waste time on the part you skipped. The frame rate goes from 5 to 30 frames per second and starts at 15. Width starts at 480 pixels and can go up to 1920, and the picture is scaled with the high-quality Lanczos filter.",
          "Quality is where most of the difference comes from. A GIF can only hold 256 colours per frame. On High, the tool first studies your clip and builds a palette of the 256 colours that matter most, then maps every frame to that palette with a fine dithering pattern. Small limits the palette to 64 colours for a lighter file. Standard skips the palette step and is faster but blotchier. Finally, you can choose to loop forever or play once.",
        ],
      },
      {
        heading: "GIF to Video, and why it matters",
        paragraphs: [
          "GIF is a format from 1987 and compresses real footage badly. An MP4 of the same clip is usually many times smaller. GIF to Video converts an animated GIF into an MP4 that plays in almost every app. It uses the most compatible pixel format, rounds the size to even numbers because the video encoder requires it, and moves the file index to the front so the video can start playing before it has fully downloaded.",
          "If the place you are posting accepts video, this is often the single best way to make a GIF lighter.",
        ],
      },
      {
        heading: "Cleaning up a GIF",
        paragraphs: [
          "GIF Resize scales a GIF to a new width or height, starting at 320 pixels wide, which suits chat apps. GIF Crop cuts a GIF to a fixed shape such as square, or to a box you draw. Cropping away empty edges often saves more than any compression setting, because the file size grows with every pixel in every frame.",
          "GIF Compressor has three levels. Light keeps 15 frames per second at 90 percent of the width. Balanced drops to 12 frames per second at 75 percent. Strong goes to 10 frames per second at 60 percent. To be honest about how it works, it saves space by lowering frame rate and size, not by rebuilding the colour palette. For the best colour at a small size, convert again from the source video with a smaller width and lower frame rate.",
        ],
      },
      {
        heading: "Three tools for the video before you convert",
        paragraphs: [
          "Sometimes it is easier to fix the source clip first. Video Crop cuts a video to a shape, by default a centred 9:16 for phone screens, or to a box you choose. Video Resize scales a clip to 1080p, 720p, 480p or 360p while keeping its shape. Video Compressor re-encodes with H.264 at one of three quality levels and prepares the file for quick playback on the web.",
          "These are the same jobs my Video to Images site does, built on the same engine, but placed here so you can go from a raw clip to a finished GIF without leaving the page.",
        ],
      },
      {
        heading: "What changed, and what is next",
        paragraphs: [
          "After the toolkit grew, I rewrote every tool page in November with its own guide and accurate settings, so each page says what that tool really does. On December 6 I also removed some placeholder testimonials and statistics from the home page. They were left over from an early template and I could not stand behind them, so the page now shows only facts about the tools.",
          "The main limit is speed and memory. Single-threaded ffmpeg is slower than desktop software, and a long, wide clip can take a while or run out of memory on a phone. The fix is the same advice as for any GIF: keep it short, keep it narrow and keep the frame rate modest. You will find the toolkit at videotogif.codelove.in.",
        ],
      },
    ],
  },
];
