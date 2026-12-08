import type { Article } from "./data";

/*
 * Long-form rewrites of the Image and Creator guides (same slugs as before).
 * Tool settings quoted here come from the tools' own code:
 *  - CodeLove Toolkit, toolkit.codelove.in → i-love-convert/src/tools/ImageTools.jsx, src/data/tools.js
 *  - codelove.in/tools (Image Compressor & Converter, Social Aspect Cropper) → codelove-parent-domain/src/components/QuickToolsWorkbench.tsx
 *  - Video to Images, videotoimages.codelove.in → video-to-images/src/components/ImageResizeWorkspace.tsx
 *  - LinkinBio, linkinbio.codelove.in → link-in-bio/src/lib/{constants,types,templates,themes}.ts,
 *    src/app/dashboard/{links,profile,settings,themes}/page.tsx, src/components/profile/profile-view.tsx,
 *    src/app/u/[username]/client-page.tsx
 */

export const imageCreatorGuides: Article[] = [
  {
    slug: "jpg-vs-png-vs-webp",
    title: "JPG vs PNG vs WebP: Which Image Format Should You Use?",
    excerpt:
      "How each format actually stores pixels, where each one breaks, and a simple way to choose for photos, screenshots, logos and transparent images. With a free in-browser converter.",
    category: "Image",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 10, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-purple-500 to-violet-600",
    icon: "image",
    image: "/images/image_formats.jpg",
    intro:
      "Most people pick an image format from a dropdown without thinking about it. That choice decides whether a logo stays sharp, whether a background stays transparent, and whether a photo is 300 KB or 3 MB. JPG, PNG and WebP cover almost every image on the web, and each one is built for a different kind of picture. This guide explains how they work in plain terms, the mistakes I see most often, and how to convert between them with the free image tools I built for CodeLove.",
    takeaways: [
      "JPG is lossy and made for photos. It cannot store transparency.",
      "PNG is lossless. Use it for screenshots, text, logos and anything that needs a transparent background.",
      "WebP can be lossy or lossless, supports transparency and is usually smaller than both.",
      "Converting a JPG to PNG never brings back lost detail. It only makes the file bigger.",
      "Choose by content: photo, flat graphic, or transparent cut-out. Then test the result at real size.",
    ],
    content: [
      {
        heading: "Why the format matters at all",
        paragraphs: [
          "A digital image is a grid of pixels, and each pixel usually needs three numbers: red, green and blue. A 12 megapixel phone photo is about 4000 by 3000 pixels. Stored raw, at one byte per colour, that is 4000 × 3000 × 3 = 36 million bytes, or roughly 36 MB. Nobody sends files like that. Every format you use is a way of squeezing those numbers down.",
          "There are two ways to squeeze. Lossless compression finds patterns and writes them more efficiently, like a ZIP file. When you open the image, every pixel comes back exactly. Lossy compression goes further and throws away detail that the eye is unlikely to notice. The file gets much smaller, but the discarded detail is gone for good.",
          "Neither approach is better in general. Lossy works well on photos, where there is natural noise and soft gradients to hide small errors. Lossless works well on flat graphics, where one wrong pixel next to a sharp edge is easy to spot. Most format mistakes come from using one approach on the wrong kind of picture.",
        ],
      },
      {
        heading: "JPG: built for photographs",
        paragraphs: [
          "JPEG (the same thing as JPG) became a standard in 1992 and is still the most widely supported image format in the world. Every camera, phone, browser, email app and upload form accepts it. That alone makes it a safe default for photos.",
          "It works by splitting the image into small 8 by 8 pixel blocks and describing each block as a mix of simple wave patterns. Fine detail that the eye barely sees is rounded off or dropped, depending on the quality setting. Most encoders also store colour at a lower resolution than brightness (often half in each direction), because our eyes are much more sensitive to light and dark than to colour.",
          "On photos this is very efficient. On flat colour and sharp edges it shows. You get blurry halos around text, smudged lines in diagrams and visible square blocks at low quality. JPG also has no transparency at all. If you save a transparent logo as JPG, the empty areas are filled with a solid colour.",
          "One more trap: JPG loses a little more detail every time you open, edit and save it again. A photo saved ten times at medium quality looks noticeably worse than one saved once. Keep an original and export a fresh JPG from it whenever you need one.",
        ],
      },
      {
        heading: "PNG: every pixel, exactly",
        paragraphs: [
          "PNG was published in 1996, partly as a patent-free replacement for GIF. It is lossless: what you save is exactly what you get back, no matter how many times you save it. It also has a full alpha channel, so each pixel can be partly or fully transparent. That is why it is the usual format for logos, icons, UI elements and product cut-outs.",
          "PNG compresses well when an image has large areas of the same colour or repeated patterns, which is what screenshots, charts and diagrams look like. A screenshot of a settings page might be smaller as a PNG than as a decent-quality JPG, and the text stays perfectly crisp.",
          "The weakness is photos. Natural images have noise in almost every pixel, so there are few patterns to exploit. A photo saved as PNG is often several times larger than the same photo as a good JPG, with no difference you can see on screen. If someone sends you a 9 MB PNG of a landscape, that is the reason.",
          "PNG also comes in a palette mode (often called PNG-8) that stores up to 256 colours. For simple icons and flat illustrations it can cut the size a lot. For photos or smooth gradients it causes banding.",
        ],
      },
      {
        heading: "WebP: one format, both modes",
        paragraphs: [
          "Google announced WebP in 2010. Its lossy mode is based on the way the VP8 video codec compresses a single frame, and it also has a separate lossless mode. Both modes support transparency, and WebP can hold animation too. In Google's own published comparison, lossy WebP files were about 25 to 34 percent smaller than JPGs of similar quality, and lossless WebP about 26 percent smaller than PNG. Your results depend on the image, but smaller is the normal outcome.",
          "Browser support is no longer a concern. Chrome and Edge have supported it for years, Firefox added it in 2019 and Safari in 2020. For images shown on a website, WebP is a sensible default.",
          "Outside the browser it is a different story. Some older desktop software, printers, government and job portals, and certain upload forms still only accept JPG or PNG. WebP also has a maximum size of 16,383 pixels on each side, which matters only for huge panoramas or print scans. When in doubt about where a file will end up, keep a JPG or PNG copy.",
        ],
      },
      {
        heading: "Choosing in practice",
        paragraphs: [
          "Ask one question first: what is in the picture? If it is a photograph of real things (people, food, places, products on a background), use JPG or lossy WebP. If it is made of flat colour, text or sharp lines (screenshots, charts, logos, UI), use PNG or lossless WebP. If it needs a transparent background, JPG is out, so use PNG or WebP.",
          "Then ask where it will be used. For your own website, WebP for nearly everything. For email attachments, documents and forms, JPG for photos and PNG for graphics, because everything opens them. For social media, upload a good JPG or PNG at the size the platform recommends. Most platforms re-compress uploads anyway, so a carefully tuned WebP gains you very little there.",
          "Mixed images need judgement. A photo with a big text overlay, like a YouTube thumbnail, is mostly photo, so a high-quality JPG (around 85 to 90) usually works. Zoom in on the text before you publish. If it has halos, raise the quality or switch to PNG.",
          "Two other formats are worth knowing about. SVG is not made of pixels at all. It describes shapes, so logos and icons stay sharp at any size and are often tiny. AVIF is a newer format that can beat WebP on photos, but it is slower to encode and less widely accepted outside browsers. For most everyday work, the three formats in this guide are enough.",
        ],
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "Converting JPG to PNG to \"improve quality\". The detail JPG removed is not stored anywhere, so the PNG is an exact copy of the damaged image, just bigger. Convert to PNG only when you need lossless editing from this point on, or a format a tool requires.",
          "Saving transparent images as JPG by accident. The transparent areas get filled with a colour, often white or black, and the logo shows up as a box on a coloured background. Check the format before you upload a logo.",
          "Comparing quality numbers between apps. Quality 80 in one program is not the same as 80 in another. Each encoder has its own scale. Judge the result by looking at it, at the size it will be shown, not by the number.",
          "Re-saving the same JPG over and over. Every save is another round of loss. Edit from the original and export once at the end.",
          "Keeping huge dimensions. Format is only half the story. A 4000 pixel wide photo shown in a 800 pixel wide column wastes far more bytes than any format choice. Resize first, then pick the format.",
        ],
      },
      {
        heading: "Converting with CodeLove's free tools",
        image: "/images/image_editing.jpg",
        paragraphs: [
          "I built two places for this, and both run in your browser using the canvas API. The image is decoded and re-encoded on your own device, which also means camera metadata such as location is not copied into the new file.",
          "1. For a quick convert-and-compress, open codelove.in/tools. The first tab is the Image Compressor & Converter. Drop in a PNG, JPEG, WebP or SVG file. Choose an Output Format: WebP, JPEG or PNG. WebP is selected by default.",
          "2. Set Quality with the slider. It runs from 20 to 100 percent and starts at 82. It applies to JPEG and WebP. PNG is lossless, so browsers ignore the quality value for PNG output.",
          "3. Pick a Max Width Cap if the image is large: keep original, 1920, 1280, 1080 or 800 pixels wide. It only shrinks images that are wider than the cap and keeps the height in proportion.",
          "4. If you chose JPEG and the source has transparency, pick a Transparent Backdrop Fill: white, black or a deep slate colour. Without that, transparent areas would have nowhere to go.",
          "5. The preview updates as you change settings and shows Original, Converted and Saved sizes. If Saved shows a plus sign, the new file is bigger than the old one. That usually means you are converting a photo to PNG, or re-encoding an already small JPG at a higher quality. Change the format or lower the quality, then download.",
          "For batches, use the CodeLove Toolkit at toolkit.codelove.in, under Image Tools. It has separate JPG to PNG, PNG to JPG and WebP to PNG converters that accept several files at once and offer a ZIP download. PNG to JPG has a quality slider (default 90 percent) and a Matte Fill colour picker for transparent areas.",
        ],
      },
      {
        heading: "A five-minute test you can run yourself",
        paragraphs: [
          "The fastest way to understand formats is to see them side by side. Take one photo and one screenshot. Export each as JPG at quality 80, as PNG, and as WebP at quality 80. Write down the six file sizes.",
          "Then open each file at 100 percent zoom. On the photo, the JPG and WebP should look the same as the PNG while being far smaller. On the screenshot, look closely at the text. The PNG will be perfectly clean. The JPG will probably show faint smudges around letters. The WebP is usually somewhere in between, and smaller than both.",
          "Once you have seen this once, the rule sticks: photos go lossy, graphics go lossless, transparency rules out JPG, and WebP is the compact choice whenever the destination accepts it.",
        ],
      },
    ],
  },
  {
    slug: "how-to-compress-crop-and-resize-images",
    title: "How to Compress, Crop and Resize Images for the Web",
    excerpt:
      "What each edit really changes, the pixel maths behind file size, the right order to do them in, and exact platform sizes. Step by step with free in-browser tools.",
    category: "Image",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 10, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-purple-500 to-violet-600",
    icon: "scissors",
    image: "/images/image_editing.jpg",
    intro:
      "Most images that slow a page down are not badly compressed. They are simply far bigger than the space they are shown in. A phone photo might be 4000 pixels wide and shown in a 700 pixel column. Resizing, cropping and compressing each fix a different part of that problem, and doing them in the wrong order costs quality. This guide explains what each one does, gives you real numbers to aim for, and shows how to do all three in your browser with the free tools I built for CodeLove.",
    takeaways: [
      "Resizing changes pixel dimensions and has the biggest effect on file size. Halving the width removes about three quarters of the pixels.",
      "Cropping changes the shape and the focus. Do it yourself so a platform does not cut off the important part.",
      "Compressing reduces bytes at the same dimensions. For photos, quality 70 to 85 is usually enough.",
      "Work in this order: crop, then resize, then compress. Export once from the original.",
      "Never enlarge a small image to make it look sharper. Upscaling cannot add detail.",
    ],
    content: [
      {
        heading: "Three different jobs",
        paragraphs: [
          "Resizing scales the whole picture to new dimensions, for example from 4000 × 3000 down to 1200 × 900. Everything stays in the frame. It just has fewer pixels.",
          "Cropping cuts away part of the picture. A landscape photo cropped to a square loses its left and right edges. The shape changes, and so does what the viewer looks at.",
          "Compressing keeps the dimensions the same and changes how the pixels are stored. A lower quality setting throws away more fine detail to save bytes.",
          "All three make a file smaller, which is why people mix them up. But only cropping changes what is in the frame, only resizing changes how big it is, and only compressing changes how much detail survives at that size.",
        ],
      },
      {
        heading: "Why dimensions matter most",
        paragraphs: [
          "File size grows with the number of pixels, and pixels grow with the square of the width. A 4000 × 3000 photo has 12 million pixels. Resize it to 2000 × 1500 and it has 3 million, a quarter as many. Resize to 1200 × 900 and it has about 1.1 million, less than a tenth. No quality slider gives you savings like that.",
          "So the first question is always: how big will this image actually be shown? A blog column is typically 650 to 800 pixels wide. A full-width hero banner might be 1600 to 1920. A profile picture is shown at a few hundred pixels at most.",
          "Then allow for sharp screens. Most phones and many laptops have a device pixel ratio of 2 or more, which means a picture shown 600 CSS pixels wide looks best with about 1200 real pixels. A good rule is to export at roughly twice the displayed width, and not much more.",
          "Going the other way does not work. Enlarging a 400 pixel image to 1200 pixels makes it bigger, but the software has to invent the missing pixels by blending neighbours, so it looks soft. If you need a large image, start from a large original.",
        ],
      },
      {
        heading: "Getting the shape right with cropping",
        paragraphs: [
          "Every platform has preferred shapes, written as aspect ratios. 1:1 is square, used for profile pictures and many feed posts. 16:9 is the shape of most videos, YouTube thumbnails (1280 × 720) and banners. 4:5 is the tall feed format on Instagram (1080 × 1350). 9:16 is full-screen vertical for Shorts, Reels and stories (1080 × 1920). Link previews on most social sites use about 1.91:1, commonly 1200 × 630.",
          "If you upload the wrong shape, the platform crops it for you, usually from the centre. That is how you get a group photo with the people on the edges cut off, or a thumbnail with the title half missing. Cropping yourself means you decide what stays.",
          "When you crop, think about the subject first. Leave a little space around faces, keep eyes roughly in the upper third of the frame, and leave room for anything that will be overlaid on top, such as a video title or a play button. Crop away empty background before you resize, so the pixels you keep are the ones that matter.",
          "The maths is simple if you need it. To get 4:5 from a 4000 × 3000 landscape photo, keep the full height of 3000 and take a width of 3000 × 4 ÷ 5 = 2400. Then resize that 2400 × 3000 crop to 1080 × 1350.",
        ],
      },
      {
        heading: "Compression and the quality setting",
        paragraphs: [
          "Once the image has the right shape and size, compression decides how many bytes it takes. For JPG and WebP, the quality setting controls how much detail is discarded. For photos, 70 to 85 is usually indistinguishable from the original at normal viewing size, at a fraction of the bytes. Below about 60, artefacts start to show in skies, skin and fine textures.",
          "The format matters as much as the number. Photos compress best as JPG or WebP. Screenshots, logos and text compress best as PNG or lossless WebP. Pushing a screenshot through JPG at low quality makes the text fuzzy without saving much.",
          "Quality numbers are not universal. 80 in one app is not 80 in another, because each encoder has its own scale. Always judge by eye at the size the image will be shown, and look at the hardest parts: text, edges, faces and gradients.",
          "Compress once. Each lossy save loses a little more detail, so re-compressing a file that was already compressed stacks the damage. Keep your original and export a fresh copy whenever you need a different size or quality.",
        ],
      },
      {
        heading: "The order that works",
        paragraphs: [
          "1. Crop first, so you are only working with the part of the picture you want. 2. Resize next, to the largest size the image will really be displayed at, allowing for sharp screens. 3. Compress last, choosing the format and quality in one final export.",
          "The order matters for two reasons. Resizing after compressing means the compression artefacts get scaled too, and then compressed again. And cropping after resizing throws away pixels you just spent effort scaling, which leaves you with a smaller final image than you planned.",
          "A useful habit is to keep a folder of originals and a separate folder of exports. If you ever need a bigger version, a different crop or a new format, you start again from the original instead of from an already shrunk copy.",
        ],
      },
      {
        heading: "Step by step: resize and compress in the browser",
        paragraphs: [
          "The CodeLove Toolkit at toolkit.codelove.in has an Image Resizer and an Image Compressor under Image Tools. Both use your browser's canvas to process the image on your own device, and both accept several images at once.",
          "1. Open the Image Resizer and drop in your images (JPG, PNG and WebP are supported). Choose Dimensions (px) to type an exact width and height, or Scale (%) to use a slider from 10 to 200 percent in steps of 5. Keep Lock Ratio ticked so the height follows the width and nothing gets stretched. With several images and Lock Ratio on, each one gets the width you typed and its own matching height.",
          "2. The resizer keeps JPG as JPG and WebP as WebP; other formats are saved as PNG. The preview shows the new pixel size and file size. Download one file, or Download ZIP for a batch.",
          "3. Open the Image Compressor with the resized files. Set Quality between 10 and 95 percent (it starts at 75). Pick an Output Codec: JPEG, WEBP (Smallest), or Match source, which keeps WebP files as WebP and turns everything else into JPEG. When the output is JPEG, transparent areas are filled with white.",
          "4. Each preview shows the dimensions, the new size and the percentage saved. Lower the slider in steps of 5 and stop when you start to see a difference at real size.",
          "If you prefer one screen for a single image, the Image Compressor & Converter at codelove.in/tools does both jobs together. Its Max Width Cap (1920, 1280, 1080 or 800 pixels, or keep original) shrinks the image and its Quality slider (20 to 100, default 82) compresses it in the same export.",
        ],
      },
      {
        heading: "Step by step: crop to exact shapes",
        paragraphs: [
          "For a free-form crop, use Crop Image in the CodeLove Toolkit. Drop in an image and a dashed frame appears over it. Use the preset buttons for 1:1, 16:9, 4:3 or 4:5, which centre a frame of that shape, or type X, Y, W and H values as percentages of the image to place the frame exactly. The right side shows the cropped result with its pixel size and file size. The output keeps JPG or WebP format and saves anything else as PNG.",
          "For exact platform sizes in one step, use the Social Aspect Cropper tab at codelove.in/tools. Choose Target Dimensions: YouTube Thumbnail (1280 × 720), Open Graph / Blog (1200 × 630), Shorts / Reels Frame (1080 × 1920), Instagram Feed (1080 × 1350) or Square Card / Avatar (1080 × 1080). The output is always exactly that size.",
          "Then pick a Framing Mode. Smart Center Crop fills the frame and trims the edges evenly, so it always keeps the centre. If your subject is off to one side, crop it manually first. Letterbox + Soft Ambient Frame keeps the whole image and fills the empty space with a blurred, darker copy of it, which works well for putting a landscape photo into a vertical frame. Fit Whole Image keeps everything on a near-black background. Export as WebP, PNG or JPEG.",
          "The Image Resize tool on videotoimages.codelove.in also has quick presets (1920 × 1080, 1280 × 720, 1080 × 1080 and 1080 × 1350). They set an exact width and height, so when your image is a different shape the tool asks what to do: Crop to fill (the default, which trims the edges evenly), Add borders (the whole image fits inside, with white or transparent bars) or Stretch. Crop to fill is right for most photos; Add borders is safer when nothing at the edges may be cut off, such as text or a logo.",
        ],
      },
      {
        heading: "A checklist before you publish",
        paragraphs: [
          "Is the shape right for where it is going? Crop to 1:1, 4:5, 16:9, 9:16 or 1.91:1 yourself rather than letting the platform guess.",
          "Is it no wider than about twice the size it is shown at? For a typical blog image that means 1200 to 1600 pixels wide. For a full-width banner, 1920 to 2560 at most.",
          "Is the format right for the content? Photos as JPG or WebP, graphics and text as PNG or lossless WebP, transparency never as JPG.",
          "Is the file a sensible size? For photos in an article I aim for roughly 100 to 300 KB, and a little more for large hero images. If a single image is over 1 MB, it is almost always too wide or saved in the wrong format.",
          "Have you checked it at 100 percent? Look at text, faces and edges once before you upload. It takes ten seconds and catches nearly every problem.",
        ],
      },
    ],
  },
  {
    slug: "how-link-in-bio-pages-boost-your-presence",
    title: "How Link in Bio Pages Boost Your Online Presence",
    excerpt:
      "Why social apps limit links, what a bio page really changes for creators and small businesses, what its numbers can and cannot tell you, and how to set one up for free.",
    category: "Creator",
    readingTime: "",
    author: "Gowtham",
    published: "Jun 3, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-violet-500 to-fuchsia-600",
    icon: "link",
    image: "/images/linkinbio_boost.png",
    intro:
      "Social apps give you very little room for links. Instagram captions are not clickable, a profile has a few link slots at most, and every week you have something new to point people to: a video, a product, a form, a WhatsApp number. A link in bio page solves that with one address that opens a page of everything. It sounds simple, and it is, but used well it changes how many people actually reach the things you care about. This guide explains why, where its limits are, and how I set one up with LinkinBio, the free bio page tool I built.",
    takeaways: [
      "One bio link can lead to every important destination, and you update it in one place.",
      "Fewer taps between a follower and an action means more people complete it.",
      "A consistent page with your photo, name and handle builds trust across platforms.",
      "Click counts show which links people use, but they are simple totals. Add UTM tags for deeper tracking.",
      "A bio page is a doorway, not a full website. Use it to route people, not to hold everything.",
    ],
    content: [
      {
        heading: "The one-link problem",
        paragraphs: [
          "Social platforms want people to stay inside the app, so outside links are kept scarce. On Instagram, links in captions do not work at all. The profile allows a handful of links, but only the first is shown directly and the rest hide behind an extra tap. Other apps have similar limits, and some only allow links for certain account types.",
          "That creates a real bottleneck if you have more than one thing to promote. A creator might have a new video, an affiliate list, a brand enquiry form and a newsletter. A small shop might have a WhatsApp order number, a catalogue, a map location and a review page. Every week you would have to decide which single destination matters most, and edit it on every profile.",
          "A link in bio page removes that choice. You put one short address in every bio. It opens a simple page with a button for each destination, and the visitor picks what they came for.",
        ],
      },
      {
        heading: "What a bio page actually changes",
        paragraphs: [
          "The first change is control. Your bio page is one place you own and edit. When you launch something, you move that link to the top of the page and every profile that points to the page is current at once: Instagram, YouTube, a WhatsApp status, your email signature, even a printed QR code on a shop counter.",
          "The second change is reach for your less visible links. Without a bio page, your newsletter or your second channel probably never gets a slot. On a bio page it can sit fifth in the list, available to the visitors who want it, without taking the top spot from your main goal.",
          "The third change is a predictable first impression. Someone who taps your link from any platform lands on the same page with the same photo, name and description. That consistency matters more than it sounds, especially for people who discover you on one platform and want to check that the account on another is really yours.",
        ],
      },
      {
        heading: "Fewer taps, more actions",
        paragraphs: [
          "Every extra step between interest and action loses people. If a follower has to open your profile, find a link, land on a home page, then hunt for the order form, many of them give up somewhere along the way. A bio page with a clear button labelled Order on WhatsApp or Watch the latest video removes most of those steps.",
          "This is especially useful for small businesses that sell through chat. A WhatsApp link in the form wa.me followed by the country code and number opens a chat directly. Put that as the first button, with a catalogue or menu below it, and a customer can go from a post to a conversation in two taps.",
          "Media helps too. On some bio pages, including the one I built, a link to a specific YouTube video or Spotify track can play right on the page, so a visitor can watch or listen without leaving. That is good for a first taste of your content, though it changes how you measure it, which I explain below.",
        ],
      },
      {
        heading: "Measuring what works, and what the numbers cannot tell you",
        paragraphs: [
          "Social apps tell you how many people tapped your profile link, at best. They do not tell you what those people chose next. A bio page with click counts fills part of that gap: you can see how many times the page was opened and how many times each link was tapped.",
          "That alone is useful. If your shop link gets a few taps and your tutorial gets ten times as many, you have learned something about why people follow you. If a new link gets almost nothing, the label or the position probably needs work.",
          "Be honest about the limits, though. Simple counts do not tell you who the visitors were, which platform they came from, or whether they bought anything after the tap. Visits you make to your own page count as well. To learn more, add UTM parameters to the destination links (for example ?utm_source=linkinbio&utm_medium=bio) so the analytics on your shop or website can see where the visitor came from.",
          "And keep the numbers in proportion. A few dozen taps a week is too small to draw strong conclusions from week to week. Look at trends over a month, and compare links against each other rather than against what you hoped for.",
        ],
      },
      {
        heading: "Trust and a consistent identity",
        paragraphs: [
          "People are rightly careful about links in bios. Scam accounts copy real names and post lookalike links. A clear bio page helps your genuine audience recognise you: the same profile photo as your accounts, your real name or brand, the same handle, and a short line about what you do.",
          "Keep the address readable. A link like linkinbio.codelove.in/u/yourname tells visitors what they are about to open. Long chains of redirects and shortened links stacked on top of each other look suspicious and are harder to remember.",
          "Finally, link only to places you control or trust. Every button on your page is a recommendation. A dead link or a page full of pop-ups reflects on you, not on the site you linked to.",
        ],
      },
      {
        heading: "Setting one up with LinkinBio",
        image: "/images/screens/linkinbio-1.jpg",
        paragraphs: [
          "1. Go to linkinbio.codelove.in and create a free account with Google or with an email and password. Pick a username. The Profile page checks whether it is available and shows your address, linkinbio.codelove.in/u/yourname, with a Copy link button.",
          "2. Fill in your profile: a photo (under 2 MB), a display name of up to 50 characters, a short bio, and optionally a location and website.",
          "3. Pick a template. There are 18, grouped into Creators, Business, Professional, Music & Art and Personal. A template sets the theme, mobile and desktop layout, font, button style, avatar shape and background effect together. Applying one never changes your name, photo, bio or links, although an empty page can be filled with the template's starter links so you can see the layout.",
          "4. Open Links and add your destinations. Each link has a title, a URL and an icon, and you can drag links to reorder them. Under Socials, add your profiles for any of ten platforms: Instagram, YouTube, WhatsApp, Facebook, LinkedIn, GitHub, Threads, Telegram, TikTok and X. They appear as a row of icons on your page.",
          "5. Check Settings. You can choose whether links open in a new tab, whether the social icons show, and set a Meta Title and Meta Description, which are used as your page's title and description.",
          "Your dashboard Overview shows total Profile Views and Link Clicks, and the Links page shows a click count beside every link. Views are counted once per visit to your page. Taps on social icons are added to the total click count. YouTube and Spotify players that play on the page are not counted as clicks, because the visitor never leaves.",
        ],
      },
      {
        heading: "Sharing it everywhere",
        paragraphs: [
          "On Instagram, go to your profile, tap Edit profile, then Links, then Add external link, and paste your address. On YouTube, add it to your channel links and pin it in video descriptions. On WhatsApp Business, put it in your profile's website field.",
          "Do not stop at social apps. Add it to your email signature, your business card, the end screen of your videos and your printed flyers. The Profile page in LinkinBio has a QR code button that shows your page address as a QR code and lets you download it as a PNG, which is handy for a shop counter or an event table.",
          "Then mention it. A short line like \"everything I mentioned is linked in my bio\" at the end of a video or in a caption does more than any design choice on the page itself.",
        ],
      },
      {
        heading: "What a bio page will not do",
        paragraphs: [
          "A bio page does not bring you followers on its own. It works on the people who already found you and want more. If nobody taps your profile, there is nothing for the page to convert.",
          "It is also not a full website. It is great at routing people quickly, but it is not the place for long product descriptions, articles or a detailed service list. If you need those, link to a proper site from your bio page.",
          "Treat it as a living page. The pages that work are short, current and reviewed every few weeks. The ones that do not are set up once, filled with every link the owner ever had, and forgotten. The companion guide, What to Put on Your Link in Bio Page, covers how to choose and order the links themselves.",
        ],
      },
    ],
  },
  {
    slug: "what-to-put-on-your-link-in-bio-page",
    title: "What to Put on Your Link in Bio Page (and What to Leave Out)",
    excerpt:
      "A practical plan for a bio page that people actually use: one clear goal, the essentials at the top, shortlists for creators, shops and freelancers, better labels, and what to remove.",
    category: "Creator",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 10, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-violet-500 to-fuchsia-600",
    icon: "link",
    image: "/images/screens/linkinbio-1.jpg",
    intro:
      "A link in bio page can hold as many links as you like, and that is exactly the trap. Most visitors arrive from a phone, glance at the page for a couple of seconds and tap one thing, or leave. The pages that work make that one thing obvious. This guide walks through what belongs on a bio page, how to order and label it, what to leave out, and how I set it up in LinkinBio, the free bio page tool I built for CodeLove.",
    takeaways: [
      "Give the page one main goal and put that link first.",
      "Start with a clear photo, your name and a one-line bio so visitors know they are in the right place.",
      "Three to six links plus a row of social icons is enough for most people.",
      "Label each link with what the visitor gets, in a few words.",
      "Review the click counts every few weeks. Promote, rewrite or remove links based on them.",
    ],
    content: [
      {
        heading: "Decide what the page is for",
        paragraphs: [
          "Before adding a single link, finish this sentence: \"Right now, the most useful thing a new visitor can do is...\" For a YouTuber it might be watching the newest video. For a home baker it might be ordering on WhatsApp. For a freelancer it might be booking a call. For a student it might be opening a portfolio before an interview.",
          "That answer becomes your first link. Everything else on the page supports it or serves smaller groups of visitors. People tap the top of a list far more often than the bottom, so the order is doing real work.",
          "The goal will change. A launch week, a sale, a new course or an event all deserve the top spot for a while. Moving one link to the top is a ten-second job, and it is the main advantage of having a bio page at all.",
        ],
      },
      {
        heading: "The essentials at the top",
        paragraphs: [
          "Visitors first need to know they are in the right place. Use the same profile photo you use on your social accounts, or your logo if you are a business. A face or a clear logo is recognised instantly. A busy landscape shot at thumbnail size is not.",
          "Use your real name or brand name as it appears elsewhere. Then write a one-line bio that says what you do and for whom, for example \"Tamil cooking videos every Sunday\" or \"Handmade jewellery, shipped across India\". Skip vague lines like \"living my best life\". They tell a new visitor nothing.",
          "If location matters to what you offer (a salon, a cafe, a local tutor), add it. If you have one main website, it can go in the profile area rather than taking up a button.",
        ],
      },
      {
        heading: "What to include, by type of page",
        paragraphs: [
          "Creators: your newest video or post, your channel or main platform, a community link (Telegram, Discord or a WhatsApp channel), brand enquiries, and affiliate or gear lists if you use them. Put the newest content first, since that is usually why people tapped.",
          "Small shops and local businesses: an order or chat link (WhatsApp is the obvious one in many countries), the catalogue or menu, a map location, payment details or a payment page if you take orders directly, and a link to leave a review. Opening hours can go in the bio line.",
          "Freelancers and professionals: portfolio, a way to book a call or send an enquiry, LinkedIn, and a résumé or rate card. Keep it formal enough that you are happy to paste it into an email to a client.",
          "Students and developers: GitHub, two or three of your best projects (not all of them), LinkedIn and a résumé. A placement officer or recruiter will spend seconds on it, so make the best project the first link.",
          "Musicians, artists and coaches: your latest track or work, upcoming shows or classes, a booking or sign-up link, and a shop for merch or prints if you have one.",
        ],
      },
      {
        heading: "Labels and order",
        paragraphs: [
          "A label should say what the visitor gets, not what you call it internally. \"Watch my latest video\" beats \"YT\". \"Order on WhatsApp\" beats \"Contact\". \"Free beginner guide (PDF)\" beats \"Lead magnet\". Start with a verb when you can.",
          "Keep labels short enough to read in one glance, around two to six words. On a phone, long labels wrap onto two lines and push everything else down.",
          "Order links by importance, not by the date you added them. A good default is: main goal, then the next two most useful actions, then supporting links, with social profiles as a separate row of icons. Use icons that match the destination, so a YouTube link has the YouTube icon and an email link has a mail icon. People scan icons before they read text.",
          "Use motion sparingly. A small animation on the one link you most want tapped can draw the eye. Animating several links at once just makes the page feel noisy.",
        ],
      },
      {
        heading: "What to leave out",
        paragraphs: [
          "Old campaigns. A giveaway that ended in March, last year's event, a sold-out product. Stale links make the whole page look abandoned, and visitors who hit a dead end rarely try a second link.",
          "Duplicates. If Instagram is already in your social icons, it does not also need a full button, unless it really is your main goal. The same goes for listing the same video twice under different names.",
          "Too many options. Every extra link makes the others slightly less likely to be chosen. If you have more than about eight, look for ones that get almost no taps and remove them, or group them on a page on your own site.",
          "Raw URLs as labels, links that need a login the visitor will not have, and anything you would not personally recommend. Every button is a small promise about what happens next.",
          "Placeholder content. If your tool offered sample links when you set up, check that none of them are still on the live page.",
        ],
      },
      {
        heading: "Socials row or link buttons?",
        paragraphs: [
          "Most bio pages have two areas: big buttons for links and a row of small icons for social profiles. They serve different visitors. Buttons are for actions you want people to take. Icons are for people who simply want to follow you somewhere else.",
          "A practical rule: if a destination is part of your goal this month, make it a button with a clear label. If it is just \"also find me here\", make it an icon. A YouTuber might have \"Watch the new video\" as a button but YouTube itself as an icon, which links to the whole channel.",
          "For WhatsApp, decide based on what you sell. A business that takes orders by chat should use a full button with a clear label. A creator who rarely answers messages might leave WhatsApp off entirely, rather than invite messages they cannot keep up with.",
        ],
      },
      {
        heading: "Setting it up in LinkinBio",
        paragraphs: [
          "1. Sign up at linkinbio.codelove.in and fill in the Profile page: photo (under 2 MB), display name (up to 50 characters), bio, location and website. Your page address is linkinbio.codelove.in/u/yourname.",
          "2. If you want a quick start, open Templates. There are 18, such as Creator Studio, Local Shop, Cafe & Restaurant, Developer, Coach & Consultant, Musician and Student Portfolio. A template changes only the design (theme, layouts, font, buttons, avatar shape and background), not your name, photo, bio or links.",
          "3. Open Links and click Add Link. Give it a title (your label), a URL, and choose an icon. Brand icons for the main social platforms are shown first, and you can search a large set of general icons. Under Highlight Animation you can pick none, pulse, bounce or wobble. I would use one on your top link at most. Drag links by the handle to change the order. If you used the Add Samples button to try things out, it adds ten placeholder links, so delete those before you share the page.",
          "4. A link to a specific YouTube video (including Shorts and live links) or a Spotify track, album, playlist, episode, show or artist is shown as a player that plays on your page. A link to a channel or home page stays a normal button.",
          "5. Open Socials and add your profiles. Ten platforms have built-in icons: Instagram, YouTube, WhatsApp, Facebook, LinkedIn, GitHub, Threads, Telegram, TikTok and X. For WhatsApp, use the wa.me format with your country code and number.",
          "6. In Themes, choose one of 37 colour themes, a mobile layout and a desktop layout (12 of each), or build a custom theme. You can upload up to five background images, with sliders for dimming and blur, so text stays readable.",
          "7. In Settings, decide whether links open in a new tab, whether social icons show, and write a Meta Title and Meta Description for your page. You can also export your data as a JSON file from there.",
        ],
      },
      {
        heading: "Review it every few weeks",
        paragraphs: [
          "A bio page is never finished. Every few weeks, open your dashboard. The Overview shows total Profile Views and Link Clicks, and the Links page shows a click count next to each link. Divide a link's clicks by the page views for a rough idea of how often visitors choose it.",
          "Then act on what you see. Move links that do well higher up. Rewrite the label of a link that matters but gets few taps, and check it again in a couple of weeks. Remove links that nobody uses.",
          "Two details are worth knowing in LinkinBio. Editing a link keeps its click count, but deleting a link and adding it again starts the count from zero, so edit rather than recreate when you only want to change the label or URL. And a YouTube or Spotify link that plays on the page does not register clicks, because the visitor never leaves. If you need to measure a video, use a normal link to it instead of a player.",
          "Keep the routine small: one priority at the top, a short list below it, labels that say what people get, and a quick tidy-up every few weeks. That is most of what makes a bio page work.",
        ],
      },
    ],
  },
];
