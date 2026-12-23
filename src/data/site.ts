export const SITE = {
  name: "Arun",
  bengaliName: "অরুণ",
  displayName: "Arun (অরুণ)",
  tagline: "Bangla Typing, Reimagined.",
  description:
    "A lightweight, privacy-first Bengali typing application for Windows 10 and Windows 11. Built natively in Rust and GPUI with Avro-compatible phonetic typing, 5 fixed layouts, offline next-word prediction, and native voice typing.",
  url: "https://arunkeyboard.org",
  developer: "Mahatab Hossen Sudip",
  email: "sudipmhx@gmail.com",
  githubProfile: "https://github.com/SudipMHX",
  githubRepo: "https://github.com/SudipMHX/arun-keyboard",
  githubReleases: "https://github.com/SudipMHX/arun-keyboard/releases",
  githubIssues: "https://github.com/SudipMHX/arun-keyboard/issues",
  githubDiscussions: "https://github.com/SudipMHX/arun-keyboard/discussions",
  aiAgent: "Gemini Hydrogen",
  license: "MPL-2.0",
  version: "0.1.0",
  releaseDate: "2026-12-21",
} as const;

export const RELEASE_ARTIFACTS = {
  version: "0.1.0",
  edition: "GPUI Native Edition",
  date: "2026-12-21",
  platform: "Windows 10 / 11 (x64)",
  githubReleaseStatus:
    "Built and verified locally in dist-release/; public GitHub Releases upload is pending repository publication.",
  installer: {
    filename: "ARUN_0.1.0_x64-setup.exe",
    sizeBytes: 6355061,
    sizeLabel: "6.06 MiB",
    sha256: "cfacf0cae4e470dfcd2497ceabbe004c197db2ebf06422fed08aa3470d9d1ca7",
    notes: "Per-user NSIS setup (no Administrator elevation required).",
  },
  portable: {
    filename: "ARUN-0.1.0-windows-x64-portable.zip",
    sizeBytes: 8790200,
    sizeLabel: "8.38 MiB",
    sha256: "cba42043443e00cf52175d67c0acf5f20f79c988af578bd7407e5cff7e2729f7",
    notes:
      "Self-contained archive with arun.portable marker and ./data/ local storage.",
  },
} as const;

export const BENCHMARKS = [
  {
    metric: "Single-Keystroke IME Latency",
    value: "0.68 ms",
    detail: "p50 against 159,426-word Database.db3 (1.17 ms p99, < 5 ms budget)",
  },
  {
    metric: "Hook Filter Evaluation",
    value: "0.1 µs",
    detail: "Lock-free atomic HookFilterState p99 on WH_KEYBOARD_LL thread",
  },
  {
    metric: "Next-Word Predictor Footprint",
    value: "76.81 KiB",
    detail: "RadixTrie + N-gram tables (< 4% of 2 MiB memory budget)",
  },
  {
    metric: "Cold Startup to Tray",
    value: "923 ms",
    detail: "Single native Direct3D 11 GPUI process (zero WebView2 processes)",
  },
  {
    metric: "Idle Process Memory",
    value: "~90 MiB",
    detail: "Working set with 0.13% idle CPU (down from 166 MiB WebView2 baseline)",
  },
  {
    metric: "Verified Automated Tests",
    value: "341+",
    detail: "265 workspace unit tests + 76 integration & security regression tests",
  },
] as const;

export const NAV_GROUPS = {
  product: [
    {
      label: "Features",
      href: "/features",
      description:
        "Phonetic engine, 5 fixed layouts, offline prediction, voice typing & 13 themes.",
    },
    {
      label: "Screenshots",
      href: "/screenshots",
      description:
        "Interactive previews of Settings Studio, Candidate Popup, OSK & overlays.",
    },
    {
      label: "Download",
      href: "/download",
      description:
        "Windows 10/11 installer, Portable ZIP, checksums & build instructions.",
    },
  ],
  resources: [
    {
      label: "Documentation",
      href: "/documentation",
      description: "Installation, typing guides, voice setup & shortcuts.",
    },
    {
      label: "FAQ",
      href: "/faq",
      description: "Searchable answers on setup, Bijoy, privacy & troubleshooting.",
    },
    {
      label: "Changelog",
      href: "/changelog",
      description: "v0.1.0 release notes and engineering phase history.",
    },
    {
      label: "Roadmap",
      href: "/roadmap",
      description: "Implemented features in v0.1.0 vs upcoming milestones.",
    },
  ],
  community: [
    {
      label: "Community Hub",
      href: "/community",
      description: "GitHub discussions, bug reports, and Bengali open-source credits.",
    },
    {
      label: "Contribute",
      href: "/contribute",
      description: "Rust workspace guide, test suites, clippy & MPL-2.0 guidelines.",
    },
    {
      label: "Support",
      href: "/support",
      description: "Troubleshooting UIPI, caret fallback, offline STT & recovery.",
    },
    {
      label: "Contact",
      href: "/contact",
      description: "Reach Mahatab Hossen Sudip or open a diagnostic report.",
    },
  ],
} as const;

