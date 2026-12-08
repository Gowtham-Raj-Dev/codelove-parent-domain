import type { Article } from "./data";

/*
 * Launch / dev-log posts for products that had no post yet.
 * Facts come from each product's own repo (code + git log):
 *  - Audio to Text, audiototext.codelove.in → audiototext-codelove/src/lib/engine/{whisper,gemini,media,indic-text,exporters}.ts
 *  - Audio Translator, audiotranslator.codelove.in → audiotranslator-codelove/src/lib/engine/{tts,tts.worker,media}.ts, components/{Translator,VoicePanel}.tsx
 *  - Noise Remover, noiseremover.codelove.in → noise-remover/README.md, src/lib/{presets,content}.ts, src/lib/audio/*
 *  - Minisites, minisites.codelove.in → minisites-codelove/firestore.rules, src/lib/{site-images,blocks,themes}.ts, components/site/site-view.tsx
 *  - CodeLove Toolkit (ex ILoveConvert), toolkit.codelove.in → i-love-convert/src/lib/site.js, src/data/tools.js, iloveconvert-redirect/index.html
 */

export const launchBlogs: Article[] = [
  {
    slug: "introducing-audio-to-text",
    title: "Introducing Audio to Text: Free Transcripts With Timestamps, in Your Browser",
    excerpt:
      "A free audio and video to text tool that gives you the time of every line. Whisper runs on your own device for free, or you can use Gemini with your own key. Tamil, Tanglish, English and 20 languages.",
    category: "Announcements",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 7, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-blue-600 to-indigo-600",
    icon: "fileText",
    image: "/images/screens/audiototext-1.jpg",
    intro:
      "I built Audio to Text because I kept needing the words out of recordings: voice notes, interview clips and the Tamil voice-overs I write for my YouTube work. Most free transcription sites either stop you after a few minutes, ask you to upload the file to their server, or do a poor job with Tamil and with the way people here really talk, which is Tamil mixed with English. Audio to Text, at audiototext.codelove.in, turns an audio or video file into text with the time of every line. It has two engines: a free one that runs fully inside your browser, and a more accurate one that uses Google Gemini with your own free API key.",
    takeaways: [
      "The free engine runs the Whisper speech model inside your browser. Your file is never uploaded.",
      "The Gemini engine is optional. It uses your own free Google key, kept only in your browser, and sends the audio straight from your browser to Google.",
      "You get timed lines you can search, edit and export as TXT, SRT, VTT, Word or JSON.",
      "Tamil and Tanglish get extra clean-up, because that is where general tools struggle most.",
    ],
    content: [
      {
        heading: "What it does and who it is for",
        paragraphs: [
          "You drop in an audio file or a video. The tool takes out the sound, works out what was said, and shows the text line by line with the time each line starts. Click a line and the player jumps to that moment, so checking and fixing the text is quick. You can search the transcript, edit any line by hand, and download it as plain text, text with times, SRT or VTT subtitles, a Word file or JSON.",
          "The language list has 20 spoken languages plus Auto detect, including English, Hindi, Tamil, Telugu, Malayalam, Kannada, Spanish, Arabic and Japanese. There is also a Tanglish option. It listens for Tamil speech but writes it in English letters, the way most people type Tamil on their phones.",
          "I had a few people in mind: YouTubers who need subtitles, students with recorded lectures, people with interviews to write up, and anyone who gets long voice notes and would rather read them.",
        ],
      },
      {
        heading: "The free engine: Whisper on your own device",
        paragraphs: [
          "The default engine is Whisper, an open speech recognition model from OpenAI, running through transformers.js. It uses WebGPU when your browser supports it and falls back to WebAssembly when it does not. The model downloads once and the browser keeps it, so the next visit starts much faster.",
          "There are two quality settings. Fast uses the base model, about 80 MB. Accurate uses the small model, about 250 MB, and for Tamil it uses Whisper large-v3 turbo, about 560 MB, because the smaller models make too many mistakes in Tamil.",
          "Before transcription the audio is turned into 16 kHz mono, which is what Whisper expects. The browser's own decoder handles most files. For video formats it cannot read, the site loads FFmpeg built for WebAssembly and reads the file from disk instead of copying the whole video into memory. FFmpeg's WebAssembly build can crash on some files, so the tool restarts it and tries again before giving up.",
          "Nothing in this path leaves your device. The trade-off is speed. A recent laptop with WebGPU handles it well. On an older phone, an hour of audio can take a long time, and very long files may run out of memory.",
        ],
      },
      {
        heading: "The Gemini engine: more accurate, with your own key",
        paragraphs: [
          "For mixed speech, noisy audio or when you want speaker labels, the Gemini engine does a much better job. It calls Google's Gemini API directly from your browser with a free API key you create in Google AI Studio. The key is saved only in your browser's local storage. It is not sent to me, and there is no CodeLove server in the middle.",
          "Here is exactly what is sent. The tool decodes your file on your device and cuts the audio into pieces of about one minute, placing each cut in the quietest moment nearby so words are not split. Each piece goes to Google as a WAV clip with written instructions, up to three pieces at a time to stay inside the free per-minute limits. Google sends back the lines with times, and the tool joins them together. For a video, only the audio is sent, never the picture. What Google does with that audio is covered by Google's terms for the Gemini API, which you accept when you create the key.",
          "When you add a key, the tool asks Google which Flash models it can use and tries the newest stable one first. I skip the Pro models on purpose because their free limits are very small. If a model's daily quota runs out partway through, the tool moves to the next model. If it hits a per-minute limit, it waits as long as Google asks and tries again. Gemini mode also has a Who is speaking switch that labels lines as Speaker 1, Speaker 2 and so on, and you can rename those labels afterwards.",
        ],
      },
      {
        heading: "Extra work for Tamil and Tanglish",
        paragraphs: [
          "Whisper sometimes writes Tamil speech in Malayalam, Telugu, Kannada or Hindi letters. Those scripts share one layout, so instead of throwing the line away, the tool moves the letters back to Tamil. It also removes broken characters and stray vowel signs the model sometimes leaves behind.",
          "For Tanglish, Tamil text is turned into English letters the way people actually type it, like naan varen, not a formal transliteration with accent marks. If you transcribed in Tamil script and change your mind, one button turns the whole transcript into Tanglish without running it again.",
        ],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "Accuracy depends heavily on the recording. A clear voice close to the microphone works well on both engines. Music under the voice, people talking over each other, or a phone recording on a busy street will cause mistakes, especially on the free engine. Times follow the speech closely but not perfectly, so for subtitles you may want to adjust a few lines.",
          "The free engine's first run downloads a large model, which is not ideal on mobile data. There are no accounts on the site, so transcripts are not saved anywhere for you. Download the file before you close the tab.",
        ],
      },
      {
        heading: "What is next",
        paragraphs: [
          "The sister site, Audio Translator, already reuses this engine to turn speech into English text and an English voice. For Audio to Text itself, I want to improve how lines are split for subtitles and keep testing with real Tamil recordings, since that is where the tool matters most to me.",
        ],
      },
    ],
  },
  {
    slug: "introducing-audio-translator",
    title: "Introducing Audio Translator: Tamil Speech to English Text, Subtitles and Voice",
    excerpt:
      "Turn Tamil (or 19 other languages) audio and video into English text side by side with the original, English subtitles, an English voice made in your browser, and an optional video with English audio.",
    category: "Announcements",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 7, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-green-600 to-emerald-600",
    icon: "globe",
    image: "/images/screens/audiotranslator-1.jpg",
    intro:
      "Audio Translator, at audiotranslator.codelove.in, takes a recording in one language and gives it back in English: the text line by line with times, English subtitles, an English voice reading the translation, and, if you started with a video, the same video with English audio. I built it as a sister site to Audio to Text, and the two share their speech engine. The problem it solves is simple. A lot of useful Tamil content, from family voice notes to local explainer videos, cannot be followed by people who do not speak Tamil, and copying text into a translator loses the timing completely. This post covers what the tool does, which parts run on your device, what goes to Google, and how the English voice is kept in time with the speaker.",
    takeaways: [
      "With the Gemini engine you see each original line next to its English line, with times. It can also translate into 17 other languages as text.",
      "A free Whisper engine translates to English on your device without a key, but gives English only.",
      "The English voice is made by Kokoro, a small open speech model that runs in your browser.",
      "In sync mode, a long English line is spoken again faster so it fits the time the speaker took. Lip movements are not changed.",
      "The video with English audio is put together on your device, and the picture is copied untouched.",
    ],
    content: [
      {
        heading: "What you get",
        paragraphs: [
          "You pick the spoken language, or leave it on Auto detect, and the language to translate into. English gets text and voice. Hindi, Tamil, Telugu, Malayalam, Kannada, Bengali, Marathi, Urdu, Arabic, Spanish, French, German, Portuguese, Indonesian, Japanese, Korean and Chinese get text only.",
          "The result is a list of lines, each with its time, the original words and the translation. You can edit any line, search, and export subtitles with the translation, the original, or both. For English there is a voice panel that reads the translation aloud and lets you download it as MP3 or WAV. If your file was a video, you can also save its original audio as an MP3, or make a copy of the video with the English audio on it.",
        ],
      },
      {
        heading: "Two engines, and what each one sends",
        paragraphs: [
          "The Gemini engine works like the one in Audio to Text. You add your own free Google API key, which is kept only in your browser's local storage. Your file is decoded on your device, the audio is cut into pieces of about one minute at quiet moments, and each piece is sent from your browser straight to Google's Gemini API. Only the audio is sent, never the video picture, and nothing passes through a CodeLove server. Gemini is asked for two things per line: what was said, in its own script, and a natural translation that keeps the meaning and tone, with slang and idioms translated by what they mean rather than word for word.",
          "The free engine needs no key. It runs Whisper's built-in translate mode in your browser, using the small model of about 250 MB, downloaded once. It only translates into English, and it gives you the English line without the original next to it. For Tamil, it is noticeably weaker than Gemini, so I treat it as a quick, private option rather than the main path.",
        ],
      },
      {
        heading: "An English voice made in your browser",
        paragraphs: [
          "The voice comes from Kokoro-82M, an open text-to-speech model released under the Apache 2.0 licence, running through kokoro-js in a background worker. The model is about 90 MB, downloads once, and is cached by the browser. The English text never leaves your device for this step.",
          "There are nine voices, US and UK, male and female, with names like Heart, Michael, Emma and George, and four speeds from 0.9x to 1.25x. Each line is spoken as its own short clip, and the clips are then laid on one track. You can choose Natural timing, where lines follow one another with short pauses like a narration, or In sync, which is the default.",
        ],
      },
      {
        heading: "How In sync keeps the English on time",
        paragraphs: [
          "English often takes longer to say than the Tamil it came from. In sync mode gives every line a time slot: the time the speaker took, plus a little of the pause after it, never running into the start of the next line. Each English line starts where the original line started.",
          "If a spoken line comes out longer than its slot, the tool speaks it again, faster. The first try may go up to 1.55 times normal speed, because beyond that English stops sounding natural. Only if the line would still run into the next one does a second try go up to 1.8 times. After it finishes, the panel tells you how many lines were sped up. If one sounds rushed, you can shorten that English line in the editor and press Update for a calmer reading.",
          "To be clear about what this is not: it is not lip sync. The English words land when the person speaks, but their mouth still moves for Tamil. For voice notes, talks and explainers that is usually fine. For close-up faces it will look dubbed, because it is.",
        ],
      },
      {
        heading: "Putting the voice back on the video",
        paragraphs: [
          "The video step uses FFmpeg compiled to WebAssembly, again on your device. The English track replaces the speech, and the video stream is copied as it is, without re-encoding, so the picture keeps its quality and the step is fairly quick. There is a switch to keep the original sound quietly underneath, mixed at a low level, so background music and room sound do not vanish completely. If a browser cannot handle a large file, the tool says so and suggests a shorter clip, an MP4, or downloading the MP3 and adding it in your own editor.",
        ],
      },
      {
        heading: "Limits and what is next",
        paragraphs: [
          "Translation quality depends on the recording and on Gemini. Names, place names and local slang can come out wrong, which is why every line is editable before you make the voice. The voice is only available for English. It is a generic voice, not a copy of the speaker's voice, and I chose that on purpose. Long videos need a lot of memory, so phones may struggle where a laptop is fine.",
          "Next, I want to improve how lines are split so fewer English lines need to be sped up, and to keep testing with real Tamil videos and voice notes, which is what I built this for.",
        ],
      },
    ],
  },
  {
    slug: "introducing-noise-remover",
    title: "Introducing Noise Remover: AI Noise Removal That Runs in Your Browser",
    excerpt:
      "Clean fan, AC, hum and room noise from audio and video with DeepFilterNet3 or RNNoise, running on your own device. Plus a voice enhancer, loudness targets, a converter and an audio editor.",
    category: "Announcements",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 6, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-slate-600 to-sky-600",
    icon: "sliders",
    image: "/images/screens/noiseremover-1.jpg",
    intro:
      "Most of my own recordings are made at home, with a ceiling fan on, because in summer there is no other choice. That fan noise was the reason I built Noise Remover, at noiseremover.codelove.in. It removes background noise from audio and video files using an AI model that runs entirely in your browser, then optionally polishes the voice and sets the loudness for where you plan to publish. Your file is never uploaded. This post explains which models it uses, what happens after the AI step, why I chose to run everything on the device, and which kinds of noise it can and cannot fix.",
    takeaways: [
      "The AI Studio engine is DeepFilterNet3. The Fast engine is RNNoise. Both run in your browser.",
      "After noise removal, an optional chain handles rumble, electrical hum, clarity, levelling and loudness.",
      "For videos, only the audio is changed. The picture is copied without re-encoding.",
      "Steady noise like fans and AC is removed well. Loud music or a crowd can only be reduced.",
    ],
    content: [
      {
        heading: "What it does and who it is for",
        paragraphs: [
          "You drop in an audio or video file: MP3, WAV, M4A, AAC, OGG, OPUS, FLAC, MP4, MOV, MKV or WEBM. The tool cleans it, and you can switch between Original and Cleaned while it plays to hear the difference. Then you export in the format you want.",
          "It is meant for people who record speech outside a studio: podcasters, YouTubers, online teachers, people recording interviews or voice-overs on a phone, and anyone with a voice note full of traffic. Besides the main tool there is a Voice Enhancer, a Video Noise Remover, an audio converter and an audio editor for cutting, splitting and joining. There are also pages for specific problems such as fan noise, hum, wind and podcast clean-up, which open the same studio with different starting settings.",
        ],
      },
      {
        heading: "Two engines: DeepFilterNet3 and RNNoise",
        paragraphs: [
          "AI Studio, the default, uses DeepFilterNet3, an open speech enhancement model. Its WebAssembly build, with the model weights included, is about 34 MB. It downloads once and the browser caches it. Fast mode uses RNNoise, a much smaller model that is quick and works well on steady noise such as fans and air conditioning.",
          "Both run in a Web Worker, so the page stays responsive. The audio is fed in at 48 kHz in frames of 480 samples. Both models delay their output slightly, so the tool measures that delay by comparing the two signals and trims it off. That is why Original and Cleaned line up exactly when you switch between them. A Strength slider sets how far the noise is allowed to be pushed down. At 100 there is no limit. Lower values leave a little natural room sound, which often sounds more real.",
        ],
      },
      {
        heading: "What happens after the AI step",
        paragraphs: [
          "Removing noise is only half of making a voice sound good, so there is a second, optional stage. A low-cut filter takes away rumble and wind thumps. The tool listens for electrical hum, decides whether it is 50 Hz or 60 Hz, and places narrow filters on the hum and its harmonics so the voice itself is not touched. A clarity EQ and a leveler can make a quiet or uneven voice easier to follow, and the studio also has a de-esser and a noise gate.",
          "Finally, the loudness is measured using the BS.1770 broadcast method and brought to a target: minus 14 LUFS for YouTube, Instagram and Spotify, minus 16 for podcasts, minus 19 for a voice-over under music, or minus 23 for TV. A limiter keeps peaks below minus 1 dB so nothing clips. Each page has its own starting preset. The Voice Enhancer, for example, turns on clarity and the leveler and aims for minus 14, while the podcast page aims for minus 16.",
        ],
      },
      {
        heading: "Cleaning the sound of a video",
        paragraphs: [
          "For video files the tool uses FFmpeg compiled to WebAssembly. It mounts the file so FFmpeg reads it from disk instead of copying the whole video into memory, which matters for large files. It takes out the audio, cleans it, and puts the clean audio back while copying the video stream as it is. The picture is never re-encoded, so its quality does not change and the step is quicker than a full export.",
        ],
      },
      {
        heading: "Why it all runs in the browser",
        paragraphs: [
          "The first reason is privacy. Recordings are often personal, and there is no reason a noise filter should need a copy of them. The second is cost. Because your own device does the work, each file costs me nothing to process, so there is no sign-up, no watermark and no daily limit.",
          "The trade-off is that speed depends on your device. A laptop handles long recordings comfortably. An older phone can be slow, and the first run needs the 34 MB model download. I think that is a fair price for not uploading anything, but it is a real cost on a slow connection.",
        ],
      },
      {
        heading: "What it can and cannot fix",
        paragraphs: [
          "Steady and semi-steady noise is where it works best: fans, AC, fridge and computer hum, traffic, hiss from cheap microphones, room tone, electrical hum and low rumble. Keyboard clicks, distant voices and light echo are reduced but not always removed. Very loud music, or a crowd talking over the voice, can only be turned down. Strong echo in a large empty room is not something this tool can undo.",
          "For music recordings, lower the Strength, or the AI may treat parts of the instrument as noise. And the best fix is still at the source: move the microphone closer and switch the fan off for the few minutes you record, if you can. The tool then has much less to clean.",
        ],
      },
    ],
  },
  {
    slug: "introducing-minisites",
    title: "Introducing Minisites: A Free Small Website Builder With 48 Templates",
    excerpt:
      "Build a one-page website for a shop, cafe, salon, coaching class or portfolio from 48 templates, edit it section by section, and publish it at minisites.codelove.in/yourname for free.",
    category: "Announcements",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 6, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-teal-500 to-cyan-600",
    icon: "layout",
    image: "/images/screens/minisites-1.jpg",
    intro:
      "A lot of small businesses around me run entirely on WhatsApp and a Google Maps pin. They do not need a big website, but a simple page with their services, prices, photos, timings and a way to contact them would help. Most website builders are either too complex or expensive for that. Minisites, at minisites.codelove.in, is my attempt at the simple version: pick a template, change the text and photos, and publish a small site at minisites.codelove.in/yourname for free. Unlike LinkinBio, my link-in-bio site, it builds full one-page websites rather than a list of links. This post covers what is in it, how it stores your site, why there are strict photo limits, and what it does not do.",
    takeaways: [
      "48 full-website templates in 10 categories, from food and shops to education and local services.",
      "A section builder with more than 20 section types, each with its own layouts, drag-to-reorder and per-section backgrounds.",
      "Enquiry forms open WhatsApp or email with the message filled in. Form entries are not stored on any server.",
      "Each account can keep 20 photos, JPG or WebP, each under 100 KB.",
      "No custom domains yet, and a small Minisites credit appears on every site.",
    ],
    content: [
      {
        heading: "Templates for real small businesses",
        paragraphs: [
          "The 48 templates are grouped into 10 categories: Business, Food and Cafe, Shop and Store, Creative and Portfolio, Personal and Resume, Beauty and Wellness, Events and Wedding, Tech and Startup, Education and Coaching, and Local Services. Each one is a complete page with sample text written for that kind of business, so you are editing something that already makes sense rather than filling in empty boxes.",
          "The layouts use container queries, which means each section adapts to the width of the space it is in, not just the width of the browser window. In practice that lets the same template look right in the phone preview inside the editor and on a full desktop screen, without separate designs for each.",
        ],
      },
      {
        heading: "The builder",
        paragraphs: [
          "The builder works section by section. There are more than 20 section types, grouped as banners and calls to action, about and story, services and pricing, products and menu, photos and video, reviews and trust, contact and location, and custom code. Most have several layouts. A hero banner, for example, can put the picture beside the text or the text on top of the picture. You can drag sections into a new order and give any section its own background.",
          "Each category has a starter page, so a cafe begins with a menu and opening hours, while a coaching class begins with courses, teachers and results. There is a product showcase, a map and hours section, testimonials, a frequently asked questions block and a pricing table.",
          "The enquiry form is deliberately simple. When a visitor sends it, it opens WhatsApp with a message containing their name, phone and question, ready to send to the business. If no WhatsApp number is set, it opens an email instead. I do not store form entries, which keeps the business in direct contact with the customer and keeps their data off my servers.",
          "For people who want something extra, a custom code block runs your own HTML, CSS and JavaScript inside a sandboxed frame, with nine ready snippets to start from. The sandbox keeps that code from touching the rest of the page.",
        ],
      },
      {
        heading: "How your site is stored",
        paragraphs: [
          "You sign in with Google through Firebase. Your site is saved as one document in Firestore, Google's database, under your account. Firestore limits a single document to 1 MB, so the builder shows a storage meter with how much of that space your site is using. Your public site is then served at minisites.codelove.in/yourname, read from that document.",
        ],
      },
      {
        heading: "Why photos are limited",
        paragraphs: [
          "Photos are the part I had to think about most. Each photo is stored as its own small Firestore document, separate from the site, so photos do not eat into the 1 MB site limit. Each account can keep up to 20 photos, and each must be a JPG or WebP file under 100 KB. These rules are checked in the editor and also enforced by the database's security rules, so they cannot be bypassed by editing the page.",
          "The reason is cost and speed. Keeping everything small is what lets me offer the builder for free, and small photos also make the sites load quickly on mobile data, which is how most of their visitors will open them. If a photo is too big, the editor links to the image compressor and resizer on CodeLove Toolkit, which shrink it in your browser. A 100 KB WebP at a sensible size looks fine on a phone screen.",
        ],
      },
      {
        heading: "What it does not do",
        paragraphs: [
          "Minisites makes one-page sites. There is no online checkout, no booking calendar and no blog. Custom domains are not supported, so every site lives at minisites.codelove.in/yourname. Every site shows a small Minisites and codelove.in credit at the bottom. The 20-photo limit will feel tight for a photographer's portfolio, and that is a real limitation of the free design.",
          "What it does well is the common case: a small business that needs a clean page with what it offers, where it is, when it is open and how to reach it, made in an afternoon without paying anyone. That is the case I built it for, and the one I will keep improving.",
        ],
      },
    ],
  },
  {
    slug: "iloveconvert-is-now-codelove-toolkit",
    title: "ILoveConvert Is Now CodeLove Toolkit",
    excerpt:
      "My browser-based tools site has a new name and address: toolkit.codelove.in. Here is why it changed, what stays the same, how old links keep working, and an honest look at what the 54 tools can and cannot do.",
    category: "Announcements",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 7, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-purple-500 to-violet-600",
    icon: "layers",
    image: "/images/screens/iloveconvert-1.jpg",
    intro:
      "On December 7, 2026, I renamed ILoveConvert to CodeLove Toolkit and moved it from iloveconvert.codelove.in to toolkit.codelove.in. The tools are the same, they still run in your browser, and old links still work. This post explains why I made the change, what happened to the old address, and what the site actually is today, including the limits of some tools that I would rather state plainly than leave for you to discover.",
    takeaways: [
      "The new address is toolkit.codelove.in. Old iloveconvert.codelove.in links redirect to the same page on the new address.",
      "Nothing else changed: the same 54 tools, still free, still processed on your device.",
      "The tools cover images, vectors, PDFs, developer code, text, colours, and QR codes and barcodes.",
      "Some tools have real limits, for example PDF to Word extracts selectable text and does not read scanned pages.",
    ],
    content: [
      {
        heading: "Why the name changed",
        paragraphs: [
          "I started ILoveConvert in May 2026 as a set of file converters: JPG to PNG, PNG to JPG, WebP to PNG and so on. Over the following months it grew into something else. Today most of its tools do not convert anything. There is a JSON formatter, a regex tester, a JWT decoder, a word counter, a colour palette generator, a QR scanner and a barcode reader. The old name described a small part of the site.",
          "Toolkit describes it better. Putting it under the CodeLove name also makes it clear that it belongs with my other sites, like Noise Remover, Audio to Text and Minisites, which already link to each other. Minisites, for example, sends people to the Toolkit image compressor when a photo is too large.",
        ],
      },
      {
        heading: "What happened to the old address",
        paragraphs: [
          "A rename is the easiest way to break every link people have saved, so this was the part I was most careful with. The old address, iloveconvert.codelove.in, is now served by a tiny separate site whose only job is to redirect. It keeps the path and the query, so a saved link to the PNG to JPG tool on the old address lands on the PNG to JPG tool on the new one, not on the home page.",
          "The redirect page tells search engines not to index it and points them to the new address as the main one, so the new name can take over in search results over time. The community board, where people post questions and feature requests, kept its original internal key, so earlier posts are still visible after the move. The site also got its own analytics property under the new name.",
        ],
      },
      {
        heading: "What the toolkit includes",
        paragraphs: [
          "There are 54 tools in seven groups. Image tools convert between JPG, PNG and WebP, compress, resize, crop, rotate, add watermarks, remove backgrounds and turn images into Base64. Vector tools optimise and compress SVG files and convert between SVG and PNG. PDF and document tools merge, split, compress, lock and unlock PDFs and convert text and office files to PDF. Developer tools format and validate JSON, XML and SQL, minify HTML, CSS and JavaScript, encode and decode Base64 and URLs, decode JWTs and test regular expressions. Text tools count words and characters, change case, sort lines and remove duplicates. Colour tools convert HEX and RGB and generate gradients and palettes. Web tools make and read QR codes and barcodes.",
          "The site has a few helpers I use myself every day. Quick Drop looks at a file you drop on the home page and suggests the tools that fit it. A command palette lets you jump to any tool from the keyboard. Favourites and recently used tools are remembered in your own browser.",
        ],
      },
      {
        heading: "How it works, and its honest limits",
        paragraphs: [
          "Files are processed in your browser with open libraries: pdf-lib and PDF.js for PDFs, qrcode, jsQR and ZXing for QR codes and barcodes, and JSZip for downloading many results at once. Your files are not uploaded for processing. The November 2026 redesign added Split Studio, a side-by-side layout where you see the original on one side and the result on the other.",
          "Doing everything locally has limits, and I want to name the main ones. PDF to Word extracts the selectable text from a PDF into a Word-compatible file. It does not keep complex layouts, and scanned pages that are only images are not read, because there is no OCR. The background remover is not an AI model. It removes background colour connected to the edges of the image, which works well for products and portraits on plain backgrounds, and it comes with Fill, Clear and magic wand brushes so you can fix what it misses by hand. On a busy photo, expect to do some of that touch-up.",
        ],
      },
      {
        heading: "What stays the same",
        paragraphs: [
          "The tools are still free, need no account, and run on your device. If you had iloveconvert.codelove.in bookmarked, the bookmark will keep working, but it is worth updating it to toolkit.codelove.in. If something broke in the move, the community board and the contact page are the quickest ways to tell me, and I will fix it.",
        ],
      },
    ],
  },
];
