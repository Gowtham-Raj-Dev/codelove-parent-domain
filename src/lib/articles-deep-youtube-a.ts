import type { Article } from "./data";

/*
 * Long-form rewrites of three YouTube & Shorts guides (same slugs as before).
 * Tool settings quoted here come from the tools' own code:
 *  - Video Cut, videocut.codelove.in → video-cut/src/lib/editor.ts (split, framing, export),
 *    src/components/VideoEditor.tsx (Clips / Frame / export options), src/lib/ai-clips.ts (Auto-Reframe,
 *    Auto Frame speaker path, clip plans), src/components/CreateShortsModal.tsx, src/lib/subtitles.ts,
 *    src/components/CaptionsPanel.tsx, src/lib/ffmpeg-processor.ts (audio tracks, lossless cuts)
 *  - UTubeFlow, utubeflow.codelove.in → youtube-for-all/src/lib/schedule.ts, settings.tsx, quota.ts,
 *    autopilot.ts + autopilot/Code.gs.txt, src/pages/Ready.tsx, Cut.tsx, Maker.tsx, Settings.tsx, Upload.tsx
 */

export const youtubeGuidesA: Article[] = [
  {
    slug: "how-to-cut-a-long-video-into-youtube-shorts",
    title: "How to Cut a Long Video into YouTube Shorts (Free, in Your Browser)",
    excerpt:
      "What counts as a Short today, how to pick moments that work on their own, how to start and end a clip, and a step-by-step walkthrough of splitting, framing and exporting in a free browser editor.",
    category: "YouTube & Shorts",
    readingTime: "",
    author: "Gowtham",
    published: "Nov 6, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-orange-500 to-rose-600",
    icon: "scissors",
    featured: true,
    image: "/images/screens/videocut-1.jpg",
    intro:
      "Most long videos already contain a few good Shorts: a podcast answer that lands, a tutorial step that solves one problem, a funny moment in a stream. Getting them out is the slow part. You have to find the moments, cut them cleanly, reframe a wide picture for a tall phone screen and export every clip. This guide covers the whole job: what YouTube counts as a Short today, how to choose moments people will actually watch, how to start and end a clip, and then a step-by-step walkthrough in Video Cut, the free browser editor I built at videocut.codelove.in.",
    takeaways: [
      "Shorts can be up to 3 minutes long (since October 2024) if the video is vertical or square. 1080 × 1920 is the standard vertical size.",
      "Cut your own material, or add real commentary and editing of your own. Re-posting other people's clips leads to claims and monetization problems.",
      "A good Short makes sense on its own: one idea, a strong first second or two, and a real ending.",
      "Fixed-length splitting is fast for series. Hand-picked moments usually make better standalone Shorts.",
      "In Video Cut, the Clips tab splits by 15 to 60 second parts, equal parts or by hand, and every part exports as its own MP4 or in one ZIP.",
    ],
    content: [
      {
        heading: "What counts as a YouTube Short today",
        paragraphs: [
          "YouTube treats an upload as a Short when it is vertical or square and no longer than 3 minutes. The limit was 60 seconds until October 15, 2024, when YouTube raised it to 3 minutes. A horizontal video stays a regular video whatever its length, so the shape matters as much as the duration.",
          "The standard frame is 9:16: 1080 pixels wide and 1920 pixels tall for full HD. A square 1:1 video is also accepted as a Short, but it leaves empty space on a phone screen, so most creators reframe to 9:16. If your source is 16:9, you have to decide how to fill the tall frame: blur the background, crop to the subject or add solid bars. That choice has its own guide on this site.",
          "Longer is allowed, but not automatically better. A viewer in the Shorts feed decides within a second or two whether to keep watching, and every extra second has to earn its place. Use the full 3 minutes only when the content needs it, such as a complete tip or a full answer.",
          "One rule to know before you cut anything with music or film in it: YouTube has said that Shorts longer than one minute with an active Content ID claim are blocked. If a clip contains music or footage you do not own, the safe choice is not to use it.",
        ],
      },
      {
        heading: "Start with material you have the right to use",
        paragraphs: [
          "The simplest case is cutting your own long videos: your podcast, your tutorial, your stream. You own the footage, nobody can claim it, and the Shorts point viewers back to the full video. This is what clipping tools are best at.",
          "Clipping other people's content is a different matter. YouTube's Partner Program has a reused-content policy: channels that mainly re-upload material from elsewhere, without meaningful commentary, editing or explanation of their own, can be refused monetization or lose it. Movie scenes, TV episodes and other creators' videos also bring copyright claims and strikes. Cropping to vertical and adding captions does not make someone else's clip yours.",
          "If you work with material you do not own, get permission first and add something real: your voice-over, your explanation, a reaction with its own point, or a comparison that needs your editing. A useful test is to ask whether the Short would still be worth watching if the original video did not exist. If the answer is no, it is probably reused content.",
        ],
      },
      {
        heading: "How to find moments worth cutting",
        paragraphs: [
          "A good Short is a complete little unit: one question and its answer, one mistake and its fix, one claim and its proof, one story and its punchline. When you scan a long video, look for places where a single idea starts and finishes within a minute or so, without needing anything that came before.",
          "Watching at 1.5x speed with notes works, but reading a transcript is faster. Skim it for moments where the speaker gives a number, a strong opinion, a short story or a clear step. Moments that depend on 'as I said earlier' or on a slide the viewer cannot see make poor Shorts.",
          "Write down the start and end time of each moment, plus a one-line description. That list becomes your titles later. Aim for quality over count: eight clips that each make sense alone are worth more than thirty slices that only work in order.",
          "Audio energy is a useful hint as well. Laughter, a raised voice or a sudden change of pace often marks a moment people react to. It is not a guarantee, which is why any automatic suggestion should be watched before it is posted.",
        ],
      },
      {
        heading: "Start fast, end clean",
        paragraphs: [
          "The first second decides most swipes. Start on the line that makes people curious, not on the greeting or the build-up. If the best sentence sits in the middle of an answer, it is often fine to start there and let an on-screen line give the context. You can check how this works later: YouTube Studio shows, for each Short, how many viewers chose to watch it and how many swiped away.",
          "Cut on sentence boundaries. Starting mid-word, or ending before the point lands, feels broken. Leave a few frames of breathing room at both ends.",
          "Shorts loop automatically, so think about the last second too. A clip that ends on the payoff and cuts straight back to a strong opening line can feel like one continuous piece. A clip that trails off into 'so, yeah' wastes the loop.",
        ],
      },
      {
        heading: "Fixed lengths or hand-picked moments",
        paragraphs: [
          "There are two ways to split a long video. The first is mechanical: cut it into pieces of, say, 30 or 60 seconds and post them as Part 1, Part 2 and so on. It is fast, and it suits content that is interesting all the way through, such as a walk-through, a build video or a story told in chapters.",
          "The weakness is that the Shorts feed does not show your clips in order. Someone who meets Part 7 first may have no idea what is going on. Cut points also land in the middle of sentences unless you adjust them. If you go this way, move each cut to the nearest pause and put a short label on screen so every part has some context.",
          "The second way is picking moments by hand from your list. It takes longer, but each clip is chosen to work alone. For most talking-head content, a handful of hand-picked moments beats a full mechanical split. You can also combine the two: split mechanically, delete the weak parts and fine-tune the rest.",
        ],
      },
      {
        heading: "Step by step: cutting Shorts in Video Cut",
        image: "/images/screens/videocut-2.jpg",
        paragraphs: [
          "1. Open videocut.codelove.in and open the studio. Choose an MP4, MOV, MKV or WebM file, or drag it onto the screen. The video is processed in your own browser by a WebAssembly build of FFmpeg, so the file stays on your device at full quality. How fast very large files open depends on your computer's memory.",
          "2. If the file has several audio tracks, the Video tab lists them by language, for example Tamil, Hindi, Telugu or English, and lets you hear each one. The preview plays the first few minutes in that language; the export uses the full track. This is useful for your own videos recorded or dubbed in more than one language.",
          "3. Open the Clips tab. Under How to split there are four modes. Shorts cuts the video into parts of 15, 30, 45 or 60 seconds, and a slider allows anything from 5 to 180 seconds per part; a leftover under 1.5 seconds joins the last part instead of becoming a tiny clip. Equal splits the video into 2 to 20 parts of the same length. Manual lets you play to a moment and press S to split there, then drag the edges of each part on the timeline. AI Viral reads the speech, or only the loudness with the quick scan, and suggests clips scored from 0 to 100. Treat that score as a way to sort suggestions, not as a prediction.",
          "4. Review the parts list. Each part has a play button, a checkbox to leave it out of the export, and its own title and description fields. Title every part fills all titles at once from a pattern; the default is {name} - Part {n}, where {name} is the video name and {n} the part number. Rewrite the titles of your best clips by hand, because a descriptive title helps more than a number.",
        ],
      },
      {
        heading: "Frame, captions and the safe zone",
        paragraphs: [
          "Before exporting, open the Frame tab and choose 9:16. Under Fit the video you can pick Blur fill, Color bars or Zoom & crop, and the AI Auto-Reframe Speaker button looks for a face in the current frame and places the crop around it. The same frame applies to every part, so check a few parts after you change it.",
          "Captions matter for Shorts because many people watch with the sound low or off. The Captions tab can turn the speech into timed captions with a Whisper speech model that runs in the browser, or with Gemini, Groq or OpenAI if you paste your own API key (in that case the audio goes to that service). You can edit every line, change the font and set how many words appear at a time. The default is 3 words, upper case, placed at 78% of the frame height.",
          "Keep YouTube's own buttons in mind when you place text. On a phone, the channel name, title and subscribe button sit over the bottom of a Short, and the like, comment and share buttons run down the right side. Anything important in roughly the bottom fifth or along the right edge can be covered. If captions feel crowded at the bottom, use the Middle preset or drag them a little higher on the preview.",
          "For a series, a text layer with {n} in it, such as PART {n}, shows the right number on each exported part. Place it near the top, away from the buttons.",
        ],
      },
      {
        heading: "Export, download or send to a scheduler",
        paragraphs: [
          "Press Export. With more than one part you can choose Separate clips, one MP4 per part, or One video, which joins the parts. Resolution can be 1080p, 720p or 480p, and quality High, Balanced or Small file. The defaults are 720p and Balanced, because every reframed clip is encoded on your own computer and 1080p takes noticeably longer. Choose 1080p when the source is sharp enough to benefit.",
          "If a part is only trimmed, with no reframing, text or captions, Video Cut copies the video stream instead of re-encoding it. That is much faster and keeps the original quality, and the result is marked as original quality. Such cuts start on a keyframe, so they can run a fraction of a second longer than you set.",
          "When rendering finishes, Download ZIP saves every clip with a numbered file name, plus a clips_info.txt file that lists each clip's title, length and description. If you schedule with UTubeFlow, Send to UTubeFlow passes the clips straight into its upload list instead. Vertical clips arrive as Shorts and wide ones as normal videos.",
        ],
      },
      {
        heading: "A quick checklist before you post",
        paragraphs: [
          "Does the clip make sense to someone who has never seen the full video? Does something interesting happen in the first two seconds? Does it end on the point rather than trailing off? Are the captions correct, readable and clear of the bottom and right edges? Is the audio in the right language and at a sensible level?",
          "Then the policy questions. Is this your footage, or do you have permission and your own commentary or editing on top? Is there music you do not own? If every answer is fine, the Short is ready. Post a few, see which ones viewers keep watching, and let that guide your next picks.",
        ],
      },
    ],
  },
  {
    slug: "landscape-video-to-vertical-shorts-blur-crop-letterbox",
    title: "Landscape to Vertical: Blur Fill vs Crop vs Letterbox for Shorts",
    excerpt:
      "Three ways to fit a 16:9 video into a 9:16 Short, what each one costs in real numbers, how face-following crops work, and which method suits talking heads, gameplay, slides and screen recordings.",
    category: "YouTube & Shorts",
    readingTime: "",
    author: "Gowtham",
    published: "Nov 8, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-orange-500 to-rose-600",
    icon: "smartphone",
    image: "/images/screens/videocut-1.jpg",
    intro:
      "Most footage people already have is wide: screen recordings, interviews, gameplay, webinars, phone videos shot sideways. Shorts, Reels and TikTok are tall. Turning a 16:9 picture into a 9:16 frame always costs something: either you lose the sides of the picture or you leave space around it that has to be filled. This guide explains the three standard ways to handle that, what each one costs in numbers, when each looks best, and how to try them in Video Cut, the free browser editor I built at videocut.codelove.in.",
    takeaways: [
      "A 16:9 picture fitted into a 9:16 frame covers only about a third of it. Cropping to fill the frame keeps only about a third of the original width.",
      "Blur fill keeps the whole picture and fills the empty space with a blurred copy. It suits most wide footage.",
      "Crop fills the screen but loses the sides. It works for one subject, especially with a frame that follows the speaker.",
      "Letterbox (solid bars) is the plainest option and the best one for slides, code and screen recordings.",
      "A 9:16 crop of 1080p footage has only about 608 pixels of real width, so expect some softness unless you start from 4K.",
    ],
    content: [
      {
        heading: "Why 16:9 does not fit 9:16",
        paragraphs: [
          "A 16:9 frame is 1.78 times wider than it is tall. A 9:16 frame is 1.78 times taller than it is wide. The two shapes are exact opposites, and the mismatch is large: the ratio between them is 81 to 256, or about 0.32.",
          "That number shows up whichever method you choose. If you fit the whole wide picture into a 1080 × 1920 frame, it becomes 1080 × 608 pixels and covers about 32% of the frame. The other 68% has to be filled with something. If you instead scale the picture up until it fills the full 1920-pixel height, it becomes about 3413 pixels wide, and only the middle 1080 pixels fit on screen. Again you keep about 32%, this time of the picture's width.",
          "So there is no free option. Every approach is a trade between seeing all of the picture and filling all of the screen. The right trade depends on what is in the shot.",
        ],
      },
      {
        heading: "Blur fill: the whole picture, no empty bars",
        paragraphs: [
          "Blur fill places the full wide video in the middle of the tall frame. Behind it, a second copy of the same video is enlarged to cover the whole frame, blurred heavily and darkened. The colours and movement above and below match the main picture, so the frame never looks empty, and nothing from the original is cut away.",
          "It is the safest default for wide footage: talking heads filmed wide, two people at a table, gameplay with a HUD at the edges, tutorials where the whole screen matters. The trade-off is that the real picture is small, a band about a third of the screen tall, so small details and text inside the video are harder to read on a phone.",
          "In Video Cut, Blur fill is one of three options under Fit the video once you choose 9:16, and it is the default. The Blur strength slider goes from 5 to 60 px, starting at 25. The background copy is dimmed to 70% brightness so the main picture stands out. To keep exports quick, the blur is calculated on a quarter-size copy and scaled up, which looks the same because the result is blurred anyway.",
          "The blurred areas above and below are also good places for a title and captions, because they hold no important detail. Light text with an outline reads well on them.",
        ],
      },
      {
        heading: "Crop: fill the screen with the subject",
        paragraphs: [
          "Crop, called Zoom & crop in Video Cut, scales the video up until it fills the whole 9:16 frame and cuts off whatever is outside. The result looks native on a phone, edge to edge, with nothing artificial in the frame. The cost, as worked out above, is about two thirds of the width.",
          "It works when the important thing stays in one area: one person speaking to the camera, a product on a table, a single player in the middle of the shot. It fails when the action is spread out, such as two people talking side by side, a wide landscape or a screen recording, because the crop can only show one part at a time.",
          "A centre crop is only a starting point. Zoom & crop adds a Zoom slider from 1x to 3x and two position sliders, Move left / right and Move up / down, so you can place the crop over the subject rather than the middle. The preview and the export use the same framing maths, so what you see on the canvas is what gets rendered.",
        ],
      },
      {
        heading: "Crops that follow the speaker",
        paragraphs: [
          "The problem with a fixed crop is movement. If the speaker leans or walks, or the camera cuts to another person, a fixed crop can end up framing an empty chair. Auto-reframing tools solve this by detecting faces and moving the crop over time, the way a camera operator would.",
          "Video Cut has two versions of this. In the editor's Frame tab, AI Auto-Reframe Speaker looks at the current frame and finds the largest face, using Google's MediaPipe face detector, the browser's own face detector where one exists, or a fallback that looks for the busiest, skin-toned area. It also notices black bars at the top and bottom of the source and zooms past them. The result is a fixed crop that suits that moment.",
          "The Create Shorts window goes further with Cut + Auto Frame. For each Short it checks for a face about every one to two seconds and builds a path for the crop. The crop holds still while the speaker stays roughly in place and makes a short, smooth move of about 0.6 seconds when they shift, instead of jittering after every small movement. Seconds where no face is found keep the last position, and if no face appears at all, the Short falls back to a fixed centred frame.",
          "Face tracking has limits. It follows the biggest face, which is not always the person talking, so a wide two-person shot can still frame the wrong one. It needs a visible face, so it does nothing useful for gameplay, slides or hands-only cooking videos. Always watch the result before posting.",
        ],
      },
      {
        heading: "Letterbox: everything visible, plainly",
        paragraphs: [
          "Letterbox places the full picture in the middle with solid bars above and below. Like blur fill it keeps every pixel, but without the moving background. In Video Cut it is called Color bars, with black, white and three greys as quick choices plus a custom colour picker.",
          "This is the right choice for content where the edges carry information: slides, code, spreadsheets, charts, subtitles burned into the original, or screen recordings with menus on both sides. A blurred background behind a code editor looks busy and adds nothing, while a plain dark bar keeps attention on the code.",
          "The large bars are useful space. Put a clear title in the top bar that says what the clip is about and captions just under the picture, and the Short reads well even on mute. A brand colour can work, but a dark neutral is easier on the eyes and keeps text readable.",
        ],
      },
      {
        heading: "Square and 4:5 as a middle ground",
        paragraphs: [
          "Vertical is not the only option. YouTube also treats square videos up to 3 minutes as Shorts, and Instagram's feed uses 4:5. Cropping a 16:9 video to 1:1 keeps about 56% of its width instead of 32%, so much more of the scene survives, at the cost of empty space on a tall phone screen.",
          "Video Cut offers Original, 9:16, 1:1, 4:5 and 16:9 under Frame size, and the same three fit options work with each. A square crop can be a good compromise for two-person shots that do not survive a 9:16 crop.",
        ],
      },
      {
        heading: "What cropping does to sharpness",
        paragraphs: [
          "Cropping throws away pixels, and the ones that remain are stretched. A 1080p source has 1080 rows of pixels, and a 9:16 crop of its full height is about 608 pixels wide. To fill a 1080 × 1920 frame, those 608 × 1080 real pixels are scaled up about 1.78 times, so a crop of 1080p footage is softer than the original. Zooming in further makes it softer still.",
          "A 4K source is different. Its 9:16 crop is about 1215 × 2160 pixels, more than a full HD vertical frame needs, so it stays sharp. If you plan to cut Shorts from your recordings regularly, recording in 4K, or keeping the subject in the centre third of the frame while filming, pays off later.",
          "With blur fill and bars, the main picture is scaled down to 1080 pixels wide, so sharpness is not a problem; only its small size is. Video Cut exports at 1080p, 720p or 480p, with 720p as the default because rendering happens on your own computer. For a crop from 1080p footage, 720p often loses little real detail, because the crop does not have much more to give.",
        ],
      },
      {
        heading: "Captions and safe zones in each mode",
        paragraphs: [
          "On a phone, YouTube places the title, channel name and subscribe button over the bottom of a Short, and the like, comment and share buttons along the right edge. Whatever mode you use, keep faces, key text and captions out of roughly the bottom fifth and away from the right edge.",
          "With a crop, captions sit on top of the picture, so give them an outline or a background box. With blur fill and bars, the bands above and below the picture are natural places for text, but the lower band reaches into the area the interface covers, so place captions just below the picture rather than at the very bottom. Video Cut's caption position has Top, Middle and Bottom presets, and you can drag the captions on the preview to fine-tune them.",
        ],
      },
      {
        heading: "Try all three on your own clip",
        image: "/images/screens/videocut-2.jpg",
        paragraphs: [
          "1. Open your video in Video Cut and go to the Frame tab. 2. Under Frame size choose 9:16. 3. Under Fit the video, switch between Blur fill, Color bars and Zoom & crop and watch the preview. Switching is instant because the preview is drawn in your browser. 4. For a crop, try AI Auto-Reframe Speaker, then adjust Zoom and the position sliders by hand if needed. 5. Scrub through the clip and check a few moments, especially where the subject moves.",
          "As a rule of thumb: for one person facing the camera, use a crop, ideally one that follows the speaker. For two people, wide scenes or gameplay, use blur fill. For slides, code and screen recordings, use bars. When in doubt, blur fill is the option that never cuts off something important.",
        ],
      },
    ],
  },
  {
    slug: "from-one-long-video-to-a-month-of-scheduled-shorts",
    title: "From One Long Video to a Month of Scheduled Shorts",
    excerpt:
      "How many good Shorts one long video really holds, how to pick a posting rhythm you can keep, how to make every clip stand on its own, and how to batch-cut and schedule a month of uploads with free tools.",
    category: "YouTube & Shorts",
    readingTime: "",
    author: "Gowtham",
    published: "Nov 16, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-red-500 to-orange-600",
    icon: "workflow",
    image: "/images/screens/utubeflow-2.jpg",
    intro:
      "Posting Shorts regularly is easier when the work happens in batches. Instead of finding, editing and uploading a clip every day, you prepare a month in one sitting and let scheduling take care of the rest. This guide explains how to plan that batch: how many good clips one long video can realistically give you, how to choose a rhythm, how to make each clip stand on its own and how to write titles in bulk. Then it shows the workflow with two free tools I built: Video Cut for the cutting and UTubeFlow for the scheduling.",
    takeaways: [
      "One long video rarely gives 30 strong Shorts on its own. Plan for fewer good clips, or combine two or three source videos for a month.",
      "A posting rhythm you can keep matters more than posting as often as possible.",
      "Each Short should work for a viewer who has never seen the others. Avoid long chains of near-identical Part 1, Part 2 clips.",
      "UTubeFlow fills your daily time slots in order. Keep one slot for one Short a day; the default has three.",
      "YouTube's free API quota allows about six uploads a day, so a month of Shorts is uploaded over many days. Autopilot does that from your own Google account.",
    ],
    content: [
      {
        heading: "Is a month from one video realistic?",
        paragraphs: [
          "It depends on the video. A one-hour interview with many distinct questions may hold fifteen or more self-contained moments. A one-hour stream with long quiet stretches may have five. A 20-minute tutorial might give eight good steps. The length of the source matters less than how many separate ideas it contains.",
          "So start from the moments, not from the calendar. Go through the video, list every clip that would make sense to a stranger, and count. If you have 12 good ones, that is 12 days of daily posting, or a month at three a week. If you need more, add a second source video rather than padding the list with weak clips.",
          "Splitting a video into 30 equal pieces will always produce 30 files, but not 30 Shorts people want to watch. Weak clips take the same slot in your schedule as good ones, and viewers who scroll past a few weak Shorts from a channel are less likely to stop for the next one.",
        ],
      },
      {
        heading: "Choose a rhythm you can keep",
        paragraphs: [
          "There is no official ideal posting frequency for Shorts. What matters in practice is that you can keep it up. One Short a day for a month and then nothing for two months is harder on a channel than three a week, every week.",
          "A simple way to decide: count how many good clips you can produce in one batch session, and how often you can realistically sit down for one. Twenty clips a month supports about five a week. Ten clips supports two or three a week. Set the schedule to match the supply, not the other way round.",
          "Pick posting times with your audience in mind. YouTube Studio's audience tab shows when your viewers are on YouTube. If your channel is new and that data is thin, choose fixed times and keep them, so you can compare clips fairly later.",
        ],
      },
      {
        heading: "Cut the whole batch in one sitting",
        paragraphs: [
          "Cutting is faster when you do it all at once. In Video Cut, open the long video, choose the audio track if the file has several, and go to the Clips tab. For a hand-picked set, play through and split at the start and end of each moment with the S key, then remove the parts in between. For a quick first pass, the Shorts mode cuts parts of 15 to 60 seconds, and you untick the weak ones in the parts list.",
          "The Create Shorts window offers two automatic plans. Auto Viral Cuts picks separate highlight windows using the transcript and loudness, and scores them. Full Video (0s miss) cuts the whole video into back-to-back parts of 30, 45 or 60 seconds or a custom length, so no second is skipped. When the length does not divide evenly, you can spread the extra seconds over all parts or add them to the last one. The first plan suits standalone Shorts; the second suits a series that people may watch in order.",
          "Set the frame and captions once for the batch: 9:16, the fit that suits your footage, and captions read from the speech. Then export all parts together. Rendering happens on your own computer, so a long batch at 1080p takes a while. The default, 720p, is a reasonable balance for Shorts.",
        ],
      },
      {
        heading: "Make every clip worth watching on its own",
        paragraphs: [
          "Thirty clips from the same video can easily look like thirty copies of the same thing: same framing, same caption style, a title that differs only in the part number. Viewers notice, and so do YouTube's reviewers if the channel is in the Partner Program. Its reused-content policy is aimed at channels whose uploads are repetitive or taken from elsewhere without enough original value.",
          "Clipping your own long videos into Shorts is a normal, accepted use. Still, give each clip its own reason to exist: a specific title that says what the viewer will learn or see, an on-screen line in the first second that sets up the moment, and captions that are actually correct. If a clip needs context, add a short voice-over or a line of text instead of hoping viewers have seen the full video.",
          "If the batch includes material you did not create, the bar is higher. You need permission, and you need real commentary or editing of your own. Clips of films, shows or other channels with only a crop and captions are the classic example of reused content, and they also attract copyright claims.",
        ],
      },
      {
        heading: "Titles, descriptions and tags in bulk",
        paragraphs: [
          "Video Cut's Title every part fills titles from a pattern, {name} - Part {n} by default. That is a fine placeholder, but rewrite the titles of your best clips by hand. A descriptive title tells people what they are getting before they tap. YouTube allows up to 100 characters, and both tools keep titles within that limit.",
          "In UTubeFlow, the clips arrive in Ready to Post as drafts. Each card has its title (up to 100 characters), description (up to 5,000) and comma-separated tags, which you can edit and save. The Batch Template applies the same change to all drafts or only the selected ones: a title prefix, common tags, and a description footer that is added only where it is not already present.",
          "When clips arrive, UTubeFlow also adds #Shorts to the description of any Short that does not already have it, and appends the default description footer from Settings. Privacy, category and the made-for-kids setting come from your defaults as well, so set those once in Settings before the first batch.",
        ],
      },
      {
        heading: "Scheduling: daily slots and one Short a day",
        image: "/images/screens/utubeflow-3.jpg",
        paragraphs: [
          "UTubeFlow schedules by time slots rather than picking a date for every video. In Settings, under Daily time slots, you list the times you want to publish each day, in your browser's time zone. The default is three slots: 08:00, 13:00 and 18:30. For one Short a day, delete two and keep one. Slots repeat every day, so for a rhythm like three a week, set the Custom Schedule Time on each card instead.",
          "When you press Post to Queue, each selected video takes the next free slot in order. A slot counts as taken when another video is already scheduled or queued at that exact time. The first slot must be at least 15 minutes away, to leave time for the upload, and UTubeFlow looks up to 90 days ahead. Cards with their own Custom Schedule Time keep that time.",
          "Videos are uploaded to YouTube as private with a publish time, the same as scheduling in YouTube Studio. YouTube then makes each one public at its time, whether your computer is on or not. The Schedule page shows the calendar with booked and free slots for the coming days.",
          "There is one limit to plan around. YouTube's API gives each Google Cloud project 10,000 units a day, and UTubeFlow counts 1,600 units per upload, which works out to about six uploads a day. That is why the Settings page suggests no more than six slots a day, and why 30 clips cannot all go up in one afternoon.",
        ],
      },
      {
        heading: "Autopilot: uploads while your PC is off",
        paragraphs: [
          "Without Autopilot, uploads run from your browser, so the tab has to stay open while files go up. That is fine for a few clips, but a month of Shorts needs several days of uploading because of the quota. Autopilot moves that job into your own Google account.",
          "When you set it up, UTubeFlow creates a Drive folder, a sheet and a small Apps Script in your Google account. When you schedule, the video files are copied to that Drive folder; that is the only step that needs the tab open. After that, the script runs every 30 minutes on Google's servers, takes videos whose publish time is within the next 26 hours, and uploads each one to YouTube as a scheduled video. It stops at six uploads a day. In effect, each Short is uploaded about a day before it goes live.",
          "By default, Autopilot moves each file to Drive's trash once it is on YouTube, so the free 15 GB of Drive storage does not fill up. You can switch on Keep video files in Drive after upload if you want a backup. Setup uses your own Google Cloud project and takes about ten minutes once; the in-app guide walks through each step.",
        ],
      },
      {
        heading: "The monthly routine, start to finish",
        paragraphs: [
          "Put together, the routine looks like this. Once a month, pick one or two long videos. Open VideoCut Studio inside UTubeFlow, cut the moments with a 9:16 frame and captions, and press Add to Ready to Post. Rewrite the titles, apply a Batch Template for tags and the footer, select the drafts and press Post to Queue. Autopilot handles the uploads over the following weeks.",
          "UTubeFlow also embeds Video Maker, which turns a short script into a talking cartoon or text video and sends it to Ready to Post the same way. That can add variety to a month built from one source, as long as each video is your own idea and your own script.",
          "At the end of the month, check in YouTube Studio which Shorts viewers kept watching and which they swiped away, and choose next month's moments with that in mind. The schedule takes care of consistency. The review is where the channel actually improves.",
        ],
      },
    ],
  },
];