export const DOC_PAGES = [
  {
    slug: "/documentation",
    title: "Documentation Overview",
    shortTitle: "Overview",
    category: "Start",
    description:
      "Complete guides for installing, typing Bengali and English, configuring voice typing, and mastering Arun shortcuts on Windows.",
    keywords: ["docs", "guide", "manual", "arun", "overview", "windows"],
  },
  {
    slug: "/documentation/installation",
    title: "Installation & Setup",
    shortTitle: "Installation",
    category: "Setup",
    description:
      "Install Arun with the per-user NSIS setup or Portable ZIP, configure CLI flags, handle SmartScreen, and uninstall cleanly.",
    keywords: [
      "install",
      "nsis",
      "portable",
      "arun.portable",
      "smartscreen",
      "uninstall",
      "autostart",
      "cli",
    ],
  },
  {
    slug: "/documentation/getting-started",
    title: "Getting Started",
    shortTitle: "Getting Started",
    category: "Setup",
    description:
      "Type your first Bengali sentence in seconds, toggle with F12, browse candidates, and explore Settings Studio & System Tray.",
    keywords: [
      "first time",
      "quick start",
      "f12",
      "tray",
      "topbar",
      "candidate",
      "ami banglay gan gai",
    ],
  },
  {
    slug: "/documentation/typing",
    title: "Bengali Phonetic & Fixed Typing",
    shortTitle: "Typing Guide",
    category: "Core",
    description:
      "Master Avro-compatible phonetic transliteration, 3 candidate ranking modes, 5 fixed layouts, custom .avrolayout XML, Bijoy 2000 & Spell Checker.",
    keywords: [
      "phonetic",
      "avro",
      "probhat",
      "national",
      "jatiya",
      "munir optima",
      "bornona",
      "avro easy",
      "bijoy",
      "sutonnymj",
      "spell check",
      "autocorrect",
    ],
  },
  {
    slug: "/documentation/voice-typing",
    title: "Voice Typing Guide",
    shortTitle: "Voice Typing",
    category: "Voice",
    description:
      "Set up Local Whisper, Sherpa-ONNX, or BYOK Cloud Whisper with Push-to-Talk, VAD timeouts, and spoken Bangla punctuation commands.",
    keywords: [
      "voice",
      "whisper",
      "sherpa-onnx",
      "cloud whisper",
      "microphone",
      "vad",
      "spoken punctuation",
      "dari",
      "ctrl+shift+v",
    ],
  },
  {
    slug: "/documentation/keyboard-shortcuts",
    title: "Keyboard Shortcuts Reference",
    shortTitle: "Shortcuts",
    category: "Reference",
    description:
      "Complete reference for global hotkeys, Candidate Popup keys, Next-Word Prediction navigation, Avro Mouse OSK, and Floating Top Bar.",
    keywords: [
      "shortcuts",
      "hotkeys",
      "f12",
      "shift+f12",
      "ctrl+shift+v",
      "ctrl+shift+k",
      "osk",
      "avro mouse",
      "kar",
      "fala",
    ],
  },
] as const;

