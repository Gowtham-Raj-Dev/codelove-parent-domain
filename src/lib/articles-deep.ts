import type { Article } from "./data";

/*
 * Long-form rewrites of the original Learn guides (same slugs, so links keep working).
 * Every fact about a CodeLove product here was checked against that product's own repo:
 * models.codelove.in → three-d-models/README.md (sources, licences, downloads, viewer, builder).
 */

export const deepGuides: Article[] = [
  {
    slug: "what-is-a-glb-file",
    title: "What Is a GLB File? A Practical Guide to 3D Models for the Web",
    excerpt:
      "GLB is the one-file 3D format behind most web and game models. What is inside one, how it differs from glTF, FBX and OBJ, how to open, convert and shrink it — with real numbers.",
    category: "3D Models",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 10, 2026",
    updated: "Dec 6, 2026",
    gradient: "from-indigo-500 to-violet-600",
    icon: "box",
    featured: true,
    image: "/images/screens/models-1.jpg",
    intro:
      "If you have downloaded a 3D model in the last few years, there is a good chance the file ended in .glb. I run a free library of several thousand GLB models at models.codelove.in, and the same handful of questions come up again and again: what is actually inside the file, why it is so much easier to use than FBX or OBJ, what opens it, and how to make it smaller. This guide answers all of them, with the details that matter when you put a model on a web page or into a game.",
    takeaways: [
      "GLB is glTF 2.0 packed into one binary file: scene description, geometry, textures and animations together.",
      "It is an open, royalty-free standard from the Khronos Group, built for real-time display rather than editing.",
      "Blender, three.js, Babylon.js, Godot, Unity (via glTFast) and Unreal can all read it.",
      "File size is not GPU cost: a single 2048×2048 texture takes about 16 MB of video memory however small the file is.",
      "Mesh compression (Draco, meshopt) and KTX2 textures can cut a GLB to a fraction of its size.",
    ],
    content: [
      {
        heading: "glTF and GLB in plain language",
        paragraphs: [
          "glTF (GL Transmission Format) is an open standard for 3D scenes, published by the Khronos Group, the same consortium behind OpenGL, Vulkan and WebGL. Version 2.0 came out in 2017 and is the one everybody uses today. People often call it \"the JPEG of 3D\" because, like JPEG for photos, it is a delivery format: it is designed to be loaded and shown quickly, not to keep every piece of editing history.",
          "A plain glTF model usually comes as several files: a .gltf file (readable JSON that describes the scene), a .bin file holding the raw geometry and animation data, and separate image files for the textures. That works, but it is fragile. Rename a folder or forget one texture when you send the model to someone and it breaks.",
          "GLB is the same glTF data packed into one binary container. Nothing is lost and nothing extra is added. You get one file that you can drag into a viewer, attach to an email or upload to a website, with nothing to forget and no paths that can break. That convenience is the main reason GLB became the default download format in most model libraries, including ours.",
        ],
      },
      {
        heading: "What is inside a GLB file",
        paragraphs: [
          "Every GLB starts with a 12-byte header: the four ASCII characters \"glTF\" (which is how a program recognises the file), the version number 2, and the total file length. After the header come chunks. The first chunk is the JSON scene description. The second, optional chunk is a single binary buffer holding everything else.",
          "The JSON part lists the scene's nodes (objects and their position, rotation and scale), meshes (which triangles make up each object), materials, textures, cameras, skins (skeletons for characters) and animations. It points into the binary chunk for the heavy data: vertex positions, normals, texture coordinates, triangle indices, embedded PNG or JPEG images and animation keyframes.",
          "Materials use a physically based model called metallic-roughness. Each material has a base colour, a metallic value, a roughness value and optional normal, occlusion and emissive maps. That standard is why a GLB looks almost the same in Blender, in a browser and in a game engine. Each program understands the material the same way, so you do not have to rebuild it.",
          "glTF can also be extended. Common extensions you will meet are KHR_draco_mesh_compression and EXT_meshopt_compression (compressed geometry), KHR_texture_basisu (KTX2 GPU-compressed textures), KHR_materials_transmission (glass) and KHR_lights_punctual (lights). A viewer that does not support an extension will either ignore it or refuse the file, so check what your target program supports before you rely on one.",
        ],
      },
      {
        heading: "GLB vs FBX vs OBJ vs USDZ",
        paragraphs: [
          "OBJ is the oldest of the common formats. It stores geometry and points to a separate .mtl material file, but it has no skeletons, no animation and only basic materials. It is fine for a static prop and not much else.",
          "FBX is Autodesk's format and the long-time standard for moving animated characters between Maya, 3ds Max, Blender, Unity and Unreal. It is powerful but closed: the specification is not public, different programs read it slightly differently, and it is not built for loading in a browser.",
          "USDZ is the format Apple uses for AR Quick Look on iPhone and iPad. If you need a model to open in AR on iOS, you will want a USDZ copy as well. Tools such as Apple's Reality Converter or Blender's USD exporter can make one from a GLB.",
          "GLB covers what most people need: geometry, PBR materials, textures, skeletons and animation in one open, compact file that every web 3D library can load. A good rule is to edit in your 3D program's own format, publish as GLB, and export a USDZ only when you need iOS AR.",
        ],
      },
      {
        heading: "How to open a GLB file",
        image: "/images/screens/models-2.jpg",
        paragraphs: [
          "In a browser: the quickest way is a web viewer. The GLB viewer at models.codelove.in/viewer/ opens a .glb from your computer, plays its embedded animations, shows its stats and lets you recolour it. The file is read by your browser and never uploaded, so it is safe for unreleased work. Google's <model-viewer> web component and the three.js editor do the same job.",
          "In Blender (free): File → Import → glTF 2.0 (.glb/.gltf). Blender brings in the meshes, materials, armature and every animation as separate actions. This is the place to edit, retopologise or combine models.",
          "In game engines: Godot imports GLB natively, so you just drop it into the project folder. Unity needs a package, and glTFast (maintained by Unity) is the usual choice. Unreal Engine 5 imports glTF and GLB through its Interchange framework. Babylon.js and three.js (GLTFLoader) load it directly on the web.",
          "On a phone: Android's Scene Viewer can open GLB from a web page in AR. On iPhone, AR needs a USDZ, but a web viewer will still show the GLB in 3D on the page.",
        ],
      },
      {
        heading: "Converting to and from GLB",
        paragraphs: [
          "The most reliable free converter is Blender. Import the FBX, OBJ, DAE or STL file, check that the materials and scale look right, then use File → Export → glTF 2.0 and choose the glTF Binary (.glb) format. In the export panel, tick Apply Modifiers, include animations if the model has them, and leave out cameras and lights unless you need them.",
          "Watch for three common problems. First, scale: glTF uses metres, so a model built in centimetres can arrive 100 times too big. Second, materials: complex shader networks from other programs do not survive. Only the standard PBR inputs carry over, so bake anything procedural into textures first. Third, textures: make sure every image is actually packed in. A GLB that shows up pink or white somewhere else has lost its textures.",
          "Going the other way, from GLB to FBX for an older pipeline, is the same process in reverse: import the GLB into Blender and export FBX.",
        ],
      },
      {
        heading: "File size, triangles and GPU memory",
        paragraphs: [
          "Two numbers tell you most of what you need to know before using a model: the triangle count and the texture sizes. Every model page on models.codelove.in shows the triangle count and file size next to the live preview for exactly this reason.",
          "Triangle count decides how much work the GPU does to draw the model. A low-poly prop from a game kit might have a few hundred triangles. A detailed character can have tens of thousands. On a phone browser, a whole scene in the low hundreds of thousands of triangles is a sensible ceiling. On a desktop you have more room.",
          "Textures are the hidden cost. A JPEG inside a GLB may only be 300 KB on disk, but the GPU stores it uncompressed. A 2048×2048 RGBA texture is 2048 × 2048 × 4 bytes, about 16.8 MB, and about 22 MB with mipmaps. Four such textures on one model use close to 90 MB of video memory, which is enough to crash a tab on an older phone. Resizing textures to 1024×1024 cuts that by four.",
          "This is why a small file is not always a light model, and a large file is not always a heavy one. Always check both numbers.",
        ],
      },
      {
        heading: "How to make a GLB smaller",
        paragraphs: [
          "The free command-line tool glTF-Transform does most of the work in one step: gltf-transform optimize input.glb output.glb. By default it removes unused data, merges what can be merged, compresses geometry with meshopt and re-encodes textures. On a typical model this often makes the file several times smaller.",
          "If you do it by hand, work in this order. Resize oversized textures (1024 px is plenty for most props). Convert textures to WebP or, better for GPU memory, KTX2/Basis. Compress the mesh with Draco or meshopt. Remove hidden faces and unused materials in Blender. Remember that Draco and meshopt need a decoder on the loading side: three.js uses DRACOLoader and MeshoptDecoder alongside GLTFLoader.",
          "For a web page, also think about when the model loads. Load a small preview first, show a progress bar using the file's known size, and fetch the full model only when the user scrolls to it or clicks. The model pages on our library do this so a gallery of 30 cards never has to download 30 full models.",
        ],
      },
      {
        heading: "Licences travel with the file",
        paragraphs: [
          "A GLB has a small asset block in its JSON where the author can store a copyright line and extra data. We use it: every model downloaded from models.codelove.in carries its licence and credit inside the file (asset.copyright plus the full licence text in asset.extras). Even if the file is passed along on its own, the notice goes with it.",
          "When you download someone else's GLB, open that block in a text viewer or a glTF inspector before you use the model commercially. If it is empty, check the licence on the page you downloaded it from and keep a copy.",
        ],
      },
      {
        heading: "Try it with a real model",
        image: "/images/screens/models-3.jpg",
        paragraphs: [
          "The fastest way to understand the format is to take one file through the whole path. Pick a model on models.codelove.in, rotate it in the viewer and note its triangle count and size. Download the single .glb, open it in Blender with File → Import → glTF 2.0, look at the materials and the armature, then export it again as GLB and compare the sizes.",
          "Once you have seen one file travel from a web page into your own project and back out, the format stops being mysterious. From then on, GLB is simply the file you hand to any tool and expect to just work.",
        ],
      },
    ],
  },
  {
    slug: "how-to-use-free-3d-models",
    title: "How to Use Free 3D Models in a Game or Web Project (Licences, Credits, Performance)",
    excerpt:
      "Free 3D models can save weeks of work, but free does not mean no rules. How to read each licence, credit authors properly, pick models that match, and get them running fast in three.js, Godot, Unity or Unreal.",
    category: "3D Models",
    readingTime: "",
    author: "Gowtham",
    published: "Oct 10, 2026",
    updated: "Dec 6, 2026",
    gradient: "from-violet-500 to-fuchsia-600",
    icon: "layers",
    image: "/images/screens/models-1.jpg",
    intro:
      "I built the 3D Models library at models.codelove.in by collecting openly licensed models from five sources, then used those same models to make the browser games at games.codelove.in. Along the way I made every mistake you can make with free assets: mixed art styles, characters ten times too big, textures that ate a phone's memory, and credits I had to go back and fix. This guide is the checklist I wish I had at the start.",
    takeaways: [
      "Read the licence before you build anything on a model. CC0 and public domain need nothing, MIT needs the notice kept, CC BY needs a credit.",
      "Avoid NC (non-commercial) and ND (no derivatives) licences if your project might ever earn money or change the model.",
      "Pick models from one kit or one artist so the scene looks like it belongs together.",
      "Check scale, pivot and triangle count before importing. Fixing them later costs far more.",
      "Keep a credits file from day one. It takes two minutes per model and saves hours at release.",
    ],
    content: [
      {
        heading: "Step 1: Read the licence first",
        paragraphs: [
          "Open licences are what make free models usable, and they are not all the same. Here are the ones you will meet most often, from least to most restrictive.",
          "CC0 and public domain: you can use, change and sell the model with no credit required. Kenney, KayKit and Polygonal Mind publish their kits under CC0, and NASA's 3D Resources are public domain. Crediting them anyway is good manners, but it is not required.",
          "MIT: free to use, modify and sell, as long as the MIT licence notice stays with the model. Microsoft's Rocketbox characters (115 rigged humans, 25 animals and 20 animation clips in our library) are MIT. In practice that means including the licence text in your credits or about screen.",
          "CC BY: free for any use, including commercial, but you must credit the author in a reasonable place, usually a credits screen, an about page or the description. CC BY-SA adds that your changed version must use the same licence.",
          "CC BY-NC and CC BY-ND are the ones to watch out for. NC means no commercial use, and running ads on a page or game counts as commercial in most readings. ND means you may not share a modified version, so even recolouring the model breaks the licence. If there is any chance your project will earn money or change the model, skip these.",
          "On models.codelove.in every model page states its licence, the /license/ page explains each one, and the downloaded GLB carries its licence inside the file itself.",
        ],
      },
      {
        heading: "Step 2: Credit authors properly",
        paragraphs: [
          "A good credit names four things: what the asset is, who made it, where it came from and which licence it uses. For example: \"Business Man 01 by Microsoft Rocketbox, MIT License\" or \"Car Kit by Kenney (kenney.nl), CC0\". Put a link next to it where you can.",
          "Keep a plain text file, CREDITS.txt, in your project from the very first model you import, with one line per asset. When you release, that file becomes your credits screen. The Complete pack downloads on our library include an ATTRIBUTION.txt with the right wording already filled in, so you can paste it straight in.",
          "If a game has music or sound effects from other people, they belong in the same file. The licence rules for audio are the same idea.",
        ],
      },
      {
        heading: "Step 3: Choose models that belong together",
        image: "/images/screens/models-2.jpg",
        paragraphs: [
          "The fastest way to make a free-asset project look cheap is to mix styles: a realistic character in a low-poly city next to a cartoon car. Each model may be good on its own, but together they look like a collage.",
          "Pick one kit or one artist for each scene where you can. Every Kenney kit shares the same palette and proportions, KayKit's city, dungeon and restaurant sets match each other, and Rocketbox characters all share one skeleton and scale. Browse a whole collection before you commit, and note which ones match.",
          "If you have to mix, unify the look afterwards. Use one lighting setup, apply one colour grade or post-processing pass, and replace very detailed textures with flat colours so everything sits in the same visual family.",
        ],
      },
      {
        heading: "Step 4: Check scale, pivot and orientation",
        paragraphs: [
          "glTF uses metres, and +Y is up. A character should be roughly 1.6 to 1.9 units tall. If it imports at 170 units, it was authored in centimetres. Fix it once in Blender, apply the scale, and export again, rather than scaling it in every scene.",
          "The pivot (origin) matters for gameplay. Characters and furniture should have their origin at the feet or base, so they stand on the floor when placed at height 0. Doors need the origin on the hinge. Check this when you import, because a wrong pivot makes every placement awkward.",
          "Also check which way the model faces. glTF models usually face +Z. If yours faces sideways, rotate it in Blender and apply the rotation, so your code never has to remember a magic 90-degree offset.",
        ],
      },
      {
        heading: "Step 5: Budget for performance",
        paragraphs: [
          "Every model page on our library shows the triangle count and file size. Use them. A low-poly prop has a few hundred triangles, a game-ready character tens of thousands. For a scene that must run on phones in a browser, aim to keep the whole visible scene in the low hundreds of thousands of triangles.",
          "Textures cost more than people expect. The GPU stores a 2048×2048 texture as about 16 MB whatever its file size, so a few large textures can use up a phone's memory. Shrink textures to 1024 px or 512 px for small props, and reuse one material across many objects where you can.",
          "When the same model appears many times, like trees, crates or street lamps, use instancing (InstancedMesh in three.js, MultiMesh in Godot, GPU instancing in Unity). Then hundreds of copies cost about the same as one draw call.",
          "Finally, compress before you ship. Running gltf-transform optimize on each GLB, which applies meshopt compression and texture re-encoding, often makes files several times smaller.",
        ],
      },
      {
        heading: "Step 6: Get it into your engine",
        paragraphs: [
          "three.js: load with GLTFLoader, and add DRACOLoader or MeshoptDecoder if the file is compressed. Show a progress bar while it downloads, and only load models when they are needed. Our games load models a few at a time with byte-accurate progress, which keeps the first screen fast.",
          "Godot: drop the .glb into the project and it imports as a scene, with materials, skeleton and animations ready to use in an AnimationPlayer.",
          "Unity: install the glTFast package, then drop the GLB in, or load it at runtime. Unreal Engine 5: import it through Interchange, and check the material conversion afterwards.",
          "Animated characters: Rocketbox characters share one skeleton, so any of the 20 animation clips (idle, walk, run and others) works on any of the 115 characters. The animations page lets you preview each clip on a male and a female character before you download.",
        ],
      },
      {
        heading: "Step 7: Build a scene without code",
        image: "/images/screens/models-3.jpg",
        paragraphs: [
          "If you just want a finished scene, for a video background, a thumbnail or a quick prototype, the Scene Builder at models.codelove.in/builder/ lets you place any model from the library, copy and scatter it, add lights and animations, and export the result as one GLB, a zip pack or a PNG. It can also build a first draft of a scene from a text prompt.",
          "It is a quick way to test whether a set of models really works together before you commit to them in a real project.",
        ],
      },
      {
        heading: "A pre-release checklist",
        paragraphs: [
          "Before you publish, go through your project once with this list. Every asset has a known licence, and none of them is NC or ND if the project earns money. CREDITS.txt lists every non-CC0 asset with author, source and licence, and it is visible in the product. Models are at the right scale, with sensible pivots and orientation. Textures are sized for the platform, and repeated models use instancing. Files are compressed, and the loader has the decoders they need.",
          "None of this takes long if you do it as you go. Leave it to the end of a project and it becomes a weekend of detective work.",
        ],
      },
    ],
  },
];
