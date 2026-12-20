export const LOCALES = ["vi", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const LOCALE_PATH: Record<Locale, string> = {
  vi: "/",
  en: "/en/",
};

const vi = {
  htmlLang: "vi",
  meta: {
    title: "UVie - Bộ gõ tiếng Việt cho macOS, Windows và Linux",
    description:
      "Tải UVie miễn phí cho macOS, Windows và Linux. Gõ Telex, VNI hoặc Simple Telex, đặt phím tắt và chuyển giữa tiếng Việt với tiếng Anh.",
    keywords:
      "bộ gõ tiếng Việt, macOS, Windows, Linux, Telex, VNI, Simple Telex, Vietnamese input method, UVie",
  },
  nav: {
    skip: "Đến nội dung",
    theme: "Đổi giao diện sáng hoặc tối",
    platforms: "Cài đặt",
    features: "Cách gõ",
    performance: "Bên trong UVie",
    download: "Tải xuống",
    github: "GitHub",
  },
  hero: {
    edition: "Bộ gõ mã nguồn mở",
    title: "Gõ tiếng Việt",
    accent: "thật tự nhiên.",
    subtitle: "Dùng Telex, VNI hay Simple Telex trên Mac, Windows và Linux. Cứ gõ theo thói quen, UVie lo phần dấu.",
    action: "Tải UVie miễn phí",
    replay: "Gõ lại lời chào",
    hint: "Xem cách gõ",
    methods: "Kiểu gõ minh hoạ",
  },
  writing: {
    title: "Một chữ, sáu thanh.",
    intro: "Chọn kiểu gõ rồi thử từng dấu. Bạn có thể gõ phím dấu sau cả phụ âm cuối, như trong chữ “Việt”.",
    tones: ["Ngang", "Sắc", "Huyền", "Hỏi", "Ngã", "Nặng"],
    label: "Chọn thanh",
    notes: [
      ["Huỷ dấu", "Bấm lại phím dấu để bỏ dấu vừa đặt. Gõ asstra để viết astra."],
      ["Giữ nguyên chữ gốc", "Nhấn Esc khi đang gõ để lấy lại chuỗi phím ban đầu."],
      ["Viết xen tiếng Anh", "UVie nhận biết những từ như passkey và worry để giữ lại các chữ đôi."],
      ["Đổi ngôn ngữ", "Bạn có thể đặt phím tắt và chọn ứng dụng nào cần dùng tiếng Việt."],
    ],
  },
  platforms: {
    title: "Cài UVie trên máy bạn.",
    copy: "Sao chép lệnh",
    copied: "Đã sao chép",
    copyFailed: "Chọn và sao chép lệnh bên dưới",
    mac: "Mở tệp DMG, kéo UVieMac vào Applications rồi mở ứng dụng. Với bàn phím ABC, cấp quyền Trợ năng và quyền Giám sát đầu vào khi được hỏi. Chọn V để gõ tiếng Việt, E để gõ tiếng Anh.",
    imk: "Muốn dùng nguồn nhập macOS? Vào Cài đặt UVie › Hệ thống, bật “Dùng UVie làm nguồn nhập” và kiểm tra macOS đã chọn UVie. Không cần bật thêm Telex của Apple.",
    ctaDownload: "Tải xuống",
    ctaSource: "Mã nguồn",
    winShowcase: {
      note: "Chạy tệp cài đặt hoặc giải nén bản ZIP và mở uvie-win.exe. Nhấn Ctrl+Shift+Z để đổi ngôn ngữ. UVie không gõ được vào ứng dụng đang chạy với quyền quản trị. Bản Windows hiện chưa có chữ ký số.",
      zipCta: "Tải bản zip",
      screenshotAlt: "Cửa sổ cài đặt UVie for Windows",
    },
    linux: {
      pathsLabel: "Chọn một trong ba cách gõ. Không bật đồng thời nhiều bộ gõ.",
      paths: [
        {
          name: "uvie",
          desc: "Chạy độc lập với evdev, kèm ứng dụng cài đặt.",
        },
        {
          name: "ibus-uvie",
          desc: "Dùng với IBus, thường có sẵn trên GNOME.",
        },
        { name: "fcitx5-uvie", desc: "Dùng với Fcitx5 trên KDE và các môi trường khác." },
      ],
      debianTitle: "Debian / Ubuntu / Mint - qua apt",
      debianSteps: [
        "curl -fsSL https://uvie-project.github.io/uvie-linux/uvie-repo-key.asc | sudo gpg --dearmor -o /usr/share/keyrings/uvie.gpg",
        "echo \"deb [signed-by=/usr/share/keyrings/uvie.gpg] https://uvie-project.github.io/uvie-linux stable main\" | sudo tee /etc/apt/sources.list.d/uvie.list",
        "sudo apt update && sudo apt install uvie   # hoặc ibus-uvie / fcitx5-uvie",
      ],
      otherTitle: "Bản phân phối khác - tệp TAR.GZ",
      otherSteps: [
        "tar -xzf uvie-for-linux-x86_64.tar.gz",
        "cd uvie-for-linux-x86_64 && ./install.sh",
      ],
      footnote:
        "Daemon cần nhóm input và quyền truy cập /dev/uinput. Tính năng nhớ ngôn ngữ theo ứng dụng cần X11.",
      cta: "Hướng dẫn dùng kho APT",
    },
  },
  performance: {
    eyebrow: "uvie-rs engine",
    title: "Ba nền tảng, một lõi gõ.",
    subtitle:
      "UVie xử lý phím ngay trên máy bằng Rust. Khi một dấu thay đổi, lõi gõ trả về phần chữ cần thay thay vì viết lại cả câu.",
    benchTitle: "Thời gian mỗi phép gõ (Apple Silicon, criterion)",
    bench: [
      { scenario: "Tiếng Anh đi qua - ghost", time: "~347 ns", note: "6 phím", ns: 347 },
      { scenario: "Âm tiết sâu - được", time: "~922 ns", note: "9 phím", ns: 922 },
      { scenario: "Gõ rồi xoá liên tục", time: "~1.09 µs", note: "16 phím", ns: 1090 },
      { scenario: "Câu 107 ký tự trộn Việt-Anh", time: "~11.3 µs", note: "107 phím", ns: 11300 },
    ],
    benchFootnote:
      "Đây là số đo tham khảo của riêng lõi gõ, không tính thời gian ứng dụng hiển thị chữ.",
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
    title: "UVie - Vietnamese input for macOS, Windows and Linux",
    description:
      "Download UVie for macOS, Windows and Linux. Type Vietnamese with Telex, VNI or Simple Telex and switch languages with a shortcut.",
    keywords:
      "Vietnamese input method, macOS, Windows, Linux, Telex, VNI, Simple Telex, Vietnamese keyboard, IME, UVie",
  },
  nav: {
    skip: "Skip to content",
    theme: "Switch light or dark theme",
    platforms: "Install",
    features: "How to type",
    performance: "Inside UVie",
    download: "Download",
    github: "GitHub",
  },
  hero: {
    edition: "Open-source input method",
    title: "Vietnamese",
    accent: "as you type.",
    subtitle: "Type with Telex, VNI or Simple Telex on Mac, Windows and Linux. Use the keys you know and let UVie place the accents.",
    action: "Download UVie free",
    replay: "Replay the greeting",
    hint: "See how it works",
    methods: "Example input method",
  },
  writing: {
    title: "One syllable, six tones.",
    intro: "Pick an input method and try each tone. You can even add a tone after the last consonant, as in “Việt”.",
    tones: ["Level", "Rising", "Falling", "Dipping", "Broken", "Heavy"],
    label: "Select a tone",
    notes: [
      ["Cancel a tone", "Repeat the tone key to cancel it. Type asstra to write astra."],
      ["Restore your keystrokes", "Press Esc while composing a word to bring back the original keys."],
      ["Mix in English", "UVie recognizes words like passkey and worry so their double letters stay intact."],
      ["Switch languages", "Set a shortcut and choose which apps should use Vietnamese input."],
    ],
  },
  platforms: {
    title: "Get set up with UVie.",
    copy: "Copy commands",
    copied: "Copied",
    copyFailed: "Select and copy the commands below",
    mac: "Open the DMG, drag UVieMac to Applications and launch it. With the ABC keyboard, allow Accessibility and Input Monitoring when prompted. Select V for Vietnamese or E for English.",
    imk: "Prefer a macOS input source? In UVie Settings, open System, enable UVie as an input source and check that macOS has selected it. You do not need Apple's Telex keyboard.",
    ctaDownload: "Download",
    ctaSource: "Source",
    winShowcase: {
      note: "Run the installer or extract the ZIP and open uvie-win.exe. Press Ctrl+Shift+Z to switch languages. Apps running as administrator cannot receive UVie input. The Windows build is currently unsigned.",
      zipCta: "Download the zip",
      screenshotAlt: "UVie for Windows settings window",
    },
    linux: {
      pathsLabel: "Choose one integration. Do not run multiple input methods together.",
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
        "The daemon needs the input group and access to /dev/uinput. Remembering a language per app requires X11.",
      cta: "See the apt repo guide",
    },
  },
  performance: {
    eyebrow: "uvie-rs engine",
    title: "Three platforms, one engine.",
    subtitle:
      "UVie processes keystrokes locally in Rust. When an accent changes, the engine returns only the edit rather than rewriting the sentence.",
    benchTitle: "Time per operation (Apple Silicon, criterion)",
    bench: [
      { scenario: "English passthrough - ghost", time: "~347 ns", note: "6 keys", ns: 347 },
      { scenario: "Deep syllable - được", time: "~922 ns", note: "9 keys", ns: 922 },
      { scenario: "Type + backspace burst", time: "~1.09 µs", note: "16 keys", ns: 1090 },
      { scenario: "107-char mixed sentence", time: "~11.3 µs", note: "107 keys", ns: 11300 },
    ],
    benchFootnote:
      "These reference measurements cover the engine only, not the time an app takes to display text.",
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