export const THEMES_SHOWCASE = [
  {
    id: "liquid-glass",
    name: "ARUN Sunrise Glass",
    category: "Glass & Modern",
    note: "Default signature glass theme with warm sunrise amber & sky accents.",
    bg: "#10121a",
    accent: "#f97316",
    accent2: "#38bdf8",
  },
  {
    id: "windows-fluent",
    name: "Windows Fluent / Mica",
    category: "OS Native",
    note: "Native Windows 11 Mica surface harmony and crisp WinUI controls.",
    bg: "#181a20",
    accent: "#60cdff",
    accent2: "#3b82f6",
  },
  {
    id: "glassmorphism",
    name: "Glassmorphism",
    category: "Glass & Modern",
    note: "Frosted translucent layers with crisp specular borders.",
    bg: "#0f172a",
    accent: "#38bdf8",
    accent2: "#a855f7",
  },
  {
    id: "material-expressive",
    name: "Material 3 Expressive",
    category: "Editorial & Expressive",
    note: "Tonal elevation containers and soft pill surfaces.",
    bg: "#1c1b1f",
    accent: "#d0bcff",
    accent2: "#f2b8b5",
  },
  {
    id: "minimalist-swiss",
    name: "Minimalist / Swiss",
    category: "Editorial & Expressive",
    note: "High-contrast typographic grid with sharp hairline dividers.",
    bg: "#141414",
    accent: "#ef4444",
    accent2: "#e4e4e7",
  },
  {
    id: "aurora-gradient",
    name: "Aurora / Gradient",
    category: "Glass & Modern",
    note: "Luminous northern twilight gradient accents.",
    bg: "#09111e",
    accent: "#2dd4bf",
    accent2: "#818cf8",
  },
  {
    id: "neumorphism",
    name: "Neumorphism",
    category: "Editorial & Expressive",
    note: "Soft sculpted surfaces with subtle directional highlights.",
    bg: "#1e222b",
    accent: "#fb923c",
    accent2: "#38bdf8",
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    category: "Retro & Avant-Garde",
    note: "Electric neon cyan and magenta terminal contrast.",
    bg: "#0b0614",
    accent: "#f43f5e",
    accent2: "#22d3ee",
  },
  {
    id: "macos-inspired",
    name: "macOS-inspired",
    category: "OS Native",
    note: "Calm translucent sidebar vibrancy with refined control spacing.",
    bg: "#161618",
    accent: "#0a84ff",
    accent2: "#64d2ff",
  },
  {
    id: "windows-11-light",
    name: "Windows 11 Light",
    category: "OS Native",
    note: "Clean daylight Fluent surface tuned for bright workspaces.",
    bg: "#f3f4f6",
    accent: "#0067c0",
    accent2: "#0ea5e9",
  },
  {
    id: "windows-11-dark",
    name: "Windows 11 Dark",
    category: "OS Native",
    note: "Balanced dark Fluent slate for late-night writing.",
    bg: "#202020",
    accent: "#4cc2ff",
    accent2: "#60a5fa",
  },
  {
    id: "brutalist",
    name: "Brutalist",
    category: "Retro & Avant-Garde",
    note: "Zero-radius raw borders and bold monochrome geometry.",
    bg: "#09090b",
    accent: "#facc15",
    accent2: "#ffffff",
  },
  {
    id: "retro-pixel",
    name: "Retro Pixel",
    category: "Retro & Avant-Garde",
    note: "Phosphor-inspired crisp retro interface styling.",
    bg: "#0a140d",
    accent: "#4ade80",
    accent2: "#a3e635",
  },
] as const;

export const FIXED_LAYOUTS = [
  {
    id: "probhat",
    name: "Probhat",
    author: "Shabab Mustafa",
    description:
      "Intuitive Unicode-first Bangla layout aligning common consonants closely with QWERTY phonetics.",
  },
  {
    id: "national",
    name: "National (Jatiya)",
    author: "Bangladesh Computer Council (BCC)",
    description:
      "Official standardized keyboard layout of Bangladesh for government and institutional typing.",
  },
  {
    id: "munir_optima",
    name: "Munir Optima (uni)",
    author: "Shabab Mustafa",
    description:
      "Modern Unicode adaptation inspired by the classic Munir typewriter layout.",
  },
  {
    id: "bornona",
    name: "Bornona",
    author: "The Safeworks (Unicode redesign by OmicronLab)",
    description:
      "Clean, easy-to-learn fixed Bangla layout tailored for rapid transition.",
  },
  {
    id: "avro_easy",
    name: "Avro Easy",
    author: "OmicronLab",
    description:
      "Simplified fixed layout designed for beginners stepping from phonetic into positional typing.",
  },
] as const;

