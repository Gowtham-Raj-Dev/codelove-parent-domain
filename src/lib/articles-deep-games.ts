import type { Article } from "./data";

/*
 * Long-form Games guides (two rewrites with the same slugs, plus one new guide).
 * Facts about the tools come from their own code:
 *  - JavaPlay, javaplay.codelove.in → java-game-emu/README.md, web/engine/launcher.js, web/engine/midp-misc.js,
 *    web/app/app.js, web/games/catalog.json, web/index.html (FAQ), web/version.json, android/app/src/main/AndroidManifest.xml
 *  - CodeLove Games, games.codelove.in → games.codelove.in/src/lib/games.ts, src/components/games/<game>/manifest.ts,
 *    src/components/games/shared/{adaptive-res,assets,ui,touch-layout}.ts(x), src/lib/gltf-load.ts, public/decoders, public/downloads
 */

export const gameGuides: Article[] = [
  {
    slug: "how-to-play-old-java-phone-games-on-android-and-pc",
    title: "How to Play Old Java Phone Games on Android and PC",
    excerpt:
      "What J2ME games really were, why modern phones cannot open a .jar, how emulators like J2ME Loader, KEmulator and FreeJ2ME differ, and a step-by-step guide to playing legally in your browser, on Android or on Windows.",
    category: "Games",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 22, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-emerald-500 to-teal-600",
    icon: "smartphone",
    featured: true,
    image: "/images/screens/javaplay-1.jpg",
    intro:
      "Before app stores, most phone games were small Java programs, often under 1 MB, played with a numeric keypad on a screen no bigger than a matchbox. Millions of people grew up with them on Nokia, Sony Ericsson, Samsung and Motorola handsets. Today's Android phones and PCs cannot open those .jar files on their own, because the Java platform they were written for no longer ships on any device. The good news is that the games themselves are tiny and well understood, so an emulator can run them on almost anything. This guide explains how J2ME games worked, which emulators exist, where to find games you are allowed to play, and then walks through JavaPlay, the free J2ME emulator I built at javaplay.codelove.in.",
    takeaways: [
      "A J2ME game is a .jar file. The .jad file is only a short description, not the game.",
      "Most games were built for one screen size, from 128×128 to 240×320 or larger. The right size fixes most display problems.",
      "J2ME Loader (Android), KEmulator (Windows) and FreeJ2ME (desktop) are the best-known emulators. JavaPlay runs in a browser tab.",
      "Old commercial games are still under copyright. Play games you own, or openly licensed ones.",
      "Saves stay on the device that played them. Clearing browser data removes them.",
      "JavaPlay runs 2D MIDP 1.0/2.0 and Nokia UI games. 3D (M3G, Mascot Capsule) and online features are not supported yet.",
    ],
    content: [
      {
        heading: "What J2ME games actually were",
        paragraphs: [
          "J2ME, later renamed Java ME, was a cut-down version of Java for small devices. On phones it came as two layers. CLDC (Connected Limited Device Configuration) gave a tiny Java virtual machine and a minimal set of classes for strings, maths, threads and data streams. On top of it sat MIDP (Mobile Information Device Profile), which added the screen, the keypad, sound and a small storage system. A game written for this stack was called a MIDlet.",
          "MIDP 1.0 arrived around 2000 and was very basic: you drew on a Canvas and handled key presses yourself. MIDP 2.0, finalised in late 2002, added a proper game API with GameCanvas, Sprite, TiledLayer and LayerManager. That is why so many mid-2000s games share the same scrolling maps and sprite animations.",
          "Phone makers also added their own extras. Nokia's UI API gave full-screen canvases, extra drawing functions and simple sounds before MIDP 2.0 existed, and many early Nokia games depend on it. Later phones added 3D through M3G (JSR 184) or the Mascot Capsule engine. An emulator has to re-create every API a game calls, not only the core Java.",
        ],
      },
      {
        heading: "JAR, JAD and why your phone cannot open them",
        paragraphs: [
          "A .jar file is a ZIP archive. Inside are the compiled Java classes, the images (almost always PNG), sounds (MIDI, WAV or tone sequences) and a manifest file called META-INF/MANIFEST.MF. The manifest names the game, its vendor and the class to start, plus optional hints such as the intended screen size.",
          "A .jad file is a short text file that repeats some of that information so an old phone could check the size and name before downloading the .jar over a slow connection. If you only have the .jad, you do not have the game. This is a very common mistake, and JavaPlay tells you directly if you pick a .jad by accident.",
          "Modern Android does use a language called Java, but it does not run Java ME bytecode or provide the MIDP classes, and desktop Java dropped the phone APIs entirely. So a .jar from 2006 is just an unknown archive to your phone. An emulator fills the gap by providing a virtual machine that runs the game's bytecode and a fake phone around it: screen, keys, sound and storage.",
        ],
      },
      {
        heading: "Screen sizes, soft keys and keypad codes",
        paragraphs: [
          "Old phones came in a handful of standard resolutions, and games were usually built separately for each one. 128×128 was typical of early Nokia Series 40 phones. 128×160 and 176×220 were common on many mid-range handsets, 176×208 on Nokia's Series 60 smartphones, and 240×320 (QVGA) became the standard for most of the late J2ME era. Touch phones near the end brought 360×640 and 480×800. A game drawn for 176×208 shown on a 240×320 screen ends up in a corner or cut off.",
          "Controls followed the same pattern on almost every phone. Two soft keys sat under the screen, and the game drew their labels (such as Menu and Back) in the bottom corners. A D-pad or joystick with a centre select key handled movement, and the number keys doubled as a second D-pad: 2, 4, 6 and 8 to move and 5 to fire or jump. Many games also used * and # for extra actions.",
          "Under the hood each key sends a code. The digits send their character codes (48 to 57), and on Nokia-style phones the D-pad sends -1 to -5 and the soft keys -6 and -7. Some other brands used different numbers, which is one reason a game made for one phone line can ignore a key on another. A good emulator sends the codes the game expects.",
        ],
      },
      {
        heading: "The main emulator options",
        paragraphs: [
          "J2ME Loader is the best-known Android option. It is free and open source, installs as a normal app and supports a wide range of games, including many 3D ones. If you play mostly on an Android phone and want the widest compatibility, it is worth having.",
          "On Windows, KEmulator has been around for many years and is popular with people who mod or study old games. FreeJ2ME is an open-source emulator written in Java that runs on desktop systems and is also available as a core for RetroArch. Both need a little setup.",
          "Browser emulators are the newest group. They re-create the Java virtual machine in JavaScript, so a game runs in an ordinary tab with nothing to install, but they usually support fewer extras than the mature emulators. JavaPlay is in this group. I wrote its engine from scratch in JavaScript, which is also why its Android app is only about 245 KB. No emulator runs everything, so if a title fails in one, trying another is normal.",
        ],
      },
      {
        heading: "Where to get games you are allowed to play",
        paragraphs: [
          "Most famous J2ME games were commercial products, and their copyright did not end when the phones disappeared. The fact that a file is easy to find online does not make it legal to download, and the word abandonware has no legal meaning on its own. I will not point you to download sites for commercial games.",
          "There are good legal options. Some developers and fans released their games as open source or freeware, and you can still find those on project pages such as SourceForge and GitHub. If you kept the .jar files from your own old phone or bought games that came as files, those are yours to use. And some rights holders have re-released classics on modern platforms, which is the cleanest way to replay them.",
          "JavaPlay includes a free library of 163 openly licensed Java games that I host so you can play them in one tap. Each game's details show its author, its licence and a link to its source. 100 are MIT licensed and 47 are GPL-2.0, with the rest under other open licences. Puzzle, arcade and board games are the biggest groups.",
        ],
      },
      {
        heading: "Playing in JavaPlay: browser, Android or Windows",
        image: "/images/screens/javaplay-2.jpg",
        paragraphs: [
          "In a browser, open javaplay.codelove.in and choose Play in browser. Nothing is installed and there is no sign-up. Pick a game from the Free games library, or choose Add game and select a .jar file from your computer or phone. If you add exactly one game, it starts straight away. The game is kept in your browser's storage on that device, so it is still there next time.",
          "On Android, the JavaPlay app can be downloaded from the same site. It runs the same engine inside a small native shell, works on Android 5.0 and newer, and asks only for vibration (for key feedback), internet (for the free library) and, on Android 9 or older, storage access. It is not on the Play Store, so Android will ask you to allow installs from your browser the first time. Only allow that for sources you trust.",
          "On Windows there is also a desktop app with the same engine. It works offline, opens .jar files when you double-click them in Explorer and accepts drag and drop.",
          "Each game you add appears in My games with its icon and screen size. Long-press a card (or use the three-dot button) to remove a game, which also removes its saved progress.",
        ],
      },
      {
        heading: "Controls and keypad settings",
        paragraphs: [
          "Below the game sits a phone keypad: two soft keys, a D-pad with an OK key, and 0 to 9 with * and #. Every key sends the same code an old Nokia would. On a keyboard, the arrow keys move, Enter or Space is OK, F1 and F2 (or Q and E, or [ and ]) are the left and right soft keys, Backspace is the Clear key, and the number keys and * and # work as you would expect. Esc opens the menu. If a game ignores the D-pad, try 2, 4, 6, 8 and 5 instead, because some games only listen to those.",
          "Controls and theme in the menu lets you change how the keypad looks and feels. There are eight themes, an accent colour, separate size sliders for the buttons and the D-pad (70 to 150 percent), a switch to put the D-pad on the right when the phone is sideways, an option to hide the number keys and show a big 5 and OK instead, and vibration on key press. You can also remap any phone key to a different keyboard key. These settings are saved on your device.",
          "Games made for touch phones hide the keypad and take the whole screen, and your taps land in the right place even when the picture is turned. The menu can turn the keypad back on.",
        ],
      },
      {
        heading: "When a game looks wrong: screen size and rotation",
        paragraphs: [
          "JavaPlay tries hard to pick the right screen size by itself. It first reads size hints in the manifest, such as Nokia-MIDlet-Original-Display-Size or MIDlet-Display-Size. If there are none, it looks for a size in the file name or game name. Next it checks the game's PNG images, because a full-screen splash or background usually has exactly the screen's dimensions. As a last step it scans the compiled code for screen sizes the game uses again and again. If nothing is found, it uses 240×320.",
          "Some builds need special handling. Many 480×800 games from Gameloft draw their landscape picture turned 90 degrees, so JavaPlay turns those back automatically. Games that ask for landscape in their manifest are switched to a wide screen, and big touch-era sizes are treated as touch games.",
          "If a game is still cut off, squashed or blank, open the menu while playing. Screen size offers twelve common sizes from 128×128 to 800×480 and restarts the game with the one you pick. Turn game picture rotates the image left or right. JavaPlay remembers both choices for that game. As a rule, if a game offers several builds, the 240×320 one is usually the safest choice.",
        ],
      },
      {
        heading: "Saves, recording and current limits",
        paragraphs: [
          "Old phones saved high scores and progress with RecordStore, a tiny database inside MIDP. JavaPlay keeps each game's RecordStore data in your browser's local storage, labelled with that game's ID, and keeps the .jar files themselves in IndexedDB. This means progress stays on that browser on that device. Private windows, clearing site data or removing the game will delete it, and the Android app, the Windows app and each browser keep separate saves.",
          "The menu also has Record video, which captures the game screen with its music where the browser supports it, plus sound, full screen, restart and exit.",
          "As for limits: JavaPlay supports 2D games for MIDP 1.0 and 2.0 and the Nokia UI API, with MIDI music, tone sequences, Nokia ringtones and WAV or MP3 sound. 3D games that need M3G or Mascot Capsule do not run yet, and online features are not supported. If a 2D game fails, try another screen size first, then another emulator.",
        ],
      },
    ],
  },
  {
    slug: "free-3d-browser-games-no-download",
    title: "Free 3D Browser Games You Can Play Without Downloading",
    excerpt:
      "What modern browser games can and cannot do, how to spot a safe game site, and a genre-by-genre guide to 14 free 3D games that start in a tab on PC or phone, with their controls, online modes and how your progress is saved.",
    category: "Games",
    readingTime: "",
    author: "Gowtham",
    published: "Nov 1, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-amber-500 to-orange-600",
    icon: "play",
    image: "/images/screens/games-1.jpg",
    intro:
      "For a long time, browser games meant Flash: small 2D games that needed a plug-in. Flash is gone, and what replaced it is better. Every modern browser can now draw real-time 3D with the graphics chip in your computer or phone, so a game can load in seconds, run in a tab and save your progress, with no installer and no account. This guide explains what to expect from 3D browser games, how to tell a good site from a sketchy one, and then goes through the 14 free games on CodeLove Games, a collection I build at games.codelove.in.",
    takeaways: [
      "Browser 3D runs on WebGL, which every current desktop and mobile browser supports. No plug-in is needed.",
      "A trustworthy game site never asks you to install a player, an extension or an app just to play in the browser.",
      "CodeLove Games has 14 playable games, from kart racing and skating to tower defense, stealth and a Tamil horror puzzle.",
      "Every game works with keyboard and mouse or touch. Eight of them let you drag and resize the touch buttons.",
      "Progress is saved in your browser, so clearing site data or using a private window starts you from zero.",
    ],
    content: [
      {
        heading: "Why 3D browser games are worth a look",
        paragraphs: [
          "Browsers gained WebGL around 2011, and WebGL 2 is now available in all major browsers, including Safari on iPhone. It gives a web page direct access to the graphics chip, the same hardware a native game uses. Libraries such as three.js make it practical to build full 3D games with lighting, shadows, animated characters and physics on top of it.",
          "The big advantage is friction. There is nothing to install, nothing to update and nothing filling up your storage. A link opens the game on a laptop, a school Chromebook or a phone, and closing the tab is the uninstall. For short sessions, trying a game with a friend, or playing on a device where you cannot install software, that is hard to beat.",
          "There are honest trade-offs. A browser game has to download its files before it starts, so file size is kept small, and the art is usually stylised low-poly rather than photo-realistic. It also shares your device with everything else in the browser, so a heavy page in another tab can slow it down. Within those limits, a well-made browser game feels like a small console or mobile game.",
        ],
      },
      {
        heading: "How to tell a good game site from a sketchy one",
        paragraphs: [
          "A real browser game plays in the page. If a site tells you to download a player, a codec, a launcher or a browser extension before you can play, close it. The same goes for pop-ups that ask you to allow notifications to continue. Neither is needed for a game that runs in WebGL.",
          "Check the address bar for HTTPS and a domain you recognise. Look for an about page, a contact address and a privacy policy that says what is stored. A good game page also tells you the controls and how to play before you start, so you are not guessing.",
          "Be careful with sites that copy other people's games into frames with ads all around them, or that ask for an account before you have seen a single screen. You should be able to try a free game without giving anyone your email address.",
        ],
      },
      {
        heading: "Action and arcade games",
        image: "/images/screens/games-1.jpg",
        paragraphs: [
          "Turbo Karts is a kart racer with nine circuits in three cups, plus Time Trial. You race four rivals over three laps, drift through corners to charge blue, orange and purple mini-turbos, and collect items such as boosts, shields and banana peels. Coins from each race buy more karts, upgrades and fourteen kart designs.",
          "Skate Rush is an endless skateboard runner through a city. You switch lanes past traffic, kickflip over barriers and duck under gates, picking up coins, shields, magnets and jetpacks. Coins unlock 18 skaters, 13 boards and seven stages, from a snowy village to a low-gravity Moon Base.",
          "Sky Hop is a 3D platformer with six worlds of floating islands and ten stages in each, with double jumps, moving platforms, ground-pounds and three hidden stars per stage. Crypt Knight is an action roguelite with 50 stages across five worlds, where you chain combos, block, parry and dodge-roll past skeletons and a skeleton king. Beat Street is a rhythm game: notes slide down four lanes in time with the music, across four tracks and four difficulty levels.",
        ],
      },
      {
        heading: "Strategy, puzzle and relaxed games",
        paragraphs: [
          "Saucer Siege is tower defense with a twist: medieval ballistas, cannons, catapults and turrets defend a valley from flying saucers. It has three maps, four tower types with three upgrade levels, mothership bosses every five waves and a speed control from 1× to 3×.",
          "Kingdom Clash is a base-building strategy game. You grow a village around a Town Hall, build mines, barracks and defences, train troops and heroes, and raid other villages online or through a 100-stage campaign. Hex Haven is the calm opposite: you lay hexagon tiles of meadows, forests, lakes and villages, score points for matching edges, and play for as long as your tile stack lasts, with no timer.",
          "Siege Smash is a physics puzzle where you aim a trebuchet at 14 castles built from blocks that really wobble, crack and topple. Putt Paradise is mini golf with rolling-ball physics on nine island holes with ramps, a windmill, a castle gate and a loop. Both reward patience more than reflexes, which makes them good games to share with younger players.",
        ],
      },
      {
        heading: "Stealth, horror and management",
        paragraphs: [
          "Night Heist is a stealth game with forty heists in five districts: a museum, a manor, the docks, a casino and a tower. You stay out of guards' sight cones, keep to the shadows, time cameras and laser gates, throw coins to distract guards and crack safes. Each heist has three stars: escape, raise no alarm, and take every valuable.",
          "Patti Veedu is a first-person Tamil horror puzzle set in a Chettinad mansion, playable in Tamil or English. Paatti walks the halls with a lantern and hunts by sound, so you crouch, hide in wardrobes and under cots, and listen for her anklet bells while you solve the puzzles that open the four locks on the front door. It is much better with headphones.",
          "Order Up! is a cooking rush: grill patties without burning them, stack each burger exactly as ordered and serve it before customers lose patience. Cannon Cove is an open-sea sailing and trading game with ten island ports, contracts, treasure maps and twelve ships to buy, from a small sailboat to steam freighters.",
        ],
      },
      {
        heading: "Controls on PC and phone",
        image: "/images/screens/games-2.jpg",
        paragraphs: [
          "Open games.codelove.in, choose a game and press Play. Every game has its own page with a trailer or cover, a description, the full list of controls and a short how-to-play section, and the page shows touch controls instead of keys when you visit on a phone or tablet. Reading it first saves a lot of trial and error.",
          "On a computer, most games use W, A, S and D or the arrow keys, with the mouse where aiming or looking matters. The site's games share the same shortcuts: Esc or P to pause, M for music, N for sound effects, H for the how-to-play panel and F for full screen. Patti Veedu has its own interface, so its page lists its own keys.",
          "On a phone, the games switch to on-screen buttons and sticks. In Turbo Karts, for example, the kart accelerates by itself and you steer with buttons under your left thumb. In eight games (Turbo Karts, Night Heist, Saucer Siege, Sky Hop, Siege Smash, Hex Haven, Crypt Knight and Cannon Cove) you can open Edit controls from the pause menu and drag or resize every button. The layout is remembered separately for portrait and landscape. For most action games, holding the phone sideways gives you the best view.",
        ],
      },
      {
        heading: "Online play and Android apps",
        paragraphs: [
          "Three of the games have online modes. In Turbo Karts, Quick Race puts you in a public room of up to six players, or you can create a private room and send friends the invite link or its five-letter code. Cannon Cove lets you make a battle room and share its code, or quick-match against other captains. Kingdom Clash finds rival villages at your Town Hall level for online raids.",
          "Patti Veedu and Kingdom Clash are also available as free Android apps, downloadable from their game pages. The apps play the game from files inside them, so they start without loading anything from the site. They are installed directly rather than from the Play Store, so Android will ask you to allow the install from your browser.",
        ],
      },
      {
        heading: "How your progress is saved",
        paragraphs: [
          "There are no accounts, so nothing is stored on a server for single-player games. Best scores, coins, unlocks and settings are saved in your browser's local storage on that device, each game under its own name. That has two practical effects worth knowing.",
          "First, your progress belongs to one browser on one device. Playing Skate Rush in Chrome on your laptop and then in Safari on your phone means two separate save files. Second, anything that wipes site data wipes your progress: private or incognito windows, clearing cookies and site data for the site, or cleaning apps that clear browser storage. If you care about a long run in Night Heist or Kingdom Clash, play in a normal window and leave the site's data alone.",
          "If the browser blocks storage completely, the games still work and keep your progress for that session, but it will not be there next time.",
        ],
      },
      {
        heading: "Getting smooth play, and how the games are made",
        paragraphs: [
          "If a game stutters, the usual fixes are simple: make sure hardware acceleration is on in your browser, close other heavy tabs, plug in your laptop, and turn off battery saver. Many of the games also adjust their own rendering resolution to keep the frame rate steady, and Kingdom Clash has a Graphics setting with Smooth, Auto and HD options. I explain all of this in more detail in a separate guide on how browser games run.",
          "Every game is built with three.js and uses 3D models from the free CodeLove 3D Models library at models.codelove.in, and each game page lists the model packs it uses. If you are learning to make games yourself, you can download the same GLB models for free and see how far a small set of low-poly assets can go.",
        ],
      },
    ],
  },
  {
    slug: "how-browser-games-run-without-downloading",
    title: "How Browser Games Run Without Downloading (and How to Make Them Smoother)",
    excerpt:
      "WebGL, three.js and WebAssembly explained in plain words, the real reasons a 3D game stutters (resolution, draw calls, texture memory, heat), a checklist for smooth play in Chrome and on phones, and where your saves actually live.",
    category: "Games",
    readingTime: "",
    author: "Gowtham",
    published: "Dec 8, 2026",
    updated: "Dec 8, 2026",
    gradient: "from-amber-500 to-emerald-600",
    icon: "play",
    image: "/images/screens/games-2.jpg",
    intro:
      "When you press Play on a browser game, a 3D world appears in a few seconds with nothing installed. It feels like magic, but it is a chain of ordinary web technologies doing a lot of work very fast. Knowing how that chain works is useful even if you never write a line of code, because it explains why a game runs well on one laptop and badly on another, why a phone slows down after ten minutes, and why progress sometimes disappears. I build browser games at games.codelove.in and a Java phone emulator at javaplay.codelove.in, so I will use them as real examples throughout.",
    takeaways: [
      "No download means no installer. The browser still fetches the game's files and keeps many of them in its cache.",
      "WebGL lets a page use your graphics chip. three.js builds 3D scenes on top of it, and WebAssembly runs heavy code close to native speed.",
      "Stutter usually comes from too many pixels, too many draw calls, too much texture memory or a device that is getting hot.",
      "Turn on hardware acceleration, close heavy tabs, plug in and switch off battery saver before blaming the game.",
      "Saves live in localStorage or IndexedDB on that browser and device, and clearing site data removes them.",
    ],
    content: [
      {
        heading: "What happens when you press Play",
        paragraphs: [
          "A browser game is a web page. When you open it, the browser downloads its HTML, its JavaScript code and then its assets: 3D models, textures, sounds and music. The code creates a canvas element, asks the browser for a WebGL drawing context on it, and from then on draws a new picture into that canvas many times a second, usually timed to your screen's refresh with a function called requestAnimationFrame.",
          "So \"no download\" really means no installer. Files are still transferred, but the browser handles it quietly and stores many of them in its HTTP cache. The second time you open the same game it usually starts much faster, because the code and models are already on your disk. That is also why a game might load slowly on a weak connection the first time and almost instantly afterwards.",
          "Good games load in a sensible order. In our games, the models are fetched a few at a time, the ones the first screen needs come first, and the progress bar moves with every byte received rather than only when a whole file finishes. Once loaded, models are kept in memory, so going back to the menu and starting again does not download them twice.",
        ],
      },
      {
        heading: "WebGL and three.js: the drawing layer",
        paragraphs: [
          "WebGL is a browser API based on OpenGL ES, the graphics standard used on phones. WebGL 1 appeared around 2011 and WebGL 2, based on OpenGL ES 3.0, is now supported in every major browser. It lets JavaScript send triangles, textures and small programs called shaders to the graphics chip (GPU), which does the heavy work of turning a 3D scene into pixels.",
          "Raw WebGL is very low level, so most web games use a library on top of it. three.js is the most popular. It gives you a scene, cameras, lights, materials, animated characters, shadows and loaders for standard 3D files such as glTF and its binary form, GLB. All the games on games.codelove.in use three.js and load their models as GLB files from the CodeLove 3D Models library.",
          "There is also a newer API called WebGPU, which shipped in Chrome in 2023 and is spreading to other browsers. It is closer to modern native graphics APIs and can be faster for complex scenes. For now, WebGL is still the safest choice for a game that must run on as many devices as possible, which is why it is what our games use.",
        ],
      },
      {
        heading: "WebAssembly and JavaScript: the thinking layer",
        paragraphs: [
          "Drawing is only half of a game. The other half is logic: physics, AI, collisions and game rules, plus decoding compressed files. That runs on the CPU, either as JavaScript or as WebAssembly. WebAssembly (Wasm) is a compact binary format that browsers can run at close to native speed. Big engines such as Unity and Godot export their web builds as WebAssembly, and so do many physics and compression libraries originally written in C or C++.",
          "Our games show both approaches. Their model files are compressed to keep downloads small, and the decoders that unpack them are WebAssembly: the Draco mesh decoder and the Basis texture transcoder are .wasm files the game fetches only when a model needs them, and the meshopt decoder is bundled in. The game logic itself, including the cannon-es physics engine behind Siege Smash's toppling castle blocks, is plain JavaScript, which modern browsers compile to fast machine code while it runs.",
          "JavaPlay is an even clearer example of how much JavaScript can do. It runs old Java phone games by interpreting their Java bytecode one instruction at a time in a virtual machine written in JavaScript, with green threads, a MIDI synthesiser built on the Web Audio API and a complete re-creation of the phone's screen and storage classes. No plug-in and no Java install are involved.",
        ],
      },
      {
        heading: "What makes a 3D game slow",
        paragraphs: [
          "Resolution is the first factor and the easiest to miss. Phones have high-density screens with a device pixel ratio of 2 or 3. At a ratio of 3, the GPU has to colour nine pixels for every one it would draw at a ratio of 1. A game that draws at the full ratio looks sharp but can bring a mid-range phone to its knees, which is why many games render at a lower resolution than the screen and scale up.",
          "Draw calls are the second. Every separate object with its own material usually costs one instruction from the CPU to the GPU, and a few thousand of those per frame can choke a phone even if each object is simple. Games reduce this by merging static scenery and by instancing, which draws many copies of the same model (trees, coins, crowd members, tiles) in a single call. Most of our games use instanced meshes for exactly this reason.",
          "Texture memory is the third. An uncompressed 2048×2048 texture with transparency takes 16 MB of GPU memory, about 21 MB with its smaller mipmap copies, and a 4096×4096 texture takes four times that. Phones share that memory with the whole system, so large textures can cause stutter or even a lost WebGL context, where the game's picture suddenly goes black. Compressed texture formats such as Basis and KTX2 keep textures compressed on the GPU as well.",
          "Other costs add up too. Real-time shadows mean drawing the scene again from the light's point of view. Shaders have to be compiled the first time a material appears, which causes a short hitch. And JavaScript's garbage collector can pause the game briefly if code creates lots of temporary objects every frame.",
        ],
      },
      {
        heading: "Heat, battery saver and why phones slow down",
        paragraphs: [
          "Phones and thin laptops have no fans or very small ones. When the chip gets hot during a long 3D session, the system lowers its clock speed to protect it. This is called thermal throttling, and it is why a game can run perfectly for the first few minutes and then start to stutter. Charging while playing, a thick case, direct sunlight or a warm room all make it happen sooner.",
          "Battery saver modes do something similar on purpose. They limit CPU and GPU performance and can reduce how often the browser draws frames. On iPhones, Low Power Mode can cap browser animations at 30 frames per second. On laptops, Windows and macOS may also move the browser to the slower built-in graphics when you are on battery.",
          "Games can adapt to this. Several of our games, including Turbo Karts, Night Heist, Sky Hop, Putt Paradise and Cannon Cove, adjust their rendering resolution while you play. They start at a safe level, climb towards your screen's full sharpness (up to 2×) only after a few seconds of consistently smooth frames, and step down by about 15 percent as soon as frames average slower than 50 per second. A single long frame, such as a download or the tab coming back, is ignored, and a level that proved too slow is not tried again, so the picture does not keep flipping between sharp and soft.",
        ],
      },
      {
        heading: "A checklist for smoother play",
        paragraphs: [
          "1. Turn on hardware acceleration. In Chrome, open Settings, then System, and make sure Use graphics acceleration when available is on, then relaunch. Edge has the same option under System and performance. To confirm it works, type chrome://gpu in the address bar and check that WebGL shows as hardware accelerated. If it says software only, update your graphics driver or browser.",
          "2. Close other heavy tabs. Video calls, streaming video, other games and big web apps all compete for the same GPU and memory. On a laptop with two graphics chips, you can also set your browser to High performance in Windows Settings, under System, Display, Graphics.",
          "3. Plug in and switch off battery saver while you play. On a phone, let it cool down if it feels warm, take it out of a thick case, and avoid playing while it charges fast. Lower screen brightness also reduces heat.",
          "4. Use the game's own options. Full screen (F in our games) removes the browser's extra drawing work around the canvas. Kingdom Clash has a Graphics setting where Smooth favours frame rate and HD favours sharpness. In JavaPlay, closing other apps and keeping the screen size the game was made for helps more than anything else.",
          "5. Leave the tab when you pause. Browsers slow down background tabs to save power, and many games pause themselves. Turbo Karts, for example, pauses the race the moment you switch tabs or windows, so you will not lose a race by checking a message.",
        ],
      },
      {
        heading: "Where your saves live: localStorage and IndexedDB",
        paragraphs: [
          "Browser games without accounts save progress in the browser itself. The simplest place is localStorage: a small store of text values for each website, usually limited to around 5 MB. It is perfect for best scores, coins, unlocks and settings. Our 3D games each keep their records there under their own key, such as turbo-karts:v1 or night-heist:v1, stored as a short piece of JSON.",
          "For bigger or binary data there is IndexedDB, a real database in the browser that can hold files and much larger amounts of data. JavaPlay uses both: the .jar files of the games you add are kept in IndexedDB, while each game's own save data, which old phones kept in a tiny database called RecordStore, goes into localStorage under a prefix unique to that game.",
          "Both stores belong to one website, in one browser, on one device. Clearing cookies and site data deletes them. Private and incognito windows throw them away when you close the window. Safari can also delete site data for websites you have not visited for a while. If a game matters to you, play it in a normal window, do not clear that site's data, and remember that a different browser or phone starts fresh.",
          "When storage is blocked or full, a well-made game should keep running instead of crashing. Ours keep your progress in memory for the session if they cannot save it, and JavaPlay shows a message if a game's save could not be written. That way you at least know before you close the tab.",
        ],
      },
    ],
  },
];
