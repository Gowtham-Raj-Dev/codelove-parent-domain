import type { Article } from "./data";

/*
 * Long-form rewrites of three YouTube & Shorts guides (same slugs as before).
 * Tool settings quoted here come from the tools' own code:
 *  - Video Maker, videomaker.codelove.in → video-maker/src/engine/script.ts, gemini.ts, voice.ts,
 *    audio.ts (lip sync), export.ts, characters.ts + rico.ts, types.ts, components/Editor.tsx, lib/utubeflow.ts
 *  - UTubeFlow, utubeflow.codelove.in → youtube-for-all/src/lib/quota.ts, schedule.ts, settings.tsx,
 *    autopilot.ts, autopilot/Code.gs.txt, uploads.tsx, youtube.ts, pages/Upload.tsx, Settings.tsx, Guide.tsx
 */

export const youtubeGuidesB: Article[] = [
  {
    slug: "how-to-make-an-ai-cartoon-video-from-a-script",
    title: "How to Make an AI Cartoon Video from a Script (Free)",
    excerpt:
      "How to write a short cartoon dialogue that works on screen, then turn it into a talking video with AI voices, lip sync, captions and music. Script structure, line length, voices, export settings and YouTube's rules, step by step.",
    category: "YouTube & Shorts",
    readingTime: "",
    author: "Gowtham",
    published: "Nov 13, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-orange-500 to-amber-500",
    icon: "sparkles",
    featured: true,
    image: "/images/screens/videomaker-1.jpg",
    intro:
      "Short cartoon dialogues are one of the easiest video formats to make on your own: two or three characters, one small situation and a punch line. The hard part used to be the drawing, the animation and the voices. Today a browser tool can do most of that from a typed script, which moves the real work back to where it belongs: the writing. This guide first explains how to write a script that works as a short video, then walks through turning it into a finished MP4 with Video Maker, the free tool I built at videomaker.codelove.in. The writing advice works with any tool.",
    takeaways: [
      "Write the story first: a setup, one turn and a payoff, usually in 6 to 12 short lines.",
      "Keep each line under about 14 words. It sounds natural when spoken and the subtitle stays readable.",
      "In Video Maker every line is written as Name (mood): words. [bg: place] changes the scene and [pause: 1.5] adds a beat.",
      "Voices come from Google Gemini through your own free API key. Lines already recorded are reused, so small edits do not spend your limit again.",
      "Watch the export with sound before you post, and write every episode fresh. Repetitive, mass-produced uploads are a problem on YouTube.",
    ],
    content: [
      {
        heading: "Start with the story, not the tool",
        paragraphs: [
          "Most weak cartoon Shorts fail before any tool is opened. The idea is vague (\"a funny school video\"), so the lines wander and the ending has nothing to land on. Before you write a single line, finish this sentence: \"This is about X, who wants Y, and the surprise is Z.\" For example: a boy wants to hide his maths marks from his mother, and the surprise is that his little sister already told her.",
          "A short dialogue needs three parts. The setup tells us who is talking and what is going on, in one or two lines. The turn adds pressure: a question, a lie, a misunderstanding. The payoff is the last line, and it should change how we see everything before it. If you remove the last line and the video still makes sense, the payoff is not doing its job.",
          "Keep the cast small. Two characters is the easiest to follow on a phone screen, three is fine, and more than four usually means nobody gets a clear personality. Give each one a simple role the viewer understands at once: the strict parent, the lazy friend, the know-it-all child.",
          "Length follows the story. A dialogue Short usually works well at 6 to 12 lines. Short lines take a few seconds each, so that lands somewhere between half a minute and a minute with natural pauses. If your idea needs 30 lines, it may be two videos, or a regular long video rather than a Short.",
        ],
      },
      {
        heading: "Write lines for the ear and the screen",
        paragraphs: [
          "A script for a voiced video is read aloud, so write the way people talk, not the way people write essays. Short sentences. Everyday words. One thought per line. If you stumble when you say a line out loud, a synthetic voice will stumble too, and usually worse.",
          "Line length also matters for subtitles. On a vertical phone video, a subtitle longer than two short rows is hard to read before it disappears. Under about 14 words per line is a good rule. It is the same limit Video Maker gives its own AI writer, because it keeps both the voice and the captions comfortable. If a line runs long, split it into two turns, or give half of it to the other character as an interruption.",
          "Set up the joke and then stop. The punch line should be the shortest, clearest line in the script, and nobody should explain it afterwards. A reaction from the other character (a shocked face, a silence) does more than a line saying \"That's so funny\". In Video Maker the last line is treated as the punch line: when the Punch-line ending switch is on, the camera pushes in and the others react.",
          "Finally, read the whole script aloud once with a timer. It catches long lines, slow setups and soft endings in one go.",
        ],
      },
      {
        heading: "Write the script in Video Maker's format",
        image: "/images/screens/videomaker-2.jpg",
        paragraphs: [
          "Open videomaker.codelove.in/editor and go to the Script tab. Each line of the script is one turn, written as Name (mood): words. For example: Meena (happy): Amma, I came first in class! The mood is optional and changes the character's face. The moods it understands are normal, happy, sad, shocked, angry, proud, deadpan and sleepy, and a few spoken words like kovam or gussa are accepted for angry.",
          "Small commands on their own line control the scene. [bg: classroom] changes the place from that line on. [pause: 1.5] adds one and a half seconds of quiet before the next line, which is useful just before a punch line (pauses are capped at 10 seconds). [transition: fade] sets how the next shot comes in (cut, fade, slide or zoom), and [arm: point] or [look: camera] adjust a pose.",
          "If the subtitle should show different words from what the voice says, add a bar: spoken words | subtitle words. This is how Tanglish and Hinglish videos work, with the voice reading Tamil or Hindi script and the subtitle showing the same words in English letters. A line with no name belongs to whoever spoke last.",
          "There are two limits worth knowing. A script uses at most 40 lines, and a single line is cut at 320 letters. The editor tells you when either happens. If you hit them, the video is probably too long for a Short anyway.",
        ],
      },
      {
        heading: "Cast the characters, or go text only",
        paragraphs: [
          "Every name in the script is given a character automatically. If a name matches one of the built-in characters, such as Amma, Appa, Thatha, Chintu, Meena or Driver, that character plays it. Other names get a character that is still free, and you can swap anyone in the Cast tab. There are 66 characters in two drawing styles: 42 in the Classic style (round faces, big eyes) and 24 in the Slim style (long limbs, sleepy eyelids, deadpan faces).",
          "Each character comes with a default voice, and the Cast tab lets you choose a different one for any role. Pick voices that sound clearly different from each other. Two similar voices in a fast dialogue make viewers lose track of who is speaking, even with names on screen.",
          "Not every video needs characters. Switch the video type to Text only and the same script becomes big word-by-word captions on a plain screen or a background, usually read by a single narrator. This works well for facts, quotes, short stories and list videos, where the words matter more than the acting.",
        ],
      },
      {
        heading: "Add voices with your own Gemini key",
        paragraphs: [
          "The voices are made by Google's Gemini speech models using your own free API key. You create the key in Google AI Studio (the API Key tab has a direct link) and paste it into the editor. It is stored only in your browser, and the requests go from your browser straight to Google, not through a server of mine. You can add more than one key; when one key's free limit is used up, the editor moves on to the next by itself.",
          "Google's free limits count per key and per model, with a per-minute limit and a daily limit that resets at midnight Pacific time. The editor handles both: if a key is only resting for a minute, it waits and carries on; if the daily limit is used, it tells you when it resets. Gemini voices at most two speakers per request, so the editor records runs of up to six lines from one or two speakers together, which sounds like a real conversation, and then cuts them back into single lines. If you prefer, the Audio tab can record one request per line instead.",
          "Every recorded line is saved in your browser. Changing a colour, a caption style or the music never records anything again, and editing one line only records that line. Before you spend any of your limit, the Free Voice preview reads the script with your browser's built-in speech voice, which is enough to check timing.",
          "Lip sync is worked out from the recorded sound itself. The mouth opening follows how loud the voice is, and the mouth shape follows how bright or round the sound is. Because it does not depend on words, it works the same for Tamil, Hindi, Telugu or English.",
        ],
      },
      {
        heading: "Timing, captions, music and camera",
        paragraphs: [
          "Click any line on the timeline to edit it: who says it, the mood, the words, the subtitle, the pause before it, the scene and the transition. You can move lines earlier or later, duplicate, split or delete them, and the script text updates to match.",
          "In the Text tab, subtitles come in five styles (Pop, Karaoke, Box, Clean or Off) and three positions (Top, Middle, Bottom). Put them where they will not be covered by the platform's own buttons and title. On Shorts the bottom area is busy, which is why the default position is Top.",
          "The Audio tab has four built-in music beds (Smooth, Funny tiptoe, Chill and Suspense), your own track or no music, plus sound effects. Keep ducking switched on so the music gets quieter whenever someone speaks. The camera can stay Still, move Calmly, or Follow the speaker. For dialogue, following the speaker helps viewers on small screens see who is talking.",
        ],
      },
      {
        heading: "Export the video",
        paragraphs: [
          "In the Elements tab choose the shape: 9:16 for Shorts and Reels, 16:9 for regular YouTube videos, or 1:1 for square posts. Then in the Export tab pick a quality of 720p, 1080p, 1440p or 4K, at 30 or 60 frames per second. For Shorts, 1080p at 30 fps is a sensible default: sharp on phones, quick to render and a reasonable file size.",
          "The MP4 is drawn and encoded frame by frame inside your browser, so nothing is uploaded and there is no watermark. This uses the WebCodecs feature in Chrome and Edge. Browsers without it fall back to recording the video in real time as a WebM file.",
          "Next to the download button you can save the subtitles as an .srt file, which you can upload to YouTube as a caption track so viewers can switch captions on or off. Title & tags asks Gemini for a draft title, description and tags based on your script. Treat them as a starting point and rewrite them in your own words.",
          "To schedule the video, press Send to UTubeFlow. It opens UTubeFlow, my free YouTube uploader and scheduler, and hands the finished video over without downloading and re-uploading it.",
        ],
      },
      {
        heading: "Before you post: checks and YouTube's rules",
        paragraphs: [
          "Watch the whole export once with sound, on your phone if you can. Listen for words the voice says wrongly, especially names and English words inside Tamil or Hindi lines, and fix the spelling in the script.",
          "YouTube asks creators to disclose content that is meaningfully altered or synthetic and could be mistaken for real people, places or events. A clearly drawn cartoon is not realistic in that sense, but if you ever use a synthetic voice to imitate a real person, or make a realistic scene that did not happen, use the altered content setting in YouTube Studio. Either way, a short note in the description saying the voices are AI-generated is honest and costs nothing.",
          "The bigger risk for AI cartoon channels is YouTube's policy on mass-produced and repetitive content. Channels that upload many near-identical videos from one template, with only small changes, can be refused monetisation or have it removed. Use the tool for the production work, not the ideas. Write each episode around a new situation, keep characters consistent so the series has an identity, and make sure every video would still be worth watching if a person had animated it by hand.",
        ],
      },
    ],
  },
  {
    slug: "write-ai-video-scripts-in-tamil-tanglish-hindi",
    title: "AI Video Scripts in Tamil, Tanglish, Hindi or English — Done Right",
    excerpt:
      "How to write voice-over and dialogue scripts that sound natural in Tamil, Tanglish, Hindi, Hinglish or English: choosing the right letters for the voice, keeping Tanglish spelling consistent, prompting an AI, and checking every line before recording.",
    category: "YouTube & Shorts",
    readingTime: "",
    author: "Gowtham",
    published: "Nov 16, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-orange-500 to-amber-500",
    icon: "fileText",
    image: "/images/screens/videomaker-2.jpg",
    intro:
      "A synthetic voice reads exactly what is written, letter by letter. Give a Tamil voice a sentence typed in English letters and it often sounds like broken English. Let an AI pick the words without checking and a mother may end up calling her son \"Machan\". Writing scripts in Indian languages for AI voices is mostly about avoiding a handful of predictable mistakes. This guide explains them: which letters to use for the voice and for the subtitles, how to keep Tanglish and Hinglish spelling consistent, how to brief an AI writer, and how to check its output. The last part shows how Video Maker, my free tool at videomaker.codelove.in, handles each step.",
    takeaways: [
      "Decide the voice language and the subtitle letters before you write a single line.",
      "Voices should read native script (Tamil, Devanagari, Telugu). English letters are for subtitles, not for the voice.",
      "For Tanglish and Hinglish, write each line twice: spoken words | subtitle words.",
      "Pick one spelling for each Tanglish word and keep it for the whole video.",
      "Read every AI-written line aloud before you record. Check language, relationships, facts and tone.",
    ],
    content: [
      {
        heading: "Why the language decision comes first",
        paragraphs: [
          "Text-to-speech models decide how to pronounce a word mainly from the letters they are given. Tamil script tells the model it is reading Tamil. The same words typed in English letters, such as \"naan school-ku poren\", look like English with odd spelling, so many voices read them with English rules. The result is understandable but sounds foreign, and viewers notice within a second.",
          "Subtitles are a separate decision. Many viewers, especially younger ones and people living outside Tamil Nadu or the Hindi belt, speak the language fluently but read it slowly in its own script. For them, subtitles in English letters (Tanglish or Hinglish) are easier to follow. Others prefer native script. Neither is wrong; it depends on who you are making the video for.",
          "So there are really two choices: what the voice reads, and what the screen shows. Make both before writing. Changing language halfway through usually means rewriting every line.",
        ],
      },
      {
        heading: "Tamil, Tanglish, Hindi, Hinglish: what each one means",
        paragraphs: [
          "In practice there are four useful setups. Native for both: Tamil voice with Tamil subtitles, or Hindi voice with Devanagari subtitles. Native voice with Latin subtitles: Tamil voice with Tanglish subtitles, or Hindi voice with Hinglish subtitles. English for both. And other languages like Telugu, which work the same way as Tamil.",
          "The mixed setups need two versions of every line: one in native script for the voice, one in English letters for the screen. A simple way to keep them together is to write both on one row with a bar between them. For example: அம்மா, நான்தான் டீச்சரோட ஃபேவரிட் ஸ்டூடன்ட்! | Amma, naan thaan teacher-oda favourite student! The voice reads the left side and the subtitle shows the right side.",
          "Video Maker uses exactly this format. Its six language options are Tamil, Tanglish, English, Telugu, Hindi and Hinglish. Tamil, Hindi and Telugu use their own script for both voice and subtitles. Tanglish means a Tamil voice with English-letter subtitles, and Hinglish means a Hindi voice with English-letter subtitles, written as spoken | caption.",
        ],
      },
      {
        heading: "Write the spoken language, not the textbook",
        paragraphs: [
          "Written Tamil and spoken Tamil are quite different. A formal written sentence like நான் பள்ளிக்குச் செல்கிறேன் is correct, but in a family comedy nobody talks like that. People say நான் ஸ்கூலுக்கு போறேன். The same goes for Hindi, where everyday speech mixes in English words that a textbook would replace with formal Hindi ones. For dialogue, write the way your characters would actually speak at home or with friends. Keep formal language for news-style narration, if at all.",
          "English words that people really use in conversation (school, phone, exam, favourite) should stay in the spoken line, but written in the native script: ஸ்கூல், போன், எக்ஸாம். That way the voice says them the way a Tamil speaker would, not the way an American would.",
          "Write numbers, dates and short forms as words. \"2nd\", \"Rs 500\" or \"Dr.\" can be read in surprising ways. Write இரண்டாவது, ஐநூறு ரூபாய் or டாக்டர் instead. Punctuation matters too. A comma gives a short breath, a full stop a longer one, and a question mark changes the tone at the end. If a line sounds rushed, a comma in the right place often fixes it.",
          "Keep lines short, around 14 words or fewer. Short lines are easier to voice naturally, easier to subtitle and easier for viewers to follow on a phone.",
        ],
      },
      {
        heading: "Keep Tanglish and Hinglish spelling consistent",
        paragraphs: [
          "There is no official spelling for Tanglish or Hinglish. One person writes \"enna\", another \"yenna\". One writes the Tamil ழ as \"zh\" (vazhai), another as \"l\" (valai). Any of these is fine on its own. The problem is mixing them in the same video, where the same word appears two ways and the viewer has to stop and decode it.",
          "Make a small style sheet before you start a series and keep it. Decide how you write long vowels (\"aa\" and \"ee\", as in paaru and veedu), how you write ழ, whether you use \"th\" or \"t\" for the soft Tamil த, and how you attach Tamil endings to English words. A hyphen keeps the English word readable: class-la, teacher-oda, phone-ah. For Hinglish, decide between \"hai\" and \"he\", \"kyun\" and \"kyu\", \"nahi\" and \"nahin\", and stick to one.",
          "English words inside Tanglish or Hinglish subtitles should keep their normal English spelling (favourite, exam, disturb), not phonetic versions. Readers recognise them faster that way.",
          "Finally, keep each subtitle short enough to read in the time it stays on screen. If the subtitle side is much longer than the spoken side, the spoken line is probably too long as well. Split it.",
        ],
      },
      {
        heading: "Get relationships and forms of address right",
        paragraphs: [
          "Indian languages carry relationships inside the words. Tamil has Amma, Appa, Thatha, Paati, Akka, Anna, Thambi, Mama and many more, and each one says exactly who is speaking to whom. Hindi has the same, plus the choice between aap, tum and tu, which shows respect or closeness. AI writers often get these wrong because they treat names as labels.",
          "The classic mistake is a friendship word in a family scene. Machan is something friends of the same age say to each other. A parent would call a child kanna, da, di or by name. A child calls a parent Amma and Appa, not by a first name. A student talks to a teacher with respect forms (-nga endings in Tamil, aap in Hindi), even in a comedy.",
          "Also watch the region and the setting. Chennai Tamil, Madurai Tamil and Coimbatore Tamil differ in words and endings, and a village scene sounds different from an office scene. Pick one and keep the whole video in it. If you are not sure how a phrase sounds in a region, ask someone from there before you publish.",
        ],
      },
      {
        heading: "Brief the AI writer properly",
        paragraphs: [
          "An AI writes a much better script when the request is specific. A good brief includes the topic in one sentence, the tone (funny, emotional, educational), the number of lines, the number of characters and who they are, the language rule for each line, the exact output format, and what the last line should do. Saying \"set it up, don't explain it\" for a punch line helps more than you would think.",
          "Video Maker's Write with AI box (in the Design tab or the Script tab) builds that brief for you. You choose the voice and subtitle language, describe the topic, pick a tone (funny, emotional, motivational, educational, spooky-funny, romantic comedy or sarcastic), a length from 4 to 20 lines, and 1 to 5 people. The prompt it sends tells the AI who each character is (Amma is a mother, Chintu a small boy, Machan a goofy friend), asks for lines under 14 words, a title hook under 45 characters that does not give the ending away, and spells out the relationship rule above. You can let the AI pick who fits the story, or keep your current cast.",
          "With a Gemini key, the script appears line by line as it is written, using your own key. Without one, or if you prefer another assistant, choose Copy & paste: copy the ready-made prompt, open ChatGPT, Claude or Gemini, and paste the whole reply back. The editor strips the chatter around it, numbering, bold names, quotes and stage directions, and keeps only the lines in the right format.",
        ],
      },
      {
        heading: "Check every line before recording",
        paragraphs: [
          "AI output always needs a human read. Go through it for four things. Language: is every spoken line in the right script, and does every mixed-language line have a subtitle after the bar? Meaning: does the subtitle actually say the same thing as the spoken line, or has it drifted? Relationships: are the forms of address right for who is talking? Facts and tone: is anything stated as fact that you have not checked, and is it something you would be comfortable showing a family audience?",
          "Video Maker never uses an AI script straight away. It opens a Check the script view showing every line, who plays whom, the title and roughly how many seconds the video will be. It compares the letters of each spoken line with the chosen language. A Tamil video needs Tamil letters, an English video needs English, and a Tanglish or Hinglish line needs an English-letter subtitle after the bar. Any line that fails is flagged, and Fix with Gemini rewrites only the language of those lines while keeping the same speakers, moods, order and jokes.",
          "Read the script aloud once, even after the check passes. Then use the free voice preview, which uses your browser's own speech voice and spends nothing, to check the timing. Record with the AI voice only when the words are final. In Video Maker, recorded lines are saved in your browser, so a later edit records only the line you changed.",
        ],
      },
      {
        heading: "Honesty and originality on YouTube",
        paragraphs: [
          "If you publish these videos on YouTube, two of its rules matter. First, content that is realistic and meaningfully altered or synthetic, such as a voice made to sound like a real person, or a realistic event that never happened, has to be disclosed using the setting in YouTube Studio. A cartoon dialogue with clearly fictional characters is not realistic in that sense, but noting in the description that the voices are AI-generated is still good practice.",
          "Second, YouTube does not want channels built on mass-produced, repetitive videos. An AI can write a script in seconds, which makes it tempting to publish dozens that differ only in a few words. Those channels tend to run into monetisation problems. Use AI to draft and speed up the work, then bring your own ideas, your own jokes and your own knowledge of how people around you talk. That local detail is the part an AI cannot invent, and it is what makes a Tamil or Hindi video feel real.",
        ],
      },
    ],
  },
  {
    slug: "how-to-schedule-youtube-shorts-in-bulk-for-free",
    title: "How to Schedule YouTube Videos and Shorts in Bulk — for Free",
    excerpt:
      "Batch your Shorts and let them publish on a fixed timetable. How scheduling works in YouTube Studio, what the YouTube API quota really allows (about six uploads a day), and how to queue a whole folder so it uploads even with your PC switched off.",
    category: "YouTube & Shorts",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 22, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-red-500 to-rose-600",
    icon: "youtube",
    featured: true,
    image: "/images/screens/utubeflow-1.jpg",
    intro:
      "Posting on a regular timetable is easier when you separate making from publishing. You make a week of Shorts in one sitting, then let them go live one by one at set times. YouTube supports scheduling for free, both in YouTube Studio and through its API, but each route has limits that are easy to miss: how many files you can handle at once, how much of the daily API quota an upload uses, and what happens if your computer is off. This guide explains those limits in plain numbers, then shows how I schedule a whole folder with UTubeFlow, the free scheduler I built at utubeflow.codelove.in.",
    takeaways: [
      "YouTube Studio can schedule any video for free. It is the simplest option for a few uploads a week.",
      "The YouTube Data API gives a project 10,000 quota units a day by default, and one upload costs 1,600 units: about six uploads a day.",
      "A scheduled upload is a private video with a publish time. YouTube flips it to public at that minute.",
      "UTubeFlow assigns daily time slots, copies files to your own Google Drive, and a script in your own account uploads them, even with your PC off.",
      "Batch the work, not the ideas. A full queue of near-identical videos helps nobody.",
    ],
    content: [
      {
        heading: "Why batch and schedule at all",
        paragraphs: [
          "Making videos and publishing them need different kinds of attention. Writing, recording and editing go best in long, focused blocks. Publishing is a small task that has to happen at the right time, often when you are busy with something else. Splitting the two means you can make five or ten Shorts on a free day and let them go out across the week.",
          "A fixed timetable also helps the people who watch you. If new videos usually appear at the same times, regular viewers learn when to look. It does not guarantee more views, and no scheduling tool can promise that. What it does is take one source of stress out of your week and make sure a busy day does not leave a gap.",
          "Pick times that suit your audience. YouTube Studio's Analytics tab has a \"When your viewers are on YouTube\" chart once your channel has enough data. Until then, start with two or three sensible times in your viewers' main time zone and adjust later.",
        ],
      },
      {
        heading: "The built-in way: scheduling in YouTube Studio",
        paragraphs: [
          "YouTube Studio has scheduling built in, and for many channels it is all you need. Upload a video, fill in the details, and on the Visibility step choose Schedule instead of Public, then pick a date and time. Until then the video stays private, and at that time YouTube makes it public on its own. Your computer does not need to be on.",
          "Studio lets you select several files at once (up to 15 at a time), but each video still needs its title, description, audience setting and schedule set one by one. For three or four videos a week that is fine. For thirty, it becomes an evening of clicking. The YouTube mobile app can also schedule uploads, which is handy for Shorts recorded on your phone.",
          "A few details apply whichever way you upload. Shorts can now be up to three minutes long and should be vertical or square. The title can be up to 100 characters, the description up to 5,000 characters, and tags together up to 500 characters. Setting the audience (made for kids or not) is required, and custom thumbnails need a verified channel.",
        ],
      },
      {
        heading: "How API scheduling and the daily quota work",
        paragraphs: [
          "Tools that schedule many videos for you use the YouTube Data API. Scheduling through the API works exactly like Studio: the tool uploads the video as private and sets a publish time (publishAt), and YouTube publishes it at that minute. The video must be uploaded before its publish time, so whatever does the uploading has to run in time.",
          "The limit is the quota. By Google's documentation, each Google Cloud project gets 10,000 quota units a day by default, and one video upload (videos.insert) costs 1,600 units. Setting a custom thumbnail costs another 50. So a project can upload about six videos a day: 6 × 1,600 = 9,600 units, and a seventh would go over. The quota resets at midnight Pacific time, which can be the middle of your day depending on where you live. You can apply to Google for a higher quota, but that involves a review.",
          "This is also why a shared app with one big quota for everyone is fragile: a few heavy users can use up the day for all. When each person uses their own free Cloud project, their roughly six uploads a day are theirs alone. Six a day is still plenty for most channels: three Shorts a day is about 90 a month.",
          "One more thing Google's documentation states: videos uploaded through API projects that have not been through YouTube's API audit can be restricted to private viewing. If a test upload ends up locked as private, the fix is to submit the free YouTube API audit form for your project. Always test with one video before you queue a month of them.",
        ],
      },
      {
        heading: "Setting up UTubeFlow (one time)",
        image: "/images/screens/utubeflow-1.jpg",
        paragraphs: [
          "UTubeFlow is built on that own-project idea. You sign in at utubeflow.codelove.in with Google, and the setup guide walks you through creating a free Google Cloud project, switching on the four APIs it needs (YouTube, Drive, Sheets and Apps Script) with one link, setting up the consent screen, adding yourself as a test user, and creating an OAuth Client ID that you paste into Settings. The guide estimates about eight minutes for this part.",
          "Two steps cause most setup errors, and the guide flags both. If you skip adding your Gmail as a test user, Google shows \"Access blocked … Error 403: access_denied\". And the Client ID's authorised JavaScript origin must match the site address exactly, with no slash at the end. You leave the app in Testing mode; you do not need Google's app review for your own channel.",
          "The second part, Autopilot, takes about three more minutes. You switch on the Google Apps Script API in your account settings, allow Google Drive, and click Create Autopilot. UTubeFlow then makes three things inside your own Google account: a private Drive folder for the video files, a queue sheet listing what to upload and when, and a small Apps Script. UTubeFlow can only see the files it creates in your Drive. Click Activate, approve the script, and Settings shows a green check for each part.",
        ],
      },
      {
        heading: "Choose your daily time slots",
        paragraphs: [
          "In Settings, Daily time slots holds the times your videos should go live, in your browser's time zone. There are presets for 1, 2, 3 or 4 a day. The 3-a-day default is 8:00 AM, 1:00 PM and 6:30 PM, and you can add or change any time.",
          "Every new video takes the next free slot. UTubeFlow looks at everything already scheduled or queued, skips times that are taken, and searches up to 90 days ahead. A publish time must be at least 15 minutes in the future, which leaves room for the upload itself. Because Autopilot uploads at most six videos a day, which fits the quota maths above, it does not make sense to set more than six slots a day.",
          "The same page holds your upload defaults: visibility (public by default), category (People & Blogs by default), made for kids, default tags, a description footer added to every video, whether to notify subscribers, and whether #Shorts is added to Shorts automatically.",
        ],
      },
      {
        heading: "Add a folder of Shorts",
        image: "/images/screens/utubeflow-3.jpg",
        paragraphs: [
          "Open Upload Shorts (or Upload Videos for long ones) and drop in as many files as you like. Each title is filled in from its file name, with underscores and dashes turned into spaces, so naming files well before you start saves real time. You can then edit every title in the list, add a description per video, and set shared tags.",
          "UTubeFlow checks the same limits YouTube does before anything is sent: titles of 100 characters or less, no < or > in titles or descriptions, a description of 5,000 characters or less including your footer, and tags within 500 characters. For Shorts it warns you if a video is horizontal or longer than three minutes. Long videos can carry a custom thumbnail. Note that YouTube only accepts custom thumbnails from verified channels.",
          "Choose Schedule, and with several videos selected each one is given the next free slot in order. Then click Add to Autopilot. If you need a video out straight away, Publish now uploads it from your browser instead. Those browser uploads count against the same daily quota, and UTubeFlow keeps a local estimate so it can warn you before you run out.",
        ],
      },
      {
        heading: "What happens after you close the laptop",
        paragraphs: [
          "Keep the tab open only while the files are copied to your Google Drive. The uploads panel shows progress for each file. After that, the Apps Script in your account takes over. Every 30 minutes it reads the queue sheet, picks videos whose publish time is within the next 26 hours, and uploads each one from Drive to YouTube as a private video with its publish time set. YouTube then makes it public at that exact minute.",
          "The script is built for long files and bad moments. It uploads in 16 MB pieces and resumes an unfinished upload on its next run (Apps Script stops any run after six minutes). It also stops for the day when the quota is used up and carries on after the reset. By default it moves each file to the Drive trash once it is on YouTube, so your free 15 GB of Drive space does not fill up. You can keep the files instead in Settings. Errors are written back to the queue, and you see them in UTubeFlow.",
          "Video Maker and VideoCut are built into UTubeFlow too: make a cartoon video, or cut a long video into Shorts, and the results land in Ready to Post, ready to schedule.",
        ],
      },
      {
        heading: "Schedule responsibly",
        paragraphs: [
          "Scheduling tools make it easy to publish a lot. That is useful only if every video is worth watching. YouTube's policies on repetitive and mass-produced content apply however the videos are uploaded. A queue full of near-identical clips can cost a channel its monetisation, and it rarely builds an audience anyway.",
          "Before adding a batch, watch each video once, check titles for typos (they are hard to fix in bulk later), and make sure descriptions are accurate. If a video uses realistic AI-generated people, voices or events, set the altered or synthetic content option in YouTube Studio. UTubeFlow does not set that option for you. And look at your scheduled list every few days. A topic that made sense last week may not make sense today, and moving or removing a video before it goes live takes only seconds.",
        ],
      },
    ],
  },
];