export const SHORTCUT_GROUPS = [
  {
    category: "Global Hotkeys",
    items: [
      {
        keys: ["F12"],
        action: "Toggle বাংলা / English",
        note: "Switches active typing language system-wide after committing composition.",
      },
      {
        keys: ["Shift", "F12"],
        action: "Toggle Unicode / Bijoy ANSI",
        note: "Switches live output encoding between Unicode and Bijoy 2000 ANSI.",
      },
      {
        keys: ["Ctrl", "Shift", "V"],
        action: "Voice Typing (Push-to-Talk / Toggle)",
        note: "Hold in Push-to-Talk mode or tap in Toggle mode to capture speech.",
      },
      {
        keys: ["Ctrl", "Shift", "K"],
        action: "On-Screen Keyboard (Avro Mouse)",
        note: "Shows or hides the non-activating visual Bengali keyboard overlay.",
      },
    ],
  },
  {
    category: "Candidate Popup Navigation",
    items: [
      {
        keys: ["Up", "Down"],
        action: "Cycle Phonetic Candidates",
        note: "Moves through up to 8 ranked candidates and live-previews in target app.",
      },
      {
        keys: ["Tab", "Shift+Tab"],
        action: "Browse Candidates Forward / Backward",
        note: "Works when Tab Candidate Browsing is enabled in Phonetic settings.",
      },
      {
        keys: ["Space", "Enter"],
        action: "Commit Highlighted Word",
        note: "Commits the selected Bangla word and triggers Next-Word Prediction.",
      },
      {
        keys: ["Esc"],
        action: "Cancel Active Composition",
        note: "Dismisses the candidate popup and clears the active buffer.",
      },
      {
        keys: ["Backspace"],
        action: "Edit Romanized Buffer",
        note: "Removes the last Romanized character and updates candidates live.",
      },
    ],
  },
  {
    category: "Next-Word Prediction",
    items: [
      {
        keys: ["1", "2", "3", "4", "5"],
        action: "Accept Prediction #1 – #5",
        note: "Unmodified digit inserts the predicted word and chains next predictions.",
      },
      {
        keys: ["Left", "Right", "Up", "Down"],
        action: "Navigate Prediction Strip",
        note: "Moves highlight across up to 5 offline N-gram suggestions.",
      },
      {
        keys: ["Tab", "Enter"],
        action: "Insert Highlighted Prediction",
        note: "Inserts the highlighted prediction with trailing space.",
      },
      {
        keys: ["Esc"],
        action: "Dismiss Predictions",
        note: "Hides the prediction strip without modifying your text.",
      },
    ],
  },
] as const;

