import type { Article } from "./data";

/*
 * Long-form Audio guides.
 * Tool settings quoted here come from the tools' own code:
 *  - Audio to Text, audiototext.codelove.in → audiototext-codelove/src/lib/engine/whisper.ts, whisper.worker.ts,
 *    gemini.ts, media.ts, exporters.ts, format.ts, languages.ts and src/components/Transcriber.tsx
 *  - Audio Translator, audiotranslator.codelove.in → audiotranslator-codelove/src/components/Translator.tsx,
 *    VoicePanel.tsx, TranscriptView.tsx and src/lib/engine/tts.ts, tts.worker.ts, media.ts, gemini.ts
 *  - Noise Remover, noiseremover.codelove.in → noise-remover/src/lib/audio/denoise.worker.ts, dsp.ts, fx.ts,
 *    ffmpeg.ts, export.ts, src/lib/presets.ts and src/components/NoiseStudio.tsx
 */

export const audioGuides: Article[] = [
  {
    slug: "how-to-convert-audio-to-text-free",
    title: "How to Convert Audio or Video to Text for Free (With Timestamps)",
    excerpt:
      "How speech recognition works, which Whisper model size to pick, how to record so the text comes out right, and how to get a timestamped transcript of Tamil, Hindi, English and other languages for free.",
    category: "Audio",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 8, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-blue-600 to-indigo-600",
    icon: "fileText",
    featured: true,
    image: "/images/screens/audiototext-1.jpg",
    intro:
      "Typing out a recording by hand takes several times longer than the recording itself. Speech recognition has become good enough that you can let a model do the first draft and spend your time checking it instead. But the result depends a lot on three things: the model you use, the language settings you pick and how the audio was recorded. This guide explains each of them in plain terms, then shows how to get a transcript with a time on every line using Audio to Text, the free tool I built at audiototext.codelove.in.",
    takeaways: [
      "Speech models work on 16 kHz mono sound, so a clean voice matters far more than a high sample rate.",
      "Bigger Whisper models are more accurate but download more and need more memory. Pick by language and device.",
      "Choosing the spoken language yourself usually beats auto detect, especially for Tamil, Hindi and mixed speech.",
      "The free engine runs fully in your browser. Gemini mode sends the audio to Google with your own API key.",
      "Always proofread names, numbers and quiet parts. Timestamps make that quick because you can jump to any line.",
    ],
    content: [
      {
        heading: "What speech-to-text actually does",
        paragraphs: [
          "A speech recogniser does not hear words the way we do. It first turns the sound into a picture of frequencies over time, called a spectrogram. For OpenAI's Whisper, the model family most free tools use, the audio is resampled to 16,000 samples per second in mono and cut into 30-second windows. Each window becomes a grid of how much energy there is in each frequency band every few milliseconds.",
          "An encoder network reads that grid and builds a summary of what was said. A decoder network then writes text one small piece (a token) at a time, each time choosing the most likely next token given the sound and the text so far. This is why the output reads like fluent language: the decoder is partly a language model. It is also why it sometimes writes things that were never said.",
          "That second point is worth remembering. When a window holds silence, music or heavy noise, the decoder still wants to write something. Whisper was trained on a huge amount of web audio paired with existing transcripts and subtitles, so on silence it can produce lines like \"Thanks for watching\" or a stock news sentence. Good tools cut out the silent parts before the model sees them and filter these known phantom lines afterwards. Audio to Text does both: it splits the audio into phrases at the pauses and drops lines that match common hallucinations.",
        ],
      },
      {
        heading: "Whisper model sizes and the trade-off",
        paragraphs: [
          "Whisper comes in several sizes, from tiny and base up to small, medium and large. A bigger model has more parameters, so it knows more languages better and makes fewer mistakes. It also downloads more, needs more memory and runs slower. There are English-only versions (ending in .en) that are a little better at English for the same size, and a newer large-v3-turbo model that keeps most of the large model's accuracy with a much faster decoder.",
          "On a server with a big graphics card, you would just use the largest model. In a browser, on a normal laptop or phone, you have to choose. Audio to Text makes that choice per language. In Fast mode it uses Whisper base, about 80 MB, a one-time download. In Accurate mode it uses Whisper small, about 250 MB, or small.en for English. For Tamil in Accurate mode it uses large-v3-turbo, about 560 MB, because the smaller models struggle with Tamil script.",
          "The model runs with WebGPU when your browser and graphics chip support it, and falls back to WebAssembly on the processor otherwise. The weights are quantised (stored with fewer bits) so they fit in browser memory. After the first run the model is kept in the browser's cache, so the next file starts much faster. If a device runs out of memory, the tool tells you to pick Fast, close other tabs or switch to the Gemini engine.",
        ],
      },
      {
        heading: "Free on-device engine vs Gemini: what goes where",
        paragraphs: [
          "Audio to Text has two engines, and they handle your audio very differently, so it is worth being precise. The Free engine runs Whisper inside your browser. The file is read on your device, the model runs on your device, and the text stays on your device. Nothing is uploaded to my server or anyone else's. The only network traffic is the one-time model download.",
          "The Gemini engine is different. It uses Google's Gemini models with your own free API key from Google AI Studio. The key is saved only in your browser's local storage, and the audio goes straight from your browser to Google's API. It never passes through my server, but it does leave your device. On Google's free tier there is a daily limit, and Google may use free-tier content to improve its products. For confidential recordings, use the Free engine, or turn on billing for your key so Google's paid-tier data terms apply.",
          "Why offer Gemini at all? Because it is often more accurate on mixed speech, fast talkers and noisy recordings, and it can label who is speaking (Speaker 1, Speaker 2). The tool cuts long audio into pieces of about one minute, placing each cut in the quietest moment nearby so no word is split, and sends up to three pieces at a time. It only uses Gemini Flash models, which are fast and part of the free tier. If you hit the per-minute limit, it waits as long as Google asks and carries on.",
        ],
      },
      {
        heading: "Record it right and the text comes out right",
        paragraphs: [
          "No model can write down words it cannot hear. The biggest gains come before you press record. Keep the microphone close to the speaker's mouth: a phone or clip-on mic about a hand's width to a forearm's length away picks up far more voice than room. Every time you double the distance, the voice gets quieter while the room noise stays the same.",
          "Room echo hurts more than most people expect. Bare walls and tiled floors make every word smear into the next one. A room with curtains, a sofa, a bed or a carpet sounds much drier. Turn off fans and AC for the recording if you can, and keep music out from under speech. Music with vocals is the worst case, because the model tries to transcribe the singer too.",
          "Sample rate matters less than you might think. Recording at 44.1 or 48 kHz is fine and gives you a better file for editing, but the speech engine converts everything to 16 kHz mono anyway, because human speech carries almost all its meaning below 8 kHz. Before transcribing, Audio to Text also applies a gentle speech-band clean-up: a high-pass filter at 70 Hz to remove rumble and a low-pass at 7.6 kHz to remove hiss. Compressed formats like WhatsApp voice notes (OPUS) or phone M4A files work well. What matters is that the voice is clear and not clipped.",
          "If people talk over each other, no engine will separate them perfectly. In interviews and meetings, ask people to take turns, and say names clearly the first time they come up.",
        ],
      },
      {
        heading: "Tamil, Hindi and mixed-language speech",
        paragraphs: [
          "Most speech models were trained mostly on English, and it shows on Indian languages. Common problems are Tamil speech written in Malayalam or Telugu letters, missing vowel signs, and English words that people mix into Tamil or Hindi being forced into the wrong script. In Indian conversation, mixing English words into a sentence is normal, so a transcript has to handle it.",
          "The single best thing you can do is choose the spoken language instead of leaving it on Auto detect. Auto detect guesses from the first part of the audio and can guess wrong. When you pick Tamil, Audio to Text tells the model which language to expect, writes the result in Tamil script, fixes letters that came out in a neighbouring script and keeps English words in English letters. The same language hint and script clean-up apply to Hindi in Devanagari, Telugu, Kannada, Malayalam, Bengali, Marathi and Urdu.",
          "There is also a Tanglish option: Tamil speech written in English letters, the way people type on WhatsApp. That is not translation. The words stay Tamil, only the alphabet changes. The language list has 19 spoken languages plus Tanglish, along with Auto detect: English, Hindi, Spanish, Arabic, French, Portuguese, Tamil, Telugu, Bengali, Urdu, Malayalam, Kannada, Marathi, Russian, German, Japanese, Korean, Chinese and Indonesian.",
        ],
      },
      {
        heading: "Step by step in Audio to Text",
        image: "/images/screens/audiototext-1.jpg",
        paragraphs: [
          "1. Open audiototext.codelove.in and drop in your file. Audio formats like MP3, WAV, M4A, OPUS, OGG and FLAC work, and so do videos like MP4, MOV, MKV and WebM.",
          "2. Pick the spoken language. Leave Auto detect only if you really do not know it.",
          "3. Pick the engine. Free runs on your device and shows how big the one-time model download will be. Gemini needs your free key the first time; the tool walks you through getting one from Google AI Studio.",
          "4. With the Free engine, choose Fast or Accurate. With Gemini, switch on Who is speaking if you want Speaker 1, Speaker 2 labels.",
          "5. Press Convert to text. Lines appear as they are written, with a progress bar and, on the Free engine, an estimate of the time left. You can cancel at any point, and if something fails part way, the lines already done are kept.",
          "6. When it finishes, play the audio or video on the left and read along on the right. The current line is highlighted as it plays.",
        ],
      },
      {
        heading: "Timestamps, and how to check accuracy fast",
        image: "/images/screens/audiototext-2.jpg",
        paragraphs: [
          "Every line comes with the time it was spoken. With the Free engine, the audio is split at natural pauses into phrases of at most 9 seconds, so each line is roughly one breath of speech. With Gemini, the model is asked for one sentence or phrase per line, usually 2 to 8 seconds, with a new line whenever the speaker changes.",
          "Timestamps turn proofreading from a chore into a quick pass. Click any line and the player jumps there. Every line is editable in place, there is an undo, and a search box finds every place a name or term appears. Gemini is also told to write [unclear] for any word it truly cannot hear, which tells you exactly where to listen again.",
          "Check these first, because models get them wrong most often: names of people and places, numbers and amounts, technical terms, and anything said quietly or over noise. Also check the very start and end of the file. A transcript that is almost right is still wrong if the one wrong word is the price or the date. Read it while listening at normal speed once, and you will catch most errors.",
        ],
      },
      {
        heading: "Downloads, and video to text",
        paragraphs: [
          "When the text is right, download it in the format you need. Text (.txt) gives clean paragraphs, with lines from the same speaker joined and a new paragraph after a long pause. Text with times puts [00:12] before every line. Subtitles (.srt) and Web subtitles (.vtt) are for video players and YouTube. Word (.doc) opens in Word and Google Docs with the time in front of each line. JSON is for developers who want start, end and text for every line.",
          "For video, the tool first takes the sound out. It tries the browser's own decoder, which is fast, and uses FFmpeg compiled to WebAssembly for containers the browser cannot read, such as MKV and AVI. That also happens on your device. After a video is transcribed, a Download the audio (MP3) button saves the video's sound as a 192 kbps MP3, which is handy when you only need the audio for a podcast or a voice-over.",
          "If you need the meaning in another language rather than the original words, that is translation, a different job with its own guide.",
        ],
      },
    ],
  },
  {
    slug: "transcribe-vs-translate-tamil-audio-to-english",
    title: "Transcribe vs Translate: Turning Tamil Speech into English Text and English Audio",
    excerpt:
      "Transcribing writes speech down in the same language. Translating carries the meaning into another one. Here is the difference, why Tamil to English is tricky, and how to get English text, subtitles and in-sync English audio.",
    category: "Audio",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 8, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-green-600 to-emerald-600",
    icon: "globe",
    image: "/images/screens/audiotranslator-1.jpg",
    intro:
      "People often search for \"Tamil audio to English text\" when they mean one of two quite different things. Some want the Tamil words written down, so they can read or edit them. Others want to know what was said, in English. The first is transcription and the second is translation, and mixing them up leads to the wrong tool and a disappointing result. This guide explains the difference plainly, then shows how I turn Tamil (or Hindi, Arabic, Spanish and others) into English text, English subtitles and English audio with Audio Translator at audiotranslator.codelove.in.",
    takeaways: [
      "Transcribe means the same language, written down. Translate means the meaning, in another language.",
      "Tanglish is neither. It is Tamil written in English letters (transliteration).",
      "Seeing the original line next to the English line is the easiest way to catch translation mistakes.",
      "Gemini mode gives the original text and natural English side by side. The free mode gives rough English only.",
      "In sync English audio fits each line into the time the speaker took, speeding a line up to about 1.55x if needed. Lips do not change.",
    ],
    content: [
      {
        heading: "Two different jobs: transcribe and translate",
        paragraphs: [
          "To transcribe is to write down what was said, in the language it was said. A Tamil speaker's words become Tamil text in Tamil script. Nothing is reinterpreted. If the speaker repeats themselves or uses slang, the transcript keeps it. A good transcript is something a Tamil reader could read aloud and sound like the original.",
          "To translate is to carry the meaning into another language. The Tamil sentence becomes an English sentence that an English speaker would actually say. Word order changes, idioms are replaced by their meaning, and some words have no single English match. A good translation is judged by whether it says the same thing, not whether every word lines up.",
          "There is a third thing that people confuse with both: transliteration. Writing \"romba nalla irukku\" instead of the same words in Tamil script is transliteration, usually called Tanglish. The language is still Tamil. An English speaker who does not know Tamil learns nothing from it. If you need Tanglish, a transcription tool with a Tanglish option is what you want, not a translator.",
        ],
      },
      {
        heading: "Why the pipeline matters",
        paragraphs: [
          "There are two ways to get from speech to English text. One is a two-step pipeline: transcribe the speech in its own language first, then translate that text. The other is direct speech translation, where a model listens to Tamil audio and writes English straight away. Whisper can do the second; it has a built-in translate task that always outputs English.",
          "The two-step way has one big advantage: you can see the middle step. If the English line looks wrong, you can look at the Tamil line and tell whether the model misheard the words or misunderstood the meaning. Those are different problems with different fixes. Direct translation hides that step, so when it is wrong you only know that it is wrong.",
          "Errors also add up. A misheard word becomes a mistranslated word, and the English sentence built around it can look fluent and confident while saying something else. That is the main reason I show the original and the English next to each other whenever the engine can provide both.",
        ],
      },
      {
        heading: "What makes Tamil to English hard",
        paragraphs: [
          "Tamil builds long words by adding endings to a root, so one Tamil word can need a whole English phrase. The verb usually comes at the end of the sentence, so a translator has to hear the whole sentence before the English can start. Subjects are often dropped because the verb ending already says who is acting.",
          "Politeness is built into the grammar. The same request can be casual or respectful depending on the verb ending, and English often shows that with tone or extra words instead. A literal translation can sound rude or oddly formal.",
          "Everyday speech mixes in English words, and idioms do not translate word for word. \"Saapteengala?\" literally asks whether you have eaten, but it is often just a warm greeting. A good translation keeps the intent. The same problems, in different forms, apply to Hindi, Telugu, Malayalam and most other languages, which is why meaning-first translation matters more than a word-by-word one.",
        ],
      },
      {
        heading: "The two engines in Audio Translator",
        paragraphs: [
          "Audio Translator offers Gemini and a Free engine, and they do quite different things. With Gemini, using your own free API key from Google AI Studio, every line comes back twice: exactly what was said, in the language spoken and in its own script, and that line translated into natural, fluent English. The instructions I give the model ask it to keep the meaning, tone and names, not to add or drop ideas, and to translate slang and idioms to their real meaning rather than word for word.",
          "Gemini can also translate into other targets: 18 in total, including Hindi, Tamil, Telugu, Malayalam, Kannada, Bengali, Marathi, Urdu, Arabic, Spanish, French, German, Portuguese, Indonesian, Japanese, Korean and Chinese. English is the only target that also gets a spoken voice. As in Audio to Text, the key stays in your browser and the audio goes from your browser directly to Google's API, not through my server. It does leave your device, and on Google's free tier Google may use the content to improve its products.",
          "The Free engine runs Whisper small (about 250 MB, downloaded once) inside your browser, using Whisper's own translate task. Nothing is uploaded. The trade-off is real: it only translates into English, it gives rough English without the original text next to it, and it is less reliable on fast or mixed speech. I use it for private recordings and quick checks, and Gemini when the English has to be good.",
        ],
      },
      {
        heading: "Step by step: Tamil audio or video to English text",
        image: "/images/screens/audiotranslator-1.jpg",
        paragraphs: [
          "1. Open audiotranslator.codelove.in and drop in an audio file or a video. For a video, only its sound is used: the tool takes the audio out on your device and translates that.",
          "2. Set From (spoken) to Tamil, or whichever language is spoken. Auto detect works, but picking the language is more reliable. Set To as English.",
          "3. Choose Gemini or Free. If you choose Gemini without a key, the tool shows how to get one in about a minute.",
          "4. Press Translate to English. Lines appear as they are done, each with its time.",
          "5. When it finishes, the original and the English sit side by side, line by line. Play the audio and the current line is highlighted. Click a line to jump to it.",
          "6. Download what you need. With Gemini, the download menu first lets you choose English, Original or Both. Then pick a format: plain text, text with times, SRT or VTT subtitles, Word or JSON.",
        ],
      },
      {
        heading: "Checking and fixing a translation",
        paragraphs: [
          "Even a strong model will make mistakes, and translation mistakes are harder to spot than transcription ones because the English reads smoothly. Read the English with the audio playing, and when a line feels off, look at the original line beside it.",
          "Check the same things every time: names of people, places and brands; numbers, dates and amounts; negation (a missed \"not\" flips the meaning); and who is speaking to whom. Then check tone. If the speaker was joking or angry, the English should not sound like a formal letter.",
          "Every line can be edited in place. Fix the English directly, and if the original line was misheard, fix it too, so a Both download stays consistent. If you plan to make English audio, keep English lines short and natural. Long, wordy lines are the main reason the spoken version ends up rushed.",
        ],
      },
      {
        heading: "From English text to English audio",
        image: "/images/screens/audiotranslator-2.jpg",
        paragraphs: [
          "When the target is English, a panel lets you turn the English lines into speech. The voice is Kokoro-82M, an open text-to-speech model that runs in your browser. It downloads once (about 90 MB) and then speaks every line on your device; nothing is sent anywhere. There are nine voices: Heart, Bella, Nicole, Michael, Fenrir and Puck with American accents, and Emma, George and Fable with British accents. Base speed can be 0.9x, 1x, 1.1x or 1.25x.",
          "The Timing setting decides how the lines are laid out. Natural places them one after another with short pauses, like a narration. It is shorter than the original and does not follow it. In sync starts each English line when the original line started and tries to fit it in the same time, so the English audio lines up with the original audio or video.",
          "English is often longer than the original, so some lines will not fit at normal speed. In sync gives each line a slot: the time the speaker took plus a little of the pause after it, never running into the next line. If the spoken English is longer than its slot, the line is spoken again faster, up to about 1.55x. Only if it would still run into the next line does it go faster, up to 1.8x. Beyond that, English stops sounding natural. The panel tells you how many lines were sped up. The fix is editorial: shorten those English lines and press Update.",
          "You can download the English audio as MP3 or WAV.",
        ],
      },
      {
        heading: "Putting English audio on the video, and its limits",
        paragraphs: [
          "For video files there is an optional last step: put the English audio back on the video. It runs FFmpeg compiled to WebAssembly in your browser. The picture is copied untouched, without re-encoding, so there is no quality loss. The English audio replaces the speech, and with Keep the original sound quietly switched on, the original track stays underneath at low volume (about 14 percent), so music and atmosphere are not lost.",
          "Be clear about what this is. It is a voice-over in sync with the speaker's timing, not lip-sync dubbing. The person's lips still move for the Tamil words, and viewers will notice on close-up shots. For talks, tutorials, interviews and news-style videos, that is usually fine. For drama or close-up talking heads, English subtitles may serve viewers better than a voice.",
          "Many creators publish both: the original video with English subtitles for viewers who prefer the real voice, and an English audio version for people who would rather listen. Since the same translated lines feed the SRT file and the English audio, both come from one checked translation.",
        ],
      },
    ],
  },
  {
    slug: "how-to-remove-background-noise-from-audio",
    title: "How to Remove Background Noise from Audio and Video Recordings",
    excerpt:
      "Hum, hiss, fan noise, traffic and echo are different problems with different fixes. Learn how noise removal works, why too much of it sounds robotic, and how to clean voice recordings and videos for free in your browser.",
    category: "Audio",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 8, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-slate-600 to-sky-600",
    icon: "sliders",
    image: "/images/screens/noiseremover-1.jpg",
    intro:
      "Background noise is the most common reason a good video or podcast sounds amateur. Viewers forgive a slightly soft picture much more easily than a voice buried under a fan, traffic or a buzzing light. The good news is that modern noise removal is very capable. The bad news is that it is easy to overdo it, and the result can sound worse than the noise. This guide explains the types of noise, how removal works, how to avoid robotic artifacts, and how to clean recordings with Noise Remover, the free in-browser tool I built at noiseremover.codelove.in.",
    takeaways: [
      "Name the noise first: hum, hiss, steady fan or AC, sudden sounds, rumble and echo each need a different fix.",
      "Prevention beats repair. A closer mic and a quieter room help more than any software.",
      "Mains hum is a fixed tone (50 Hz in India and Europe, 60 Hz in the USA) and can be notched out cleanly.",
      "Too much noise removal makes voices watery and robotic. Stop at the lowest strength that sounds clean.",
      "Clipping and heavy echo cannot be fully repaired. Re-record if you can.",
    ],
    content: [
      {
        heading: "Know your noise",
        paragraphs: [
          "Noise is not one thing. Hum is a low, steady tone from electrical mains, at 50 Hz in India, Europe and most of Asia and Africa, or 60 Hz in the USA and Canada, plus its multiples (100, 150, 200 Hz and so on). It comes from cheap cables, ground loops, lights and some fans. Because it sits at exact frequencies, it is one of the easiest noises to remove.",
          "Hiss is a high, airy sound spread across the upper frequencies. It comes from cheap microphones, preamps turned up too far and old recordings. Broadband steady noise, like a fan, an AC unit or a refrigerator, covers a wide range of frequencies but does not change much over time. Noise removal handles steady noise well because it can learn what the noise sounds like.",
          "Non-stationary noise is the hard kind: traffic, dogs, keyboard clicks, a door, people talking in the next room. It starts and stops and changes shape, so simple tools cannot learn it. Rumble is low-frequency energy from wind, handling the mic, footsteps and desk thumps. Echo, or reverb, is not really noise at all. It is your own voice bouncing back from the walls, which makes it much harder to separate from the voice.",
        ],
      },
      {
        heading: "Prevention beats repair",
        paragraphs: [
          "Every noise removal tool works by deciding which parts of the sound are voice and which are not. The louder the voice is compared with the noise, the easier and cleaner that decision. So the cheapest upgrade is always to move the mic closer. A phone held a hand's width from your mouth captures far more voice than one on a table a metre away, while the noise stays the same.",
          "Turn off what you can: fans, AC, notification sounds, the TV in the next room. Record in the room with the most soft things in it, like curtains, a bed, a sofa and carpets, which soak up echo. Point the mic away from windows and noisy appliances. Before a long session, make a ten-second test recording and listen to it on headphones.",
          "Set your level so that loud words peak well below the maximum. Clipping, where the waveform hits the ceiling and flattens, cannot be truly undone by any tool, and it sounds harsh. A recording that is a bit quiet can be turned up later; a clipped one is damaged for good.",
        ],
      },
      {
        heading: "How noise removal works",
        paragraphs: [
          "The classic method is spectral subtraction or spectral gating. You give the tool a few seconds of noise alone, it measures how loud the noise is at each frequency, and then it turns down any part of the sound that is not much louder than that profile. It works well for steady noise but leaves a watery, chirping sound called musical noise when pushed hard, and it cannot handle noise that changes.",
          "Simple filters handle the special cases. A high-pass filter removes rumble below the voice. Narrow notch filters remove hum at its exact frequency and multiples. These are precise, cheap and nearly free of side effects, so they should always come before anything heavier.",
          "Neural noise suppression is the modern approach. A model trained on many hours of clean speech mixed with noise learns to tell voice from everything else, frame by frame, without a noise profile. RNNoise is a small, fast example that combines classic signal processing with a small recurrent network. DeepFilterNet3 is a larger model built for full-band 48 kHz audio. It estimates how much to turn down each frequency band, plus a short filter for the low frequencies where the voice's harmonics sit, and it is much better at keeping a natural voice. Both work on 10-millisecond frames: 480 samples at 48 kHz.",
        ],
      },
      {
        heading: "Why over-denoising sounds robotic",
        paragraphs: [
          "Speech and noise overlap. The S, F and SH sounds in speech are themselves noise-like, and breaths and soft word endings are quiet. When a tool pushes noise down very hard, it starts to take parts of the voice with it. The result sounds watery, metallic or underwater, consonants get swallowed, and the voice can pump up and down as the tool switches between treating a moment as voice or as noise.",
          "Total silence between words also sounds strange. Real rooms are never perfectly silent, and when the background vanishes completely during pauses and returns faintly under the voice, the ear notices. A little remaining room sound often makes a recording feel more natural, not less.",
          "So the rule is to use the lowest strength that makes the noise stop being distracting, then stop. Compare the original and the cleaned version on headphones, at the same volume, and listen to the voice, not the background. If the voice has changed character, back off.",
        ],
      },
      {
        heading: "Step by step in Noise Remover",
        image: "/images/screens/noiseremover-1.jpg",
        paragraphs: [
          "1. Open noiseremover.codelove.in and drop in an audio file or a video. MP3, WAV, M4A, AAC, OGG, OPUS, FLAC, MP4, MOV, MKV and WebM all work, up to 2 GB. The file is read on your device and is never uploaded.",
          "2. Choose the noise engine. AI Studio uses DeepFilterNet3, which gives the cleanest voice; the first run downloads the model once (about 34 MB) and the browser caches it. Fast uses RNNoise, which is small and quick, good for steady fan or AC noise and slower phones.",
          "3. Set Strength. On the main page it starts at 85 percent. On the AI engine, strength sets how far noise may be pushed down: near the Natural end less than 10 dB, close to 50 dB just below the top, and no limit at 100 percent. At 0 percent the noise engine is skipped completely. Start with the default and lower it if the voice sounds processed.",
          "4. Leave Remove hum on Auto. The tool measures the file for 50 Hz and 60 Hz hum and, if it finds one, notches out that tone and its harmonics up to the sixth. You can force 50 Hz or 60 Hz under Advanced. Leave Cut rumble on; it is a steep high-pass at 80 Hz that removes thumps, wind and handling noise without touching the voice.",
          "5. Press play and switch between Original and Cleaned. The model's small processing delay is measured and removed, so both versions line up exactly and the switch is a fair comparison.",
          "6. Download in the format you need: MP3, WAV, M4A (AAC), FLAC, OGG or OPUS, at 64 to 320 kbps, with a choice of sample rate and mono or stereo. Mono halves the size and is best for a single voice.",
        ],
      },
      {
        heading: "Beyond noise: clarity, leveling and loudness",
        image: "/images/screens/noiseremover-2.jpg",
        paragraphs: [
          "A recording can be noise-free and still sound dull or uneven. The Voice Enhancer page runs the same noise removal with a few extra steps switched on. Voice clarity is a small EQ: 2.5 dB less at 250 Hz, where muddiness lives, 3 dB more around 3.2 kHz for presence, and a gentle 2 dB lift above 9 kHz for air.",
          "The Leveler is a gentle compressor that evens out loud and quiet words, so you do not have to ride the volume while listening. Loudness then brings the whole file to a standard level measured in LUFS, the unit streaming platforms use, with a -1 dB peak ceiling so nothing clips. The options are -14 LUFS (YouTube, Instagram, Spotify), -16 LUFS (podcasts, Apple), -19 LUFS (calm voice-over) and -23 LUFS (broadcast TV).",
          "Under Advanced there are two more tools. A de-esser softens harsh S and SH sounds by turning down the band above 5 kHz only while it is too loud. A silence gate makes the pauses between words fully quiet. Use the gate sparingly, for the reason in the section above: total silence can sound unnatural.",
        ],
      },
      {
        heading: "Cleaning the sound of a video",
        paragraphs: [
          "For video, you want clean audio without losing picture quality. The Video Noise Remover page cleans the sound and gives the same video back. The picture is copied untouched, with no re-encoding, so there is no quality loss and the process is much faster than re-exporting from an editor. Only the audio is re-encoded, as AAC at 192 kbps for MP4 and similar files, or Opus for WebM.",
          "If a video has more than one audio track, you can pick which one to clean. All of this uses FFmpeg compiled to WebAssembly and runs in your browser. Big videos are read from disk rather than copied into memory, but a long 4K file will still take as long as your device needs.",
          "If you plan to transcribe the cleaned audio afterwards, use a moderate strength. Speech recognisers are trained on imperfect audio, and heavy noise suppression can remove the small sound details they rely on. Light cleaning that removes hum and steady fan noise usually helps; aggressive cleaning can make recognition worse.",
        ],
      },
      {
        heading: "What can and cannot be fixed",
        paragraphs: [
          "Steady noise, hum, hiss and rumble can usually be removed well. Occasional sudden sounds like a car horn are harder: AI models reduce them, but you may still hear a trace, and it is often better to cut that moment out with an audio cutter.",
          "Heavy room echo is the hardest common problem. Noise removal can reduce the tail a little, but it cannot rebuild a dry voice from a voice recorded in a tiled bathroom. Clipped audio and a voice that is quieter than the noise are in the same category. In those cases the honest advice is to re-record if you can, with the mic closer and the room softer.",
          "When you do clean a file, keep the original. Processing settings that sound right today may sound too strong when you listen again tomorrow on different headphones, and you will want to start again from the untouched recording.",
        ],
      },
    ],
  },
  {
    slug: "how-to-make-srt-subtitles-from-audio",
    title: "How to Make SRT Subtitles for a Video from Its Audio",
    excerpt:
      "The SRT format explained line by line, plus the rules that make subtitles easy to read: line length, reading speed and timing. Then how to generate an SRT from a video's audio for free, in the original language or in English.",
    category: "Audio",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 8, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-blue-600 to-emerald-600",
    icon: "film",
    image: "/images/screens/audiototext-2.jpg",
    intro:
      "Subtitles help more people watch your video than you might think: people watching with the sound off, viewers who are deaf or hard of hearing, people who speak the language as a second language, and anyone in a noisy place. SRT is the simplest and most widely accepted subtitle format. It is just a text file with numbers, times and lines of text, and you can generate one from a video's audio in a few minutes. This guide explains the format, the rules that make subtitles comfortable to read, and how to make an SRT with Audio to Text and Audio Translator, two free tools I built.",
    takeaways: [
      "An SRT cue is a number, a time line like 00:00:01,000 --> 00:00:03,500, one or two lines of text, and a blank line.",
      "SRT uses a comma before the milliseconds. WebVTT uses a dot and starts with the word WEBVTT.",
      "Keep lines short (many style guides use about 37 to 42 characters for English) and no more than two lines per cue.",
      "Give viewers time to read: most guides aim for roughly 15 to 20 characters per second.",
      "Generate the timing automatically, then proofread and fix long lines before you upload.",
    ],
    content: [
      {
        heading: "What an SRT file is",
        paragraphs: [
          "SRT stands for SubRip Text, after the program that made the format popular. An SRT file is plain text, and each subtitle in it is called a cue. Every cue has four parts, in this order. First, a counting number: 1 for the first cue, 2 for the second and so on. Second, a time line: the start time, a space, an arrow made of two dashes and a greater-than sign, a space, and the end time. Third, the text itself, on one or two lines. Fourth, a blank line that ends the cue.",
          "So a typical cue reads: 1, then 00:00:01,000 --> 00:00:03,500, then Welcome back to the channel, then an empty line. The times are hours, minutes, seconds and milliseconds, written as HH:MM:SS,mmm. The comma before the milliseconds is a European habit from the original program, and it matters: some players reject a dot.",
          "Save SRT files as UTF-8 text. That is what keeps Tamil, Hindi, Arabic and other scripts readable. Older software sometimes assumes a Western code page and shows question marks instead of letters. Audio to Text and Audio Translator both write their SRT files as UTF-8.",
          "WebVTT (.vtt) is a close cousin used by HTML5 video players and sites like Vimeo. It starts with the line WEBVTT, uses a dot instead of a comma in the times, and supports extra features like speaker tags. If a platform asks for VTT, you can usually convert an SRT by making those two changes.",
        ],
      },
      {
        heading: "Line length and reading speed",
        paragraphs: [
          "Good subtitles are short. Long lines force the eye to travel across the screen and leave less time to watch the picture. Many professional style guides for English use a limit of about 37 to 42 characters per line and never more than two lines per cue. Scripts like Tamil take more horizontal space for the same meaning, so keep those lines a little shorter if you can.",
          "Reading speed matters as much as length. It is usually measured in characters per second: the number of characters in a cue divided by how long it stays on screen. Most guidelines for adult viewers aim for roughly 15 to 20 characters per second, lower for children's content. A 40-character line therefore needs at least two seconds or so on screen to be read comfortably.",
          "Duration has limits at both ends. A cue that flashes for less than about a second is hard to catch even if it is short. A cue that stays for more than about six or seven seconds starts to feel stuck, and viewers re-read it. If someone talks for a long time without a pause, split their speech into several cues at natural phrase breaks.",
          "When a cue needs two lines, break at a natural point in the grammar: after a comma, before a conjunction, between phrases. Do not separate an article from its noun or a name from its surname. A good line break makes the cue readable at a glance.",
        ],
      },
      {
        heading: "Timing tips that make subtitles feel right",
        paragraphs: [
          "A subtitle should appear when the speaker starts speaking, not before. Showing it noticeably early gives away a joke or a reveal; showing it late makes viewers feel they are behind. Letting it stay a short moment after the last word, roughly half a second, gives slower readers time to finish.",
          "Avoid having a cue hang across a hard cut to a different shot when you can. The eye resets at a cut, and a subtitle that continues across it tends to be re-read. Professional subtitlers time cues around shot changes; for YouTube videos, simply ending a cue at the cut when the speech allows is enough.",
          "Leave a tiny gap between cues instead of making them touch. When one cue ends at exactly the moment the next starts, some players make the change look like a flicker, and viewers may not notice that the text changed. Merge very short fragments, like a lone \"Okay\", into the neighbouring cue rather than giving them their own flash on screen.",
        ],
      },
      {
        heading: "Captions, subtitles and burnt-in text",
        paragraphs: [
          "The words are often used loosely, but there is a difference. Subtitles usually assume the viewer can hear and translate or transcribe the speech. Captions, especially closed captions for the deaf and hard of hearing (often labelled SDH), also describe important sounds, like [door slams] or [music], and name speakers who are off screen.",
          "An SRT file is a sidecar: a separate file the player shows on top of the video, which viewers can turn on or off and which platforms like YouTube can index. Burnt-in, or open, captions are drawn into the picture itself during editing. Short-form videos often use burnt-in captions because many people watch with the sound off and the style is part of the look. Sidecar files are better for long videos, for accessibility, and when you want to offer several languages.",
          "You do not have to choose only one. A common workflow is to generate an SRT, check it, upload it to YouTube as a sidecar, and import the same file into a video editor to style burnt-in captions for the Shorts version.",
        ],
      },
      {
        heading: "Generating an SRT with Audio to Text",
        image: "/images/screens/audiototext-2.jpg",
        paragraphs: [
          "Both of my audio tools export real SRT files. For subtitles in the language that is spoken, use Audio to Text at audiototext.codelove.in. Drop in the video itself; the sound is taken out on your device, so you do not need to extract the audio first. Pick the spoken language and an engine, then press Convert to text.",
          "The engine affects how the cues are shaped. The Free engine runs Whisper in your browser and splits the speech at natural pauses into lines of at most 9 seconds, so each line is roughly one breath. Nothing is uploaded. The Gemini engine, which uses your own free Google API key and sends the audio from your browser to Google, is asked for one sentence or natural phrase per line, usually 2 to 8 seconds, with a new line whenever the speaker changes. Gemini lines usually need less splitting.",
          "Each transcript line becomes one SRT cue, with the start and end times written to the millisecond. When the text is right, open Download and choose Subtitles (.srt), or Web subtitles (.vtt) for players that need VTT.",
        ],
      },
      {
        heading: "Cleaning up the SRT before you upload",
        paragraphs: [
          "Automatic timing is a draft, not a finished file. Before downloading, play the video in the tool and read along. Fix misheard words, names and numbers directly in the line; every line is editable, and clicking a line jumps the player to it. The search box helps with names that appear many times.",
          "The tool does not wrap lines or split cues by character count for you. Each line is written as one cue, as spoken. So after downloading, look for long cues. Open the SRT in any text editor or a free subtitle editor, split cues that are much longer than two comfortable lines, and break long text into two lines at a natural point. If you split a cue in a plain text editor, remember to renumber the cues and give each new cue its own time line.",
          "Then test it properly. Put the SRT next to the video with the same file name, for example myvideo.mp4 and myvideo.srt, and open the video in VLC, which loads a matching subtitle file automatically. Watch the first minute and the last minute, and skim the middle. Check that the times still line up after any edits and that Tamil or Hindi text displays as letters rather than boxes.",
        ],
      },
      {
        heading: "English subtitles for a Tamil video",
        image: "/images/screens/audiotranslator-2.jpg",
        paragraphs: [
          "To reach viewers who do not speak the video's language, use Audio Translator at audiotranslator.codelove.in. It produces the same kind of timed lines, but each line carries a translation. With the Gemini engine, you see the original line and the English line side by side; with the Free engine, you get rough English only, made on your device.",
          "Open Download and pick which text to export: English, Original or Both. English gives a normal English subtitle file. Original gives the source-language transcript. Both puts the original line and the English line together in each cue, one above the other, which is useful for language learners or for checking the translation against the video.",
          "On YouTube, the best approach is usually to upload more than one file: the original-language SRT as the main subtitles and the English SRT as a second language. Viewers can then pick the track they want, and YouTube can use both.",
        ],
      },
      {
        heading: "Uploading your SRT to YouTube and editors",
        paragraphs: [
          "In YouTube Studio, open the video, go to its Subtitles page, add the language if it is not there yet, and choose to upload a file. Pick the option for a file with timing, since your SRT already has times. YouTube shows a preview where you can play the video with the subtitles and make small fixes before publishing.",
          "Most video editors import SRT too, including Premiere Pro and DaVinci Resolve, and many mobile editors. Importing gives you timed caption blocks on the timeline that you can style, which is the easiest way to make burnt-in captions without typing anything.",
          "Keep your final, checked SRT with the project. If you re-cut the video later, you will have to shift the times, and it is much faster to adjust a good file than to start again. And if you ever need just the plain text, for a blog post or show notes, the same tool exports it as text or as a Word document from the same transcript.",
        ],
      },
    ],
  },
];
