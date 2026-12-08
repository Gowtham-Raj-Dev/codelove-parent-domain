import type { Article } from "./data";

/*
 * Long-form guides for the Websites and Image categories.
 * Tool details quoted here come from the tools' own code:
 *  - MiniSites, minisites.codelove.in → minisites-codelove/src/lib/site-images.ts (20 photos, 100 KB, JPG/WebP),
 *    src/lib/themes.ts (48 templates, 10 categories), src/lib/blocks.ts (blocks + starter pages),
 *    src/components/site/site-view.tsx (WhatsApp / enquiry / map), src/app/dashboard/* (menu, SEO settings),
 *    src/app/u/[username]/page.tsx + src/lib/public-sites.ts (sites with 150+ characters of own text are indexable)
 *  - Webly, webly.codelove.in → webly-codelove/site/api.js (read-only Google scopes, GA4 + GSC calls),
 *    site/sections.js (dashboard tabs), site/tools.js (9 tools, audit checks, PageSpeed, uptime)
 *  - CodeLove Toolkit, toolkit.codelove.in → i-love-convert/src/data/tools.js (54 tools),
 *    src/tools/ImageTools.jsx, src/tools/DocumentTools.jsx, package.json (pdf-lib, pdfjs-dist, jszip)
 */

export const websiteGuides: Article[] = [
  {
    slug: "how-to-make-a-free-website-for-small-business",
    title: "How to Make a Free Website for a Small Business (Pages, Photos, WhatsApp and Google)",
    excerpt:
      "What a small business website really needs, what to write in each part, how to prepare photos, how WhatsApp links and Google Business Profile fit in, and what a custom domain is. Then a step-by-step build in a free builder.",
    category: "Websites",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 8, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-teal-500 to-cyan-600",
    icon: "layout",
    image: "/images/screens/minisites-1.jpg",
    intro:
      "Most small businesses do not need a big website. A customer who finds you wants to know four things fast: what you sell, roughly what it costs, where you are and how to reach you. A one-page site that answers those clearly, loads quickly on a phone and has a working WhatsApp button will do more for a shop, tutor, salon or home-service business than a ten-page site nobody updates. This guide covers what to put on the page, how to write it, how to shoot and prepare photos, how WhatsApp and Google Business Profile fit in, and what a custom domain actually is. At the end I walk through building it in MiniSites, the free builder I made at minisites.codelove.in.",
    takeaways: [
      "A clear one-page site beats a big unfinished one: what you do, prices, location, hours and contact.",
      "Write the first line for a stranger: what you do, where, and for whom.",
      "Use your own photos, resized and compressed. Under 100 KB per photo is a good target for most website images.",
      "A wa.me link with your full number (country code, no plus sign or spaces) opens a WhatsApp chat in one tap.",
      "Google Business Profile is free and is often where local customers see you first. Your website link belongs there.",
      "A domain is rented by the year. Register it in your own name and keep auto-renew on.",
    ],
    content: [
      {
        heading: "Start with what the site has to do",
        paragraphs: [
          "Before you pick colours or templates, write down the one action you want a visitor to take. For a restaurant it might be ordering on WhatsApp. For a tutor it is booking a demo class. For a plumber it is a phone call. For a boutique it might be visiting the shop. Everything on the page should make that action easier, and anything that does not help can wait.",
          "Next, think about where people will come from. Small business visitors rarely arrive by typing your address. They tap a link in your Google Maps listing, your Instagram bio, a WhatsApp forward or a QR code on your counter. Almost all of them are on a phone. So design for a narrow screen first, keep the important things near the top, and make every button big enough to hit with a thumb. And pick a setup you can update in five minutes, because you will need to.",
        ],
      },
      {
        heading: "The sections a small business site needs",
        paragraphs: [
          "You can put everything on one long page with sections, or split it into several pages. For most small businesses one page is enough and works better on phones, because people scroll instead of hunting through a menu. Add separate pages only when one section grows too long, such as a full menu or a large product list.",
          "The core sections are: a top banner (your name, one line about what you do, and the main button), services or products with prices, a short about section, photos, reviews, a few common questions, and a contact section with address, map, phone, WhatsApp and opening hours.",
          "Put them roughly in the order a customer thinks. First, am I in the right place? Then, do they have what I need, and at what price? Then, can I trust them? Last, how do I reach them? The contact details should also appear near the top, usually as a button in the banner, so nobody has to scroll to the bottom to call you.",
        ],
      },
      {
        heading: "What to write, part by part",
        paragraphs: [
          "The top line matters most. Say what you do, where, and for whom, in plain words. \"Home-style meals and evening snacks in Anna Nagar, delivered nearby\" tells a visitor far more than \"Welcome to our website\" or a slogan. Under it, add one short sentence and a single clear button such as Order on WhatsApp or Book a free demo.",
          "For services and products, list the real things you sell with a price or a starting price. People hesitate to contact a business when they have no idea of the cost. If prices vary, write \"from Rs 299\" or give two or three example packages. Use the words customers use, not trade jargon.",
          "Keep the about section short and specific: how long you have been running, who works there, what you do differently. Real details build trust faster than adjectives like best, premium or world-class. In the FAQ, answer the questions you already get on the phone: delivery areas, payment methods, parking, how long a job takes, whether you need an appointment.",
          "Write the same business name, address and phone number everywhere: on your site, your Google listing, your social profiles and your printed material. Consistent details make it easier for customers, and for search engines, to understand that they all describe the same business.",
        ],
      },
      {
        heading: "Photos: what to shoot and how to prepare them",
        paragraphs: [
          "Your own photos beat stock photos almost every time. Shoot the shop front so people recognise it, the inside, your best products or dishes, your team at work, and before-and-after results if you offer a service. Daylight from a window is the easiest good light. Clean the background, hold the phone steady and take a few shots of each thing. Ask permission before you post photos of customers or staff.",
          "Phone photos are usually 3 to 12 MB each, far more than a website needs. A big banner looks sharp at about 1,600 px wide, and gallery or product photos at 800 to 1,200 px. Resize to that width first, then compress as JPG or WebP. Most photos end up well under 100 KB with no visible loss, and the page loads much faster on mobile data.",
          "Use landscape photos for wide banners and square or portrait photos for product cards, so the template does not crop off the important part. If a photo has to be cropped, crop it yourself before uploading, so you choose what stays in the frame.",
        ],
      },
      {
        heading: "WhatsApp, phone and the contact section",
        paragraphs: [
          "In many places WhatsApp is how customers prefer to reach a small business. A click-to-chat link opens a chat with you in one tap, without the visitor saving your number. The format is https://wa.me/ followed by your full number with the country code and no plus sign, spaces or dashes. For an Indian number that looks like wa.me/919876543210. You can add ?text= followed by a pre-filled message so the customer only has to press send.",
          "Also offer a normal phone link (tel:) for people who prefer to call, and an email address for longer questions or business enquiries. Do not hide contact details inside an image, because a visitor cannot tap or copy them, and screen readers cannot read them.",
          "Add your opening hours and an embedded map with a Directions button. Then test every button on your own phone: a wrong digit in a WhatsApp link quietly loses you customers.",
        ],
      },
      {
        heading: "Google Business Profile: the other half of being found",
        paragraphs: [
          "When someone searches for a type of shop or service nearby, Google often shows a map with local business listings before the ordinary results. Those listings come from Google Business Profile, which is free. For a local business this profile is frequently more important than the website itself, and the two work best together.",
          "Create or claim your profile at business.google.com. Choose the most accurate primary category, enter the same name, address and phone number you use on your site, set your hours (including holiday hours), add photos, and paste your website link into the website field. Google then asks you to verify that you run the business. The method varies by business and country; it may be a short video of your premises, a phone or email code, or a postcard.",
          "After that, keep it alive. Reply to reviews, both good and bad, politely. Ask happy customers to leave a review, but never offer rewards for reviews or write fake ones, which is against Google's rules. Update hours when they change. Post new photos now and then. The website gives people the full picture; the profile is what gets them to look.",
        ],
      },
      {
        heading: "Custom domains in plain words",
        paragraphs: [
          "A domain is the address of a website, like yourshop.in. You never buy it forever. You rent it from a registrar for one or more years and renew it. A .com or .in name usually costs a modest yearly fee, but check the renewal price as well as the first-year price, because some registrars offer a cheap first year and charge more later.",
          "Register the domain in your own name and with your own email address, not your web designer's. Turn on auto-renew and keep the payment card up to date. An expired domain can be bought by someone else, and getting it back can be difficult or impossible.",
          "A domain is connected to a website through DNS records at the registrar, usually an A or CNAME record pointing at the host. Many registrars also offer URL forwarding, which sends visitors from your domain to another address. You do not need a domain on day one; a free address is fine to start.",
        ],
      },
      {
        heading: "Building it in MiniSites, step by step",
        image: "/images/screens/minisites-2.jpg",
        paragraphs: [
          "I built MiniSites for exactly this kind of one-page business site. It is free and you sign in with a Google account. Here is the flow.",
          "1. Open minisites.codelove.in and sign in. In Site Identity, choose your username. Your site lives at minisites.codelove.in/yourname, which you can share right away.",
          "2. Open Website Templates and pick a design. There are 48 templates in 10 groups: Business, Food & Café, Shop & Store, Creative & Portfolio, Personal & Resume, Beauty & Wellness, Events & Wedding, Tech & Startup, Education & Coaching and Local Services. A template changes the whole layout, fonts and colours, not just a colour skin, and you can switch later without losing your content.",
          "3. Open Website Builder and press Starter pages. Choose the one closest to your business, such as Restaurant / Café, Salon / Spa / Fitness, Tuition / Academy or Local service / Home services. It fills the page with ready sections and sample text. Then replace every word and photo with your own. You can add, remove and reorder blocks, including Hero / Promo banner, Features / Services, Pricing plans, Products showcase, Photo gallery, Reviews, FAQ, Enquiry form, Map & opening hours and Contact card.",
          "4. Add photos. Each account can keep up to 20 photos, and each must be a JPG or WebP under 100 KB. PNG files are not accepted. If a photo is too big, the upload box links to the free compressor and resizer in CodeLove Toolkit. The 100 KB limit is deliberate: it keeps pages fast on mobile data.",
          "5. Fill in the contact parts. In the WhatsApp field you can type your number like +91 98765 43210 and it becomes a wa.me chat link. The Enquiry form does not store messages on a server: when a visitor presses send, it opens WhatsApp (or their email app) with their name, phone and message already written, addressed to you. The Map block shows a Google map with a Directions button and your opening hours.",
          "6. In Settings, fill in the Website Title Tag and Meta Description, then use Action Links and Social Bar for your other profiles. The Overview page shows simple view and click counts.",
          "One honest note on search. MiniSites pages are made to be shared: in your Google Business Profile website field, your Instagram and WhatsApp Business profiles, and on a printed QR code. A site can also appear in Google once it has enough of your own words: at least about 150 characters of your own text, not the template sample text. It is added to the MiniSites sitemap at the next daily rebuild, and you can switch this off with Hide from Google search in Settings. MiniSites does not connect custom domains, so if ranking a site on your own domain is a main goal, plan for that later. Your Google Business Profile still does most of the local search work.",
        ],
      },
      {
        heading: "Keeping it fast and up to date",
        paragraphs: [
          "Speed comes mostly from three things: small images, few heavy scripts and no auto-playing video. Keep photos compressed, embed only one or two videos, and avoid adding lots of third-party widgets. Open your site on mobile data, not office Wi-Fi, to see what a customer sees.",
          "Set a monthly reminder to check prices, hours, photos and every button, and update the site the same day anything changes. Wrong opening hours cost more trust than having no website at all.",
        ],
      },
    ],
  },
  {
    slug: "how-to-check-website-seo-and-traffic-free",
    title: "How to Check Your Website's SEO and Traffic for Free (Search Console, GA4 and Core Web Vitals)",
    excerpt:
      "A plain guide to the free tools that tell you whether Google indexes your pages, what people search to find you, how visitors behave and how fast your site feels. With the real Core Web Vitals thresholds and a monthly routine.",
    category: "Websites",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 8, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-sky-500 to-indigo-600",
    icon: "search",
    image: "/images/screens/webly-1.jpg",
    intro:
      "You do not need a paid SEO suite to understand how your website is doing. Google gives you two free tools that answer most questions: Search Console tells you what happens before someone clicks (is the page indexed, which searches show it, how often people click), and Google Analytics 4 tells you what happens after (how many visitors, where they came from, what they did). Add a page speed test and a quick check of your titles, sitemap and robots.txt, and you have a complete health check. This guide explains each part in plain words, then shows how I look at all of it in one place with Webly, the free dashboard I built at webly.codelove.in.",
    takeaways: [
      "Search Console answers before-the-click questions. GA4 answers after-the-click questions. You need both.",
      "Submit a sitemap, then use the Page indexing report and URL Inspection to see which pages Google has actually indexed.",
      "Pages with many impressions but few clicks usually need a better title and description.",
      "Good Core Web Vitals: LCP within 2.5 seconds, INP within 200 milliseconds, CLS within 0.1.",
      "robots.txt controls crawling, not indexing. Use a noindex tag to keep a page out of Google.",
      "A short monthly routine catches most problems before they cost you traffic.",
    ],
    content: [
      {
        heading: "Two tools, two different questions",
        paragraphs: [
          "Google Search Console is about your site's life inside Google Search. It reports which pages are indexed, which queries showed them, how often they appeared (impressions), how many people clicked, and any crawling problems.",
          "Google Analytics 4 (GA4) is about visitors once they arrive, from any source: Google, social media, email, a WhatsApp link or someone typing your address. It counts users and sessions, shows which pages they view, which country and device they use, and which actions they take.",
          "The numbers will never match exactly. A visitor may leave before the tracking code loads, block analytics or decline cookies, so a Search Console click does not always become a GA4 session. Use each tool for what it measures well.",
        ],
      },
      {
        heading: "Setting up Search Console, sitemap and robots.txt",
        paragraphs: [
          "Go to search.google.com/search-console and add your site. A Domain property covers every version of the site (http, https, www and any subdomain) and is verified with a TXT record in your DNS settings. A URL-prefix property covers one exact address and can be verified with an HTML file, a meta tag, or your existing Google Analytics or Tag Manager code. If you can edit DNS, the Domain property is the better choice.",
          "Next, submit a sitemap in the Sitemaps section. A sitemap is an XML file, usually at /sitemap.xml, that lists the pages you want in Google. One sitemap file can hold up to 50,000 URLs. Most site builders and frameworks can generate one for you. List only real, public pages that you want indexed: no login pages, no thank-you pages, no duplicates.",
          "robots.txt, at the root of your domain, tells crawlers which paths they may fetch. It is also a good place for a Sitemap: line with the full sitemap address. The common misunderstanding is that blocking a page in robots.txt keeps it out of Google. It does not. It only stops crawling, and a blocked page can still be indexed from links elsewhere. To keep a page out of search results, let it be crawled and add a noindex robots meta tag.",
        ],
      },
      {
        heading: "Is my page in Google? Reading the Page indexing report",
        paragraphs: [
          "The Page indexing report (under Indexing, then Pages) splits your known URLs into indexed and not indexed, and gives a reason for each group that is not. Some reasons are normal. Page with redirect and Alternate page with proper canonical tag usually mean Google is correctly ignoring a duplicate. Excluded by noindex tag is fine if you added it on purpose and a serious bug if you did not.",
          "Two reasons need attention. Discovered, currently not indexed means Google knows the URL but has not crawled it yet. Crawled, currently not indexed means Google fetched the page and decided not to include it for now, which often points to thin or very similar content. The fix is rarely technical. Make the page clearly useful and different from your other pages, and link to it from related pages on your own site.",
          "For a single page, paste its address into the URL Inspection bar at the top of Search Console. It tells you whether that URL is indexed, which canonical Google chose and when it was last crawled. After a real fix you can press Request indexing. A site:yourdomain.com search only gives a rough estimate, so trust Search Console instead.",
        ],
      },
      {
        heading: "What people search: the Performance report",
        paragraphs: [
          "The Performance report shows four numbers for Google Search: clicks, impressions, CTR (clicks divided by impressions) and average position. You can view them by query, page, country, device and date, and compare two periods. Data usually arrives with a delay of about two days, so the last couple of days always look low.",
          "The most useful view is Queries sorted by impressions. Look for searches with many impressions and a low CTR. Google is already showing your page for them, but people are not choosing it. That usually means the title or description does not match what they wanted. Rewriting those two lines is often the fastest win in SEO.",
          "Then look at queries with an average position of roughly 8 to 20. These pages are close. Answering the query more completely, and linking to the page from your related pages, can move it up. Treat average position as a trend, not an exact rank.",
        ],
      },
      {
        heading: "Titles and meta descriptions that earn the click",
        paragraphs: [
          "The title tag is the blue headline in search results and the text in the browser tab. Put the main topic first, make it specific, and keep it to roughly 50 to 60 characters so it is not cut off. Every page needs its own title; ten pages all called Home tell Google nothing.",
          "The meta description is the grey text under the title. It does not directly change rankings, but it affects whether people click. Aim for about 120 to 160 characters that say what the page offers and why it is worth opening. Google sometimes rewrites descriptions and titles using text from the page, especially when yours do not match the query, which is another reason to write them honestly.",
          "Give each page one H1 heading that matches its topic, use H2 and H3 for sections, and add descriptive alt text to meaningful images. It simply makes the page easy for people and crawlers to understand.",
        ],
      },
      {
        heading: "GA4 basics: users, sessions and engagement",
        paragraphs: [
          "To use GA4, create a property at analytics.google.com, add a web data stream, and install the Google tag (the gtag.js snippet with your G- measurement ID) on every page. Data appears in Realtime within minutes and in standard reports after about a day.",
          "The key terms: a user is a browser or device GA4 recognises, a session is one visit, and an engaged session is a visit that lasted longer than 10 seconds, viewed at least two pages, or triggered a key event. Engagement rate is engaged sessions divided by all sessions. It replaced bounce rate as the main quality signal in GA4 and is a better question to ask: did people actually do something?",
          "Check Traffic acquisition first (which channels bring visitors: Organic Search, Direct, Referral, Organic Social) and Pages and screens. When you share links on social media or in email, add UTM tags (utm_source, utm_medium, utm_campaign) so those visits are credited to the right source instead of Direct.",
        ],
      },
      {
        heading: "Page speed and Core Web Vitals",
        paragraphs: [
          "Core Web Vitals are Google's three measures of how a page feels to real visitors. Largest Contentful Paint (LCP) is how long the main content takes to appear; good is 2.5 seconds or less, and over 4 seconds is poor. Interaction to Next Paint (INP) is how quickly the page responds to taps, clicks and key presses; good is 200 milliseconds or less, and over 500 milliseconds is poor. Cumulative Layout Shift (CLS) is how much content jumps around while loading; good is 0.1 or less, and over 0.25 is poor. A page passes when at least 75% of visits meet the good threshold.",
          "There are two kinds of data. Field data comes from real Chrome users and appears in the Core Web Vitals report in Search Console and in the top part of PageSpeed Insights, but only when a site has enough traffic. Lab data comes from a single simulated test (Lighthouse). A lab test cannot measure INP, because nobody is tapping the page, so it reports Total Blocking Time (TBT) as a stand-in: heavy JavaScript that blocks the main thread hurts both.",
          "The usual fixes are simple. For LCP, resize and compress the main image and do not lazy-load the image at the top of the page. For CLS, give images and embeds a width and height. For INP and TBT, remove scripts you do not need and load the rest with async or defer. Always check the mobile result.",
        ],
      },
      {
        heading: "Doing the checks in one place with Webly",
        image: "/images/screens/webly-2.jpg",
        paragraphs: [
          "I run several websites, and opening Search Console, Analytics and PageSpeed for each one got tedious. So I built Webly, a free browser dashboard at webly.codelove.in. Here is what it does.",
          "1. Connect your Google account in Connections. Webly asks for read-only access to Analytics and Search Console. It can show your data but cannot change anything in your Google accounts. All the sites in your accounts then appear together.",
          "2. The Analytics section has Overview, Pages, Sources, Locations, Devices, Events and Live tabs, built from GA4 metrics such as active users, sessions, page views, engaged sessions and new users. The Search section has Overview, Queries, Pages, Countries, Devices, Index and Targets tabs from Search Console. The Index tab lists your submitted sitemaps, lets you inspect any URL (Google allows about 2,000 inspections per day), and can check the index status of your ten pages with the most clicks in one go.",
          "3. The free tools work on any domain you type. Site Audit runs a list of checks on a page and gives a copy-paste fix for each problem: page status and server response time, HTTPS, title length (it flags under 25 or over 65 characters), meta description length, H1 count, an accidental noindex, canonical tag, mobile viewport, Open Graph and Twitter cards, structured data, image alt text and dimensions, render-blocking scripts, mixed content and whether an analytics tag is present. Site Health adds robots.txt and sitemap.xml checks and sums everything into one score per site.",
          "4. Page Checker reads your sitemap and checks every page's title, description, headings, canonical and status code. Broken Links scans the pages, follows each link and image, and shows every broken one with the page it is on. PageSpeed runs Google's Lighthouse test for mobile and desktop and lists FCP, LCP, TBT, CLS and Speed Index along with the fixes that save the most time.",
          "5. Rank Tracker lists your Search Console queries for the last 28 days with position, change, impressions and clicks. Uptime Monitor checks your sites every 5 minutes while the page is open and keeps 3 days of history in your browser. UTM Builder makes tagged links with presets for YouTube, Instagram bio, WhatsApp and email, and Quick Links opens the main Google test tools for any site.",
          "One limitation: the audit tools read the HTML your server sends. If your site adds its titles with JavaScript after loading, some tags may show as missing, so confirm with URL Inspection in Search Console.",
        ],
      },
      {
        heading: "A 15-minute monthly routine",
        paragraphs: [
          "Once a month, do the same short check. In Search Console, open Page indexing and look for any sudden rise in not-indexed pages or a new error. Open Performance, compare the last 28 days with the previous period, and note the pages that gained or lost the most clicks. Pick one high-impression, low-CTR page and rewrite its title and description.",
          "In GA4, look at Traffic acquisition for big changes in any channel. Run a mobile PageSpeed test on your two most visited pages, scan for broken links, and check that the sitemap lists your new pages.",
          "Write down what you changed and the date. SEO changes take weeks to show, and a log is the only way to know what worked. No tool can promise rankings; these checks just make sure nothing technical is holding good pages back.",
        ],
      },
    ],
  },
  {
    slug: "convert-images-and-pdfs-in-your-browser",
    title: "How to Convert and Edit Images and PDFs in Your Browser (and Where the Limits Are)",
    excerpt:
      "What it really means when a tool runs in your browser, why big files can crash a tab, and how to convert, compress, crop, remove backgrounds and work with PDFs without uploading anything. Honest about what browser tools can and cannot do.",
    category: "Image",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 8, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-purple-500 to-violet-600",
    icon: "image",
    image: "/images/screens/iloveconvert-1.jpg",
    intro:
      "Many free file tools ask you to upload a photo or PDF to their server, wait, and download the result. A growing number now do the work inside your browser instead, so the file never leaves your device. That is great for privacy and speed, but it also comes with real limits that nobody explains: memory, file size, browser differences and what JavaScript can and cannot do with complex formats like Word files. This guide explains how browser-based processing works, where it breaks, and how to handle common jobs with images and PDFs. I use CodeLove Toolkit, the free set of 54 browser tools I built at toolkit.codelove.in, for the step-by-step parts.",
    takeaways: [
      "Browser tools read your file into the tab's memory and process it there. Nothing has to be uploaded.",
      "Memory is the main limit: a 6000 x 4000 photo needs about 96 MB once decoded, before any editing.",
      "Re-saving an image through the browser removes its metadata, including camera and GPS location data.",
      "Simple background removal works by colour and suits plain backgrounds. Hair and busy scenes need manual touch-up.",
      "PDF merge, split and password tools work well in the browser. Complex Word or PowerPoint layouts do not convert faithfully.",
    ],
    content: [
      {
        heading: "What runs in the browser actually means",
        paragraphs: [
          "When you open a browser-based tool, your browser downloads the web page and its JavaScript code once. When you choose a file, the browser reads it from your disk into the memory of that tab. The code then works on it directly: for images it draws the picture onto an HTML canvas and re-encodes it, and for PDFs it uses JavaScript libraries that can read and write the PDF format. The result is created in memory and offered as a download. At no point does the file need to travel to a server.",
          "CodeLove Toolkit works this way. The image tools use the canvas, the PDF tools use pdf-lib to build and edit PDFs and pdf.js to read and render them, and batch downloads are zipped in the browser with JSZip. When you close the tab, the temporary copies are gone from memory.",
          "You can check this yourself on any tool that makes the claim. Open your browser's developer tools, go to the Network tab, then process a file. If the tool is truly local, you will not see a large upload request the size of your file. This is a good habit before putting anything sensitive, such as an ID card or a bank statement, into an online tool.",
        ],
      },
      {
        heading: "The limits: memory, big files and browser differences",
        paragraphs: [
          "The biggest limit is memory. A JPG on disk is compressed, but to edit it the browser has to decode it into raw pixels at 4 bytes per pixel. A 24-megapixel photo (6000 x 4000) becomes about 96 MB in memory, and a tool may hold two or three copies while it works. Ten such photos in a batch can use over a gigabyte. On a phone or an older laptop, the browser may slow down or simply reload the tab without warning.",
          "Browsers also limit how large a single canvas can be, and these limits differ between browsers and devices; mobile Safari has historically been the strictest. If a very large image fails or comes out blank, resize it smaller first or use a desktop browser. PDFs have the same issue in a different form: the whole file is loaded into memory, so a 200 MB scanned PDF can be too much for a phone even when a 5 MB text PDF is instant.",
          "Practical rules: process big files a few at a time, close other heavy tabs, use a desktop browser for anything huge, and resize oversized photos before doing anything else to them. Format support depends on the browser too. Every modern browser can save PNG and JPG from a canvas, and Chrome, Edge and Firefox can save WebP. If a WebP result looks larger than expected in another browser, try one of those.",
          "Some formats are simply not covered. Toolkit has no converter for HEIC (the iPhone photo format) or AVIF. On an iPhone you can switch the camera to Most Compatible in Settings, then Camera, then Formats, to shoot JPG, and iOS often converts HEIC to JPG automatically when you pick a photo in a web upload box.",
        ],
      },
      {
        heading: "Converting between image formats",
        paragraphs: [
          "Choosing the format is about what is in the picture. JPG is for photos: small files, no transparency. PNG is lossless and supports transparency, which suits logos, screenshots and cut-out images, but photos saved as PNG are often several times larger than the same photo as a JPG. WebP does both jobs and is usually smaller than either, and every current browser displays it.",
          "In Toolkit, JPG to PNG, PNG to JPG and WEBP to PNG all accept several files at once and offer a single ZIP download. PNG to JPG has a quality slider that starts at 90% and a background colour option: JPG has no transparency, so transparent areas must be filled with a colour. White is the safe default for product images; pick your page background colour for logos.",
          "Converting a JPG to PNG does not improve its quality. The detail lost by JPG compression is already gone, and the PNG only stores the same pixels in a bigger file. Convert to PNG when a program or website requires it, or before removing a background, not to make a photo look better.",
        ],
      },
      {
        heading: "Compressing, resizing, cropping and watermarking",
        image: "/images/screens/iloveconvert-2.jpg",
        paragraphs: [
          "For smaller files, resize first and compress second. Pixel count drives file size, so taking a 4000 px wide photo down to 1600 px removes about 84% of the pixels before compression even starts. The Image Resizer takes a width and height in pixels with a Lock Ratio option, or a Scale percentage. It can go up to 200%, but enlarging never adds real detail; it only makes the existing pixels bigger.",
          "The Image Compressor offers JPEG or WebP output and a quality slider that starts at 75% and goes up to 95%. Around 70 to 80% is usually invisible for photos on a screen. It shows the original and new size for every file, so you can see when you have reached a target such as 100 KB for a website or an upload form.",
          "Crop Image has 1:1, 16:9, 4:3 and 4:5 presets plus free sizing, which covers profile pictures, video thumbnails and feed posts. Rotate Image turns by 90 degree steps and can flip horizontally or vertically. Watermark Image adds your text with a chosen colour and opacity in one of five positions: the four corners or the centre.",
          "One side effect is worth knowing. Any image re-saved through a canvas loses its metadata: camera model, date, and GPS location if the phone recorded it. That is usually a privacy benefit when posting photos publicly, but keep the original if you need that information later.",
        ],
      },
      {
        heading: "Removing a background without AI",
        paragraphs: [
          "Background removal sounds like it must need artificial intelligence, and the best results for hair and complex scenes do come from AI models. But a lot of everyday cases, such as a product on a white table, a logo on a coloured box or a signature on paper, can be handled by a simpler method that looks at colour.",
          "Toolkit's Background Remover works that way. It samples colours from the edges of the image, then removes connected areas that are close to those colours, leaving the subject. The Auto Edge Sensitivity slider (default 32) controls how different a colour may be and still count as background: raise it if bits of background remain, lower it if parts of the subject disappear, and press Re-run Auto to try again.",
          "Then fix the edges by hand. Manual Clear is a brush that erases leftover spots, Manual Fill paints back parts of the subject that were removed, and Tap Clear removes a whole connected area of one colour in one tap, which is ideal for gaps between arms or inside letters. Brush size is adjustable and Undo steps back. The result is saved as a PNG with a transparent background.",
          "To get a clean result, start with a good photo: a plain background that contrasts with the subject, even light and no strong shadows. A dark product on a white sheet near a window will cut out almost perfectly. A person with loose hair in front of a busy street will not, with this or any colour-based tool.",
        ],
      },
      {
        heading: "PDF tools: what works well and what does not",
        image: "/images/screens/iloveconvert-3.jpg",
        paragraphs: [
          "Structural PDF jobs are a great fit for the browser. Merge PDF joins several files in the order you set. Split PDF extracts the pages you type, using ranges like 1-3, 5, 8-10. PDF Protect adds an open password using standard 128-bit RC4 encryption, which every PDF reader understands; it is fine for casual privacy, but for highly sensitive documents use a desktop tool that offers AES-256. PDF Unlock removes a password you know. It works by rendering each page as an image, so the unlocked file's text is no longer selectable and the file may be larger.",
          "Compress PDF in Toolkit rebuilds the file's internal structure more compactly. It does not lower the quality of the images inside, so text-heavy PDFs may shrink a little, while scanned PDFs, which are mostly images, will barely change. To shrink a scan a lot, you need a tool that re-compresses the page images, or a lower resolution when scanning.",
          "Format conversion is where browser tools, including mine, are honest compromises. PDF to Word extracts the selectable text page by page into a Word-compatible .doc file; it does not keep the layout, and scanned pages have no text to extract because there is no OCR. Word to PDF, Excel to PDF and PPT to PDF read the text from .docx, .xlsx or .csv and .pptx files and lay it out as a clean, simple PDF; images, exact fonts and complex formatting are not carried over, and Excel to PDF prints up to 8 columns. These tools use the standard PDF fonts, which cover English and Western European characters only, so text in Tamil, Hindi and other scripts will not survive. For a pixel-perfect copy of a designed document, use Save as PDF or Print to PDF in the program that made it.",
        ],
      },
      {
        heading: "A real workflow: preparing photos for a website or form",
        paragraphs: [
          "Here is the sequence I use for website photos. Crop first so the subject sits where you want it. Resize to the width the site actually displays, about 1,600 px for a full-width banner or 800 to 1,200 px for cards and galleries. Then compress to WebP or JPEG at around 75% and check the size. Most photos land well under 100 KB. MiniSites, my website builder, requires exactly that: JPG or WebP under 100 KB, and its upload box links straight to these tools.",
          "Online forms such as job portals and exam applications often ask for something like a JPG between 20 and 50 KB at set pixel dimensions. Use the resizer to hit the exact dimensions with Lock Ratio off, then lower the compressor quality step by step until the size fits. For a signature, remove the background first, then convert to JPG on a white background.",
          "For PDFs, keep the original, split out only the pages you need to send, and add a password before emailing anything personal. Share the password through a different channel.",
        ],
      },
      {
        heading: "When a browser tool is not the right choice",
        paragraphs: [
          "Browser tools are best for quick, everyday jobs on normal-sized files when you care about privacy and do not want to install anything. They are not the right choice for very large batches (hundreds of RAW photos), professional retouching, OCR on scanned documents, or converting richly formatted office documents where every font and table must match.",
          "For those, use desktop software or the export options in the program that created the file. And if a tool keeps crashing on a 150 MB file, the cause is usually memory, so try a smaller file or a desktop browser.",
        ],
      },
    ],
  },
];