export const FAQ_ITEMS = [
  {
    category: "General & Installation",
    question: "What is Arun (অরুণ) and which Windows versions does it support?",
    answer:
      "Arun is a native Bengali keyboard and input suite for 64-bit Windows 10 and Windows 11. Built purely in Rust and GPUI (Direct3D 11 / DirectWrite) without any Electron or WebView2 runtime, it provides Avro-compatible phonetic typing, 5 fixed layouts, offline next-word prediction, Unicode ↔ Bijoy 2000 conversion, and native voice typing.",
  },
  {
    category: "General & Installation",
    question: "Do I need Administrator rights to install or run Arun?",
    answer:
      "No. The NSIS installer runs in per-user mode ($LOCALAPPDATA\\ARUN) and requires no Administrator elevation. There is also a Portable ZIP edition with an arun.portable marker that stores all data in ./data/ beside the executable. You only need to run Arun as Administrator if you intentionally want to type Bangla inside another elevated Administrator window (due to Windows UIPI).",
  },
  {
    category: "General & Installation",
    question: "Why does Windows SmartScreen sometimes warn on unsigned open-source builds?",
    answer:
      "Newly published open-source Windows executables without a commercial EV code-signing certificate can trigger Windows SmartScreen until reputation builds. Always verify the SHA-256 checksum against SHA256SUMS.txt or build directly from source via Cargo before clicking More info → Run anyway.",
  },
  {
    category: "Typing & Layouts",
    question: "How compatible is Arun's phonetic engine with Avro Keyboard?",
    answer:
      "Arun implements an Avro-compatible phonetic transliteration parser in Rust alongside the bundled 159,426-word Database.db3 dictionary, 749 suffixes, and AutoCorrect rules (autodict.dct). Typing 'ami banglay gan gai' produces 'আমি বাংলায় গান গাই' with live candidate ranking and memory.",
  },
  {
    category: "Typing & Layouts",
    question: "Which fixed keyboard layouts are built in, and can I import custom layouts?",
    answer:
      "Arun ships with 5 built-in fixed layouts: Probhat, National (Jatiya), Munir Optima (uni), Bornona, and Avro Easy. You can also import custom Avro v5 .avrolayout XML files—parsed through a hardened XML loader that rejects XXE/DTD entities and path traversal.",
  },
  {
    category: "Typing & Layouts",
    question: "How do I type in legacy Bijoy ANSI fonts like SutonnyMJ?",
    answer:
      "Press Shift+F12 anywhere to toggle live output encoding between Unicode and Bijoy ANSI. For existing documents, open Settings Studio → Tools to use the bidirectional Unicode ↔ Bijoy 2000 converter.",
  },
  {
    category: "Voice Typing",
    question: "How does Voice Typing work, and does it require the internet?",
    answer:
      "Arun defaults to Local Whisper (whisper-cli.exe + ggml-*.bin) and also supports Sherpa-ONNX—both run 100% offline once you place the model files in %LOCALAPPDATA%\\arun\\models\\. An optional Cloud Whisper (BYOK) provider lets you connect your own HTTPS OpenAI-compatible transcription endpoint, keeping API keys strictly in RAM.",
  },
  {
    category: "Voice Typing",
    question: "What spoken Bangla punctuation commands are supported?",
    answer:
      "When Spoken Punctuation is enabled, speaking 'দাঁড়ি' (or 'দাঁড়ি') inserts '।', 'কমা' inserts ',', 'প্রশ্নবোধক' inserts '?', and 'নতুন লাইন' inserts a line break without stray leading spaces.",
  },
  {
    category: "Privacy & Security",
    question: "Does Arun log my keystrokes or send typing data to the cloud?",
    answer:
      "No. Arun has zero telemetry and zero keystroke logging. Next-word prediction learns strictly locally inside SQLite (learning.db), can be paused or wiped at any time, and automatically suppresses learning and voice/OSK injection inside password fields (ES_PASSWORD / UIA IsPassword) and excluded sensitive apps like password managers.",
  },
  {
    category: "Troubleshooting",
    question: "Why does typing pass through as English inside Task Manager or an admin terminal?",
    answer:
      "Windows User Interface Privilege Isolation (UIPI) blocks standard-privilege apps from sending input to elevated Administrator processes. Arun detects this and displays an 'Elevated app' badge. Either run your terminal at standard privilege, or exit Arun and relaunch it as Administrator.",
  },
  {
    category: "Troubleshooting",
    question: "Why does the Candidate Popup sometimes appear near the bottom-left of an app window?",
    answer:
      "Arun resolves the caret via UI Automation, MSAA, and GetGUIThreadInfo. Some custom-rendered Electron or canvas editors don't report an active caret rectangle, so Arun places the popup at a DPI-aware fallback coordinate inside that window's work area and shows a 'Caret fallback' badge.",
  },
  {
    category: "Licensing & Open Source",
    question: "What license is Arun released under?",
    answer:
      "Arun's source code, bundled dictionaries, and bundled layouts are licensed under the Mozilla Public License 2.0 (MPL-2.0). Open Bangla fonts such as Kalpurush and Noto Sans Bengali use the SIL Open Font License (OFL), and optional third-party voice engines (whisper.cpp, Sherpa-ONNX) retain their MIT and Apache-2.0 licenses.",
  },
] as const;

