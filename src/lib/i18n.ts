export const LOCALES = ["vi", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_PATH: Record<Locale, string> = {
  vi: "/",
  en: "/en/",
};

const vi = {
  htmlLang: "vi",
  meta: {
    title: "UVie - Bộ gõ tiếng Việt nhanh, nhẹ và chuẩn cho mọi hệ điều hành",
    description:
      "Bộ gõ tiếng Việt mã nguồn mở cho macOS, Windows và Linux, vận hành bởi engine Rust siêu tốc: Telex, VNI & Simple Telex, dấu thanh chuẩn mới, macro, tự nhớ ngôn ngữ theo từng app. Miễn phí, cài chưa tới một phút.",
    keywords:
      "bộ gõ tiếng Việt, macOS, Windows, Linux, Telex, VNI, Simple Telex, Vietnamese input method, UVie",
  },
  nav: {
    platforms: "Nền tảng",
    features: "Tính năng",
    performance: "Hiệu năng",
    download: "Tải xuống",
    github: "GitHub",
  },
  hero: {
    newsTag: "v3.0",
    newsLabel: "Chế độ Input Source thử nghiệm trên macOS",
    title: "Gõ tiếng Việt",
    titleHighlight: "nhanh như nghĩ",
    subtitle:
      "Bộ gõ tiếng Việt cho macOS, Windows và Linux với engine Rust siêu tốc - mỗi phím chỉ tốn chưa tới một micro giây. Nhẹ, chuẩn chính tả, và không bao giờ làm bạn phải chờ.",
    ctaGithub: "Xem trên GitHub",
    ctaNote:
      "Miễn phí & mã nguồn mở • macOS 13+ • Windows 10/11 • X11 & Wayland",
    demoHint: "Engine xử lý từng phím gõ ngay tại chỗ",
    chips: ["~110 ns / phím", "0 cấp phát heap", "Telex · VNI · Simple Telex"],
  },
  marquee: {
    pairs: [
      { raw: "chaof", out: "chào" },
      { raw: "vieetj", out: "việt" },
      { raw: "dduowcj", out: "được" },
      { raw: "nghieengs", out: "nghiếng" },
      { raw: "tieengs", out: "tiếng" },
      { raw: "hoas", out: "hoá" },
      { raw: "viets", out: "viết" },
      { raw: "uwowng", out: "ương" },
      { raw: "ddieemr", out: "điểm" },
      { raw: "thuwcs", out: "thức" },
    ],
  },
  stats: {
    items: [
      { value: "~110 ns", label: "cho mỗi phím gõ" },
      { value: "99.98%", label: "độ chính xác Telex" },
      { value: "~23 MB", label: "RAM khi chạy nền (macOS)" },
      { value: "3", label: "nền tảng, một engine" },
    ],
  },
  platforms: {
    eyebrow: "Nền tảng",
    title: "Một engine, ba nền tảng",
    subtitle:
      "Cùng hành vi gõ, cùng độ chính xác - chọn bản cho hệ điều hành của bạn.",
    ctaDownload: "Tải xuống",
    ctaSource: "Mã nguồn",
    cards: [
      {
        name: "macOS",
        tagline: "UVieMac",
        requirement: "macOS 13+ • Apple Silicon & Intel",
        bullets: [
          "Ứng dụng menu bar gọn nhẹ, không icon Dock",
          "Chạm Fn hay phím tắt tự đặt để đổi Anh/Việt",
          "Gõ được cả trong Spotlight nhờ chế độ AX",
          "Tự cập nhật qua Sparkle, đã ký & notarize",
        ],
      },
      {
        name: "Windows",
        tagline: "UVie for Windows",
        requirement: "Windows 10 1809+ / 11 • x64",
        bullets: [
          "Một exe duy nhất, không cần thêm runtime",
          "Cài đặt theo user - không cần quyền admin",
          "Ctrl+Shift+Z đổi Anh/Việt ở mọi ứng dụng",
          "Giao diện cài đặt Slint sáng/tối, nằm gọn ở khay",
        ],
      },
      {
        name: "Linux",
        tagline: "UVie for Linux",
        requirement: "X11 & mọi compositor Wayland • x86_64",
        bullets: [
          "Ba đường tích hợp: daemon, IBus hoặc Fcitx5",
          "Daemon đọc evdev nên phủ cả X11 lẫn Wayland",
          "Cài qua apt trên Debian/Ubuntu, tarball cho distro khác",
          "Cấu hình tự nạp lại khi đổi file settings",
        ],
      },
    ],
    winShowcase: {
      title: "UVie for Windows, gọn trong một exe",
      note: "Cài qua uvie-win-x64-setup.exe (không cần UAC/admin), hoặc giải nén zip và chạy uvie-win.exe - icon UVie hiện trên khay hệ thống. Hook bàn phím mức thấp hoạt động trong mọi ứng dụng; danh sách loại trừ và app Chromium chọn được từ tiến trình đang chạy. Lưu ý: app chạy bằng quyền admin sẽ không được xử lý.",
      zipCta: "Tải bản zip",
      screenshotAlt: "Cửa sổ cài đặt UVie for Windows",
    },
    linux: {
      title: "Ba đường cài trên Linux - chọn một",
      pathsLabel: "Chọn 1 trong 3 đường (đừng bật đồng thời)",
      paths: [
        {
          name: "uvie",
          desc: "daemon evdev + settings UI - độc lập, không cần IM framework",
        },
        {
          name: "ibus-uvie",
          desc: "IBus engine với preedit thật - mặc định trên GNOME",
        },
        { name: "fcitx5-uvie", desc: "Fcitx5 addon - KDE và hơn thế" },
      ],
      debianTitle: "Debian / Ubuntu / Mint - qua apt",
      debianSteps: [
        "curl -fsSL https://uvie-project.github.io/uvie-linux/uvie-repo-key.asc | sudo gpg --dearmor -o /usr/share/keyrings/uvie.gpg",
        "echo \"deb [signed-by=/usr/share/keyrings/uvie.gpg] https://uvie-project.github.io/uvie-linux stable main\" | sudo tee /etc/apt/sources.list.d/uvie.list",
        "sudo apt update && sudo apt install uvie   # hoặc ibus-uvie / fcitx5-uvie",
      ],
      otherTitle: "Distro khác (Fedora, Arch, ...) - tarball",
      otherSteps: [
        "tar -xzf uvie-for-linux-x86_64.tar.gz",
        "cd uvie-for-linux-x86_64 && ./install.sh",
      ],
      footnote:
        "Daemon cần nhóm input và quyền /dev/uinput (xem README). Macro chỉ có trên đường daemon; nhớ ngôn ngữ theo app chỉ hoạt động trên X11 - Wayland không lộ danh tính cửa sổ.",
      cta: "Xem hướng dẫn apt repo",
    },
  },
  features: {
    eyebrow: "Tính năng",
    title: "Đủ mọi thứ bạn cần ở một bộ gõ",
    subtitle:
      "Tính năng nằm ngay trong lõi engine - hành xử giống nhau trên cả ba hệ điều hành.",
    items: [
      {
        icon: "keyboard",
        title: "Telex, VNI & Simple Telex",
        description:
          "Đủ cả ba kiểu gõ phổ biến, đổi bất cứ lúc nào trong phần cài đặt.",
      },
      {
        icon: "sparkles",
        title: "Dấu thanh chuẩn mới",
        description:
          "Tuỳ chọn đặt dấu theo chính tả hiện đại: gõ hoas ra hoá, thay vì hoà.",
      },
      {
        icon: "wand",
        title: "Viết tắt vần cuối",
        description:
          "g thành ng, h thành nh: gõ đạg ra đặng, nhah ra nhạnh. Tuỳ chọn, mặc định tắt.",
      },
      {
        icon: "pen",
        title: "Sửa từ đã gõ",
        description:
          "Lùi con trỏ về một trong 8 từ gần nhất - kể cả vào giữa từ - rồi gõ phím dấu, từ được dựng lại ngay tại chỗ.",
        visual: "edit",
      },
      {
        icon: "undo",
        title: "Esc trả lại chữ gốc",
        description:
          "Dấu lỡ đặt sai ý? Nhấn Escape để khôi phục đúng chuỗi phím đã gõ.",
        visual: "esc",
      },
      {
        icon: "languages",
        title: "Hiểu cả tiếng Anh",
        description:
          "Từ điển ~18 nghìn từ giữ nguyên chữ tiếng Anh - permission hay system không bị đổi thành tiếng Việt; các từ không phải tiếng Việt như law, after cũng được trả lại nguyên trạng.",
      },
      {
        icon: "zap",
        title: "Macro văn bản",
        description:
          "Đặt gõ tắt riêng cho mình - gõ mk ra mình không, dùng được ở mọi ứng dụng.",
        visual: "macro",
      },
      {
        icon: "appwindow",
        title: "Nhớ ngôn ngữ theo app",
        description:
          "Tự bật tiếng Việt ở app quen thuộc, tự tắt ở app không cần - bạn không phải chuyển tay.",
      },
      {
        icon: "pause",
        title: "Tự nhường chỗ khi cần",
        description:
          "Đang dùng bàn phím Nhật, Hàn, Trung hay Nga? UVie tự tạm dừng, không can thiệp gì cả.",
      },
      {
        icon: "arrowtoright",
        title: "Dấu sau vần cuối",
        description:
          "Gõ tự nhiên hơn: phím dấu đặt sau phụ âm cuối vẫn được hiểu - viets ra viết.",
      },
      {
        icon: "command",
        title: "Chuyển đổi tức thì",
        description:
          "Nhấn nhanh Fn, đặt phím tắt riêng, hay thậm chí bấm riêng tổ hợp ⌘⇧ cũng đổi được Anh/Việt.",
        tag: "macOS",
      },
      {
        icon: "search",
        title: "Gõ được ở mọi nơi",
        description:
          "Chế độ AX gõ được cả trong Spotlight (kể cả macOS 26). Ứng dụng Chromium có chế độ tương thích riêng.",
        tag: "macOS",
      },
    ],
  },
  architecture: {
    eyebrow: "Kiến trúc",
    title: "Một engine cho mọi nơi",
    subtitle:
      "uvie-rs đóng gói engine uvie và lớp điều phối trung lập uvie-host - state machine, phiên gõ, macro, nhớ ngôn ngữ theo app - để cả ba ứng dụng hành xử giống hệt nhau.",
    engineName: "uvie-rs",
    engineDesc: "engine uvie + lớp uvie-host trung lập",
    nodes: [
      {
        name: "UVieMac",
        tech: "Swift · CGEventTap · link libuvie.a qua FFI",
      },
      {
        name: "uvie-win",
        tech: "Rust · Win32 low-level hook · SendInput",
      },
      {
        name: "uvie-linux",
        tech: "Rust daemon · vỏ IBus/Fcitx5 C/C++ qua FFI",
      },
    ],
    points: [
      {
        title: "Hành vi giống hệt nhau",
        description:
          "Windows và Linux dùng chung lớp điều phối uvie-host; macOS điều khiển cùng engine qua FFI - cùng chuỗi phím, cùng một kết quả.",
      },
      {
        title: "C API & thư viện dựng sẵn",
        description:
          "Static lib cho macOS universal, Linux x86_64 và Windows x86_64.",
      },
      {
        title: "Mã nguồn mở",
        description: "Toàn bộ phát hành dưới MIT OR Apache-2.0.",
      },
    ],
    cta: "Khám phá uvie-rs",
  },
  performance: {
    eyebrow: "uvie-rs engine",
    title: "Nhanh đến mức bạn quên mất nó đang chạy",
    subtitle:
      "Engine viết bằng Rust, không phụ thuộc thư viện ngoài, đường nóng không cấp phát heap. Mỗi phím gõ chỉ là vài phép đổi bit - không dựng lại từ đầu.",
    bullets: [
      {
        title: "Diff API",
        description:
          "Mỗi phím trả về (số lần xoá, phần cần gõ thêm) - màn hình chỉ cập nhật đúng phần thay đổi.",
      },
      {
        title: "Xoá lùi O(1)",
        description:
          "Nhờ ngăn xếp snapshot, backspace quay ngược trạng thái tức thì, không phải dựng lại từ đầu.",
      },
      {
        title: "Không đụng tới heap",
        description:
          "Mọi buffer nằm sẵn trên stack - không một lần cấp phát bộ nhớ nào trong lúc gõ.",
      },
      {
        title: "Kiểm chứng dương",
        description:
          "Chuỗi phím được đối chiếu với bảng âm tiết trước khi biến đổi - gõ tiếng Anh thì đi qua nguyên vẹn.",
      },
    ],
    benchTitle: "Thời gian mỗi phép gõ (Apple Silicon, criterion)",
    bench: [
      { scenario: "Tiếng Anh đi qua - ghost", time: "~347 ns", note: "6 phím", ns: 347 },
      { scenario: "Âm tiết sâu - được", time: "~922 ns", note: "9 phím", ns: 922 },
      { scenario: "Từ ghép - nghiếng", time: "~1.05 µs", note: "9 phím", ns: 1050 },
      { scenario: "Gõ rồi xoá liên tục", time: "~1.09 µs", note: "16 phím", ns: 1090 },
      { scenario: "Câu 107 ký tự trộn Việt-Anh", time: "~11.3 µs", note: "107 phím", ns: 11300 },
    ],
    benchFootnote:
      "Một phép đo là một nhịp gõ tự nhiên: một từ, một câu, hoặc một vòng gõ rồi xoá - trung bình ~110 ns mỗi phím.",
  },
  download: {
    eyebrow: "Tải xuống",
    title: "Sẵn sàng gõ mượt hơn?",
    subtitle:
      "Miễn phí, mã nguồn mở, cài chưa tới một phút. UVie nằm gọn trên menu bar hay khay hệ thống và không bao giờ phiền bạn.",
    allReleases: "Xem tất cả bản phát hành",
    stepsLabel: "Cài đặt chỉ ba bước (ví dụ trên macOS)",
    steps: [
      {
        title: "Tải & cài đặt",
        description:
          "Mở DMG và kéo UVieMac vào Applications. Trên Windows chạy setup, trên Linux cài qua apt - icon nằm gọn ở menu bar/khay.",
      },
      {
        title: "Cấp quyền",
        description:
          "Làm theo hướng dẫn - cấp quyền Accessibility (và Input Monitoring trên macOS 15+).",
      },
      {
        title: "Bắt đầu gõ",
        description:
          "Icon V / E hiện lên menu bar. Nhấn nhanh Fn để đổi Anh/Việt.",
      },
    ],
  },
  footer: {
    tagline:
      "Bộ gõ tiếng Việt mã nguồn mở cho macOS, Windows và Linux - vận hành bởi engine Rust uvie-rs.",
    projects: "Dự án",
    resources: "Tài nguyên",
    engine: "uvie-rs - Engine Rust",
    macApp: "uvie-mac - Ứng dụng macOS",
    winApp: "uvie-win - Ứng dụng Windows",
    linuxApp: "uvie-linux - Ứng dụng Linux",
    releases: "Bản phát hành",
    issues: "Báo lỗi",
    license: "MIT OR Apache-2.0",
    rights: "Nhóm UVie. Xây bằng Rust, Swift & Slint.",
  },
  langLabel: "Tiếng Việt",
  langSwitchTo: "English",
};

const en: typeof vi = {
  htmlLang: "en",
  meta: {
    title: "UVie - Fast, lightweight & accurate Vietnamese input for every OS",
    description:
      "Open-source Vietnamese input method for macOS, Windows and Linux powered by an ultra-fast Rust engine: Telex, VNI & Simple Telex, modern tone placement, macros, per-app language memory. Free, ready in a minute.",
    keywords:
      "Vietnamese input method, macOS, Windows, Linux, Telex, VNI, Simple Telex, Vietnamese keyboard, IME, UVie",
  },
  nav: {
    platforms: "Platforms",
    features: "Features",
    performance: "Performance",
    download: "Download",
    github: "GitHub",
  },
  hero: {
    newsTag: "v3.0",
    newsLabel: "Experimental Input Source mode on macOS",
    title: "Type Vietnamese",
    titleHighlight: "as fast as you think",
    subtitle:
      "A Vietnamese input method for macOS, Windows and Linux powered by an ultra-fast Rust engine - under a microsecond per keystroke. Lightweight, accurate, and respectful of how you type.",
    ctaGithub: "View on GitHub",
    ctaNote: "Free & open source • macOS 13+ • Windows 10/11 • X11 & Wayland",
    demoHint: "The engine processes every keystroke in real time",
    chips: ["~110 ns / key", "0 heap alloc", "Telex · VNI · Simple Telex"],
  },
  marquee: {
    pairs: [
      { raw: "chaof", out: "chào" },
      { raw: "vieetj", out: "việt" },
      { raw: "dduowcj", out: "được" },
      { raw: "nghieengs", out: "nghiếng" },
      { raw: "tieengs", out: "tiếng" },
      { raw: "hoas", out: "hoá" },
      { raw: "viets", out: "viết" },
      { raw: "uwowng", out: "ương" },
      { raw: "ddieemr", out: "điểm" },
      { raw: "thuwcs", out: "thức" },
    ],
  },
  stats: {
    items: [
      { value: "~110 ns", label: "per keystroke" },
      { value: "99.98%", label: "Telex accuracy" },
      { value: "~23 MB", label: "RAM in background (macOS)" },
      { value: "3", label: "platforms, one engine" },
    ],
  },
  platforms: {
    eyebrow: "Platforms",
    title: "One engine, three platforms",
    subtitle:
      "The same typing behavior and accuracy everywhere - pick the build for your OS.",
    ctaDownload: "Download",
    ctaSource: "Source",
    cards: [
      {
        name: "macOS",
        tagline: "UVieMac",
        requirement: "macOS 13+ • Apple Silicon & Intel",
        bullets: [
          "Lightweight menu bar app, no Dock icon",
          "Tap Fn or a custom shortcut to toggle Vi/En",
          "Types in Spotlight too, thanks to AX mode",
          "Sparkle auto-update, signed & notarized",
        ],
      },
      {
        name: "Windows",
        tagline: "UVie for Windows",
        requirement: "Windows 10 1809+ / 11 • x64",
        bullets: [
          "Single self-contained exe, no extra runtime",
          "Per-user installer - no admin or UAC prompt",
          "Ctrl+Shift+Z toggles Vi/En in every app",
          "Light/dark Slint settings UI, lives in the tray",
        ],
      },
      {
        name: "Linux",
        tagline: "UVie for Linux",
        requirement: "X11 & every Wayland compositor • x86_64",
        bullets: [
          "Three integration paths: daemon, IBus or Fcitx5",
          "The daemon reads evdev, covering X11 and Wayland",
          "apt repo for Debian/Ubuntu, tarball for other distros",
          "Config hot-reloads when the settings file changes",
        ],
      },
    ],
    winShowcase: {
      title: "UVie for Windows, packed in one exe",
      note: "Install via uvie-win-x64-setup.exe (no UAC/admin), or unzip and run uvie-win.exe - the UVie icon appears in the system tray. A low-level keyboard hook works in every app; the exclusion and Chromium lists can pick from running processes. Note: elevated (admin) apps are not composed.",
      zipCta: "Download the zip",
      screenshotAlt: "UVie for Windows settings window",
    },
    linux: {
      title: "Three ways to install on Linux - pick one",
      pathsLabel: "Pick 1 of 3 paths (do not run them together)",
      paths: [
        {
          name: "uvie",
          desc: "evdev daemon + settings UI - standalone, no IM framework needed",
        },
        {
          name: "ibus-uvie",
          desc: "IBus engine with real preedit - default on GNOME",
        },
        { name: "fcitx5-uvie", desc: "Fcitx5 addon - KDE and beyond" },
      ],
      debianTitle: "Debian / Ubuntu / Mint - via apt",
      debianSteps: [
        "curl -fsSL https://uvie-project.github.io/uvie-linux/uvie-repo-key.asc | sudo gpg --dearmor -o /usr/share/keyrings/uvie.gpg",
        "echo \"deb [signed-by=/usr/share/keyrings/uvie.gpg] https://uvie-project.github.io/uvie-linux stable main\" | sudo tee /etc/apt/sources.list.d/uvie.list",
        "sudo apt update && sudo apt install uvie   # or ibus-uvie / fcitx5-uvie",
      ],
      otherTitle: "Other distros (Fedora, Arch, ...) - tarball",
      otherSteps: [
        "tar -xzf uvie-for-linux-x86_64.tar.gz",
        "cd uvie-for-linux-x86_64 && ./install.sh",
      ],
      footnote:
        "The daemon needs the input group and /dev/uinput access (see README). Macros only exist on the daemon path; per-app memory only works on X11 - Wayland hides window identity.",
      cta: "See the apt repo guide",
    },
  },
  features: {
    eyebrow: "Features",
    title: "Everything you need from an input method",
    subtitle:
      "Built into the heart of the engine - identical behavior on all three operating systems.",
    items: [
      {
        icon: "keyboard",
        title: "Telex, VNI & Simple Telex",
        description:
          "All three popular input methods, switchable anytime in settings.",
      },
      {
        icon: "sparkles",
        title: "Modern orthography",
        description:
          "Optional tone placement per the new standard: hoas → hoá instead of hoà.",
      },
      {
        icon: "wand",
        title: "Relaxed coda",
        description:
          "g → ng, h → nh: type đạg instead of đặng, nhah instead of nhạnh. Optional, off by default.",
      },
      {
        icon: "pen",
        title: "Edit committed words",
        description:
          "Arrow back into any of the last 8 words - even mid-word - and type a tone key; the word re-renders in place.",
        visual: "edit",
      },
      {
        icon: "undo",
        title: "Esc restores raw input",
        description:
          "Tone landed where you didn't mean it? Escape restores the exact keys you typed.",
        visual: "esc",
      },
      {
        icon: "languages",
        title: "Understands English",
        description:
          "A ~18k-word dictionary keeps English literal - permission and system stay English; non-Vietnamese tokens like law or after restore verbatim at word boundary.",
      },
      {
        icon: "zap",
        title: "Text macros",
        description:
          "Your own abbreviations everywhere - mk → mình không, expanded in any app.",
        visual: "macro",
      },
      {
        icon: "appwindow",
        title: "Per-app language memory",
        description:
          "Automatically toggles Vietnamese on or off for each application, remembering your choice.",
      },
      {
        icon: "pause",
        title: "Non-Latin auto-pause",
        description:
          "Pauses itself when a non-Latin keyboard is active - Japanese, Korean, Chinese, Russian.",
      },
      {
        icon: "arrowtoright",
        title: "Post-coda tone keys",
        description:
          "Type more naturally: tone keys after the final consonant still work - viets becomes viết.",
      },
      {
        icon: "command",
        title: "Instant switching",
        description:
          "Tap Fn, a custom global shortcut, or even a modifier-only chord like bare ⌘⇧.",
        tag: "macOS",
      },
      {
        icon: "search",
        title: "Works everywhere",
        description:
          "AX mode types in Spotlight, including on macOS 26. Chromium apps get a dedicated compatibility mode.",
        tag: "macOS",
      },
    ],
  },
  architecture: {
    eyebrow: "Architecture",
    title: "One engine everywhere",
    subtitle:
      "uvie-rs bundles the uvie engine and the platform-neutral uvie-host layer - dispatcher state machine, engine session, macros, per-app memory - so all three apps behave identically.",
    engineName: "uvie-rs",
    engineDesc: "uvie engine + the platform-neutral uvie-host layer",
    nodes: [
      {
        name: "UVieMac",
        tech: "Swift · CGEventTap · links libuvie.a over FFI",
      },
      {
        name: "uvie-win",
        tech: "Rust · Win32 low-level hook · SendInput",
      },
      {
        name: "uvie-linux",
        tech: "Rust daemon · C/C++ IBus/Fcitx5 shells over FFI",
      },
    ],
    points: [
      {
        title: "Identical behavior",
        description:
          "Windows and Linux share the uvie-host dispatch layer; macOS drives the same engine over FFI - same keystrokes, same result.",
      },
      {
        title: "C API & prebuilt libs",
        description:
          "Static libraries for macOS universal, Linux x86_64 and Windows x86_64.",
      },
      {
        title: "Open source",
        description: "Everything is released under MIT OR Apache-2.0.",
      },
    ],
    cta: "Explore uvie-rs",
  },
  performance: {
    eyebrow: "uvie-rs engine",
    title: "So fast you'll never think about it",
    subtitle:
      "A Rust engine with zero dependencies and a fully stack-allocated hot path. Every keystroke is a bit-flip, not a rebuild.",
    bullets: [
      {
        title: "Diff-based API",
        description:
          "Each keystroke returns (backspaces, suffix) - the minimal edit to the screen.",
      },
      {
        title: "O(1) backspace",
        description:
          "A snapshot stack walks state back instantly - no O(n²) rebuild.",
      },
      {
        title: "Zero heap in hot path",
        description:
          "All buffers are stack-allocated. Zero allocations per keystroke.",
      },
      {
        title: "Positive validation",
        description:
          "Raw keystrokes are validated against syllable tables - English passes through untouched.",
      },
    ],
    benchTitle: "Time per operation (Apple Silicon, criterion)",
    bench: [
      { scenario: "English passthrough - ghost", time: "~347 ns", note: "6 keys", ns: 347 },
      { scenario: "Deep syllable - được", time: "~922 ns", note: "9 keys", ns: 922 },
      { scenario: "Compound word - nghiếng", time: "~1.05 µs", note: "9 keys", ns: 1050 },
      { scenario: "Type + backspace burst", time: "~1.09 µs", note: "16 keys", ns: 1090 },
      { scenario: "107-char mixed sentence", time: "~11.3 µs", note: "107 keys", ns: 11300 },
    ],
    benchFootnote:
      "One operation = one natural typing unit (a word, a sentence, or a type + delete cycle) - about ~110 ns per keystroke.",
  },
  download: {
    eyebrow: "Download",
    title: "Ready to type more smoothly?",
    subtitle:
      "Free, open source, and set up in under a minute. UVie lives quietly in the menu bar or system tray and never nags you.",
    allReleases: "See all releases",
    stepsLabel: "Three steps to install (macOS example)",
    steps: [
      {
        title: "Download & install",
        description:
          "Open the DMG and drag UVieMac to Applications. On Windows run the setup; on Linux install via apt - the icon lives in the menu bar/tray.",
      },
      {
        title: "Grant permission",
        description:
          "Follow the prompts - grant Accessibility (and Input Monitoring on macOS 15+).",
      },
      {
        title: "Start typing",
        description:
          "The V / E icon appears in the menu bar. Tap Fn to switch En/Vi.",
      },
    ],
  },
  footer: {
    tagline:
      "Open-source Vietnamese input method for macOS, Windows and Linux, powered by the uvie-rs Rust engine.",
    projects: "Project",
    resources: "Resources",
    engine: "uvie-rs - Rust engine",
    macApp: "uvie-mac - macOS app",
    winApp: "uvie-win - Windows app",
    linuxApp: "uvie-linux - Linux app",
    releases: "Releases",
    issues: "Issue tracker",
    license: "MIT OR Apache-2.0",
    rights: "The UVie team. Built with Rust, Swift & Slint.",
  },
  langLabel: "English",
  langSwitchTo: "Tiếng Việt",
};

export const dictionaries = { vi, en } as const;
export type Dictionary = typeof vi;

export function getDict(locale: Locale): Dictionary {
  return dictionaries[locale];
}