export const CHANGELOG_ENTRIES = [
  {
    version: "v0.1.0",
    date: "2026-12-21",
    title: "GPUI Native Edition — Initial Release",
    badge: "Current Release",
    highlights: [
      "Migrated desktop UI from Tauri 2 + WebView2 to pure native Rust GPUI 0.3.0 (Direct3D 11 / DirectWrite), cutting idle RAM from ~166 MiB to ~90 MiB with zero child browser processes and 923 ms cold startup.",
      "Implemented complete Avro-compatible Bangla phonetic engine (0.68 ms p50 single-keystroke latency against 159,426-word Database.db3), AutoCorrect (autodict.dct), Personal Dictionary, and Smart Typographic Quotes.",
      "Bundled 5 fixed layouts (Probhat, National/Jatiya, Munir Optima, Bornona, Avro Easy) plus hardened .avrolayout XML import and 4-layer interactive keymap preview.",
      "Added 100% offline RadixTrie + SQLite N-gram Next-Word Prediction (76.81 KiB memory footprint) with Pause Learning, Clear History, and excluded_apps controls.",
      "Delivered Native Voice Typing (Local Whisper, Sherpa-ONNX, BYOK Cloud Whisper over HTTPS/loopback) with VAD and spoken Bangla punctuation commands.",
      "Built 13-Theme Appearance Studio (ARUN Sunrise Glass, Windows Fluent/Mica, Glassmorphism, Material 3 Expressive, Minimalist Swiss, Aurora, Neumorphism, Cyberpunk, macOS-inspired, Windows 11 Light/Dark, Brutalist, Retro Pixel) with per-window overrides and JSON preset export/import.",
      "Added Bidirectional Unicode ↔ Bijoy 2000 converter and offline Bangla Spell Checker in Settings Studio → Tools.",
      "Packaged standalone per-user NSIS installer (6.06 MiB) and Portable ZIP (8.38 MiB) with SHA-256 checksums and clean uninstallation.",
    ],
    phases: [
      { phase: "Phase 0–1", summary: "Avro reverse-engineering & Rust workspace foundation across core crates." },
      { phase: "Phase 2", summary: "Phonetic parser, bidirectional Bijoy 2000, 5 fixed layouts & 159k-word DB." },
      { phase: "Phase 3", summary: "Non-blocking Win32 WH_KEYBOARD_LL hook, SendInput injector & 3-tier caret resolver." },
      { phase: "Phase 4", summary: "Offline RadixTrie + SQLite trigram next-word prediction engine." },
      { phase: "Phase 5", summary: "Native cpal audio capture, adaptive VAD & pluggable STT voice pipeline." },
      { phase: "Phase 6–6.1", summary: "11-screen Settings Studio, 4 floating overlays, tray & 13-theme engine." },
      { phase: "Phase 7–8", summary: "Security audit remediation, performance tuning, NSIS & Portable ZIP release." },
      { phase: "GPUI Migration", summary: "Pure-Rust GPUI 0.3.0 UI & arun-runtime decoupling, retiring WebView2." },
    ],
  },
] as const;

export const ROADMAP_ITEMS = {
  implemented: [
    {
      title: "Avro-Compatible Phonetic Engine",
      description:
        "Real-time transliteration, 3 ranking modes, AutoCorrect, Personal Dictionary, Jo+Nukta, and Pipe-to-Dari.",
    },
    {
      title: "5 Fixed Layouts & Custom .avrolayout Import",
      description:
        "Probhat, National (Jatiya), Munir Optima, Bornona, Avro Easy, plus hardened XML import and 4-layer preview.",
    },
    {
      title: "Pure-Rust GPUI Native UI & 4 Non-Activating Overlays",
      description:
        "11-tab Settings Studio, Candidate Popup, Floating Top Bar, Voice Pill, and Avro Mouse On-Screen Keyboard.",
    },
    {
      title: "Offline Next-Word Prediction & Privacy Controls",
      description:
        "Local SQLite trigram/bigram/unigram learning, password-field suppression, and app exclusion list.",
    },
    {
      title: "Native Voice Typing Pipeline",
      description:
        "Local Whisper, Sherpa-ONNX, and RAM-only BYOK Cloud Whisper with VAD and spoken Bangla punctuation.",
    },
    {
      title: "13-Theme Engine & Desktop Tools",
      description:
        "Per-window visual overrides, JSON presets, Unicode ↔ Bijoy 2000 converter, and offline Spell Checker.",
    },
  ],
  planned: [
    {
      title: "Public GitHub Release & Binary Publishing",
      status: "Pending Publication",
      description:
        "Publish tagged v0.1.0 release assets (NSIS setup & Portable ZIP) directly on github.com/SudipMHX/arun-keyboard/releases.",
    },
    {
      title: "Signed Windows Release Binaries",
      status: "Planned",
      description:
        "Obtain code-signing for release executables to eliminate initial Windows SmartScreen warnings.",
    },
    {
      title: "In-App Voice Model Manager",
      status: "Planned",
      description:
        "Guided one-click download and SHA-256 verification for Whisper GGML and Sherpa-ONNX Bangla models.",
    },
    {
      title: "Automatic Update Checker Feed",
      status: "Planned",
      description:
        "Connect the existing 'Check for Updates Automatically' setting to a signed release manifest endpoint.",
    },
    {
      title: "Community Layout & Theme Exchange",
      status: "Exploring",
      description:
        "Curated gallery of community-contributed .avrolayout maps and JSON theme presets.",
    },
    {
      title: "Expanded Bangla Corpus & Dialect Vocabulary",
      status: "Exploring",
      description:
        "Optional open-licensed dictionary packs and domain-specific N-gram starter weights.",
    },
  ],
} as const;
