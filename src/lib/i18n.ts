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
      "UVie là bộ gõ tiếng Việt miễn phí, mã nguồn mở. Tải bản cho macOS, Windows hoặc Linux và xem cách gõ dấu bằng Telex, VNI và Simple Telex.",
    keywords:
      "bộ gõ tiếng Việt, macOS, Windows, Linux, Telex, VNI, Simple Telex, Vietnamese input method, UVie",
  },
  nav: {
    skip: "Đến nội dung chính",
    theme: "Chuyển giữa giao diện sáng và tối",
    platforms: "Cài đặt",
    features: "Kiểu gõ",
    performance: "Xử lý phím",
    download: "Tải UVie",
  },
  hero: {
    edition: "Miễn phí · Mã nguồn mở",
    title: "Bộ gõ",
    accent: "tiếng Việt",
    subtitle: "UVie hỗ trợ Telex, VNI và Simple Telex trên macOS, Windows và Linux.",
    replay: "Xem lại cách gõ “Xin chào!” bằng Telex",
    hint: "Xem cách gõ dấu",
    methods: "Chọn kiểu gõ",
  },
  writing: {
    title: "Bảng phím gõ dấu",
    intro: "Telex và Simple Telex dùng chữ cái để gõ dấu. VNI dùng số. Chọn kiểu gõ rồi bấm vào một trong sáu chữ để xem cách gõ.",
    tones: ["Ngang", "Sắc", "Huyền", "Hỏi", "Ngã", "Nặng"],
    label: "Chọn thanh",
    notes: [
      ["Gõ dấu sau phụ âm cuối", "Để viết “việt”, bạn cứ gõ hết chữ t rồi mới thêm dấu nặng: `vieetj` với Telex và Simple Telex, `viet65` với VNI."],
      ["Phím w trong Simple Telex", "Ở đầu từ, Telex đổi `w` thành ư. Simple Telex giữ nguyên w. Cả hai đều cho phép gõ `uw` để viết ư."],
      ["Huỷ dấu", "Trong Telex, gõ `as` sẽ ra á. Nhấn `s` lần nữa để trở về “as”. Ví dụ, gõ `asstra` sẽ ra “astra”."],
      ["Gõ xen tiếng Anh", "UVie nhận ra các từ như passkey và worry. Nếu gõ `chaos` mà thấy “cháo”, nhấn `Esc` trước khi bấm phím cách để lấy lại “chaos”."],
    ],
  },
  platforms: {
    title: "Cài UVie và gõ thử",
    copy: "Sao chép lệnh",
    copied: "Đã sao chép",
    copyFailed: "Chọn và sao chép thủ công",
    mac: "Mở tệp DMG, kéo UVieMac vào Applications rồi mở ứng dụng. Cấp quyền Trợ năng khi được hỏi. Từ macOS 15, bạn cần cấp thêm quyền Giám sát đầu vào.",
    macTest: "Cứ để bàn phím macOS ở ABC. Nếu thấy chữ E trên thanh menu, bấm vào đó để chuyển sang V. Chọn Telex trong UVie, mở Ghi chú rồi gõ `vieetj`. Bạn sẽ thấy “việt”.",
    imk: "Nếu muốn dùng UVie làm nguồn nhập của macOS, vào Cài đặt > Hệ thống trong UVie và bật “Dùng UVie làm nguồn nhập”. Nếu máy vẫn dùng ABC, bấm “Chọn UVie”. Chế độ này còn đang thử nghiệm.",
    ctaDownload: "Tải bản cho",
    ctaSource: "Mã nguồn",
    winShowcase: {
      note: "Chạy bộ cài EXE. Nếu dùng bản ZIP, giải nén rồi mở uvie-win.exe. Bản Windows hiện chưa có chữ ký số.",
      shortcut: "Nhấn `Ctrl+Shift+Z` để đổi giữa tiếng Việt và tiếng Anh. Để chọn phím tắt khác, nhấp chuột phải vào biểu tượng UVie ở khay hệ thống rồi mở Cài đặt > Tổng quan. Đây cũng là nơi bật “Nhớ ngôn ngữ từng ứng dụng”.",
      limitation: "UVie không gõ được tiếng Việt trong các ứng dụng chạy với quyền quản trị (Run as administrator).",
      zipCta: "Tải bản ZIP không cần cài đặt",
      screenshotAlt: "Mục Tổng quan của UVie trên Windows, với kiểu gõ Telex và phím tắt Ctrl+Shift+Z",
      enlarge: "Xem ảnh cài đặt ở kích thước đầy đủ",
    },
    linux: {
      pathsLabel: "Chọn một gói. Nếu đang dùng IBus hoặc Fcitx5, thay uvie ở cuối lệnh apt install bằng tên gói tương ứng. Đừng chạy thêm uvie-inputd.",
      paths: [
        {
          name: "uvie",
          desc: "Bản độc lập, gồm uvie-inputd và ứng dụng cài đặt.",
        },
        {
          name: "ibus-uvie",
          desc: "Khởi động lại IBus rồi thêm Vietnamese (UVie) vào danh sách nguồn nhập.",
        },
        { name: "fcitx5-uvie", desc: "Khởi động lại Fcitx5 rồi thêm UVie vào danh sách bộ gõ." },
      ],
      debianTitle: "Cài bằng APT trên Debian, Ubuntu hoặc Mint",
      debianSteps: [
        "curl -fsSL https://uvie-project.github.io/uvie-linux/uvie-repo-key.asc | sudo gpg --dearmor -o /usr/share/keyrings/uvie.gpg",
        "echo \"deb [signed-by=/usr/share/keyrings/uvie.gpg] https://uvie-project.github.io/uvie-linux stable main\" | sudo tee /etc/apt/sources.list.d/uvie.list",
        "sudo apt update && sudo apt install uvie   # hoặc ibus-uvie / fcitx5-uvie",
      ],
      otherTitle: "Nếu đã tải tệp .tar.gz",
      otherSteps: [
        "tar -xzf uvie-for-linux-x86_64.tar.gz",
        "cd uvie-for-linux-x86_64 && ./install.sh",
      ],
      footnote:
        "Bản độc lập cần tài khoản thuộc nhóm input và có quyền truy cập /dev/uinput. Sau khi thêm tài khoản vào nhóm, hãy đăng xuất rồi đăng nhập lại. Tính năng nhớ ngôn ngữ theo ứng dụng chỉ có trên X11.",
      cta: "Xem hướng dẫn cài từng gói",
    },
  },
  performance: {
    title: "Từ chao thành chào",
    subtitle:
      "Cả ba bản UVie dùng chung thư viện Rust uvie-rs để xử lý phím ngay trên máy. Khi bạn gõ f sau “chao”, uvie-rs trả về (2, \"ào\"). Ứng dụng xoá hai ký tự cuối rồi chèn “ào”.",
    benchTitle: "Thời gian xử lý cả chuỗi phím",
    bench: [
      { scenario: "Gõ “ghost” rồi nhấn Space", time: "347 ns", note: "6 phím" },
      { scenario: "Gõ “được” rồi nhấn Space", time: "922 ns", note: "9 phím" },
      { scenario: "Gõ “được” rồi xoá hết", time: "1,09 µs", note: "16 phím" },
    ],
    benchFootnote:
      "Số liệu tham khảo từ Criterion trên máy Mac dùng Apple Silicon. Bài đo chỉ tính thời gian chạy uvie-rs, chưa tính thời gian ứng dụng hiển thị chữ.",
    source: "Xem mã nguồn benchmark",
  },
  footer: {
    releases: "Các phiên bản",
    issues: "Báo lỗi",
    license: "MIT hoặc Apache-2.0",
  },
  langSwitchTo: "English",
};

const en: typeof vi = {
  htmlLang: "en",
  meta: {
    title: "UVie - Vietnamese keyboard for macOS, Windows and Linux",
    description:
      "UVie is a free, open-source Vietnamese input method for macOS, Windows and Linux. Download the app and learn how to type accents with Telex, VNI or Simple Telex.",
    keywords:
      "Vietnamese input method, macOS, Windows, Linux, Telex, VNI, Simple Telex, Vietnamese keyboard, IME, UVie",
  },
  nav: {
    skip: "Skip to content",
    theme: "Switch between light and dark mode",
    platforms: "Setup",
    features: "Input methods",
    performance: "Input engine",
    download: "Download UVie",
  },
  hero: {
    edition: "Free and open source",
    title: "Vietnamese",
    accent: "keyboard",
    subtitle: "Use Telex, VNI or Simple Telex to type Vietnamese on macOS, Windows or Linux.",
    replay: "Replay how to type “Xin chào!” with Telex",
    hint: "Typing examples",
    methods: "Choose an input method",
  },
  writing: {
    title: "How to type tone marks",
    intro: "Telex and Simple Telex use letters for tones. VNI uses numbers. Choose an input method, then select a syllable to see which keys to press.",
    tones: ["Level", "Rising", "Falling", "Dipping", "Broken", "Heavy"],
    label: "Select a tone",
    notes: [
      ["Typing việt", "You can add the tone after the final t. Type `vieetj` in Telex or Simple Telex, or `viet65` in VNI."],
      ["The w key in Simple Telex", "At the start of a word, Telex turns `w` into ư. Simple Telex leaves w alone. Type `uw` for ư in either mode."],
      ["Undoing a tone", "In Telex, typing `as` gives you á. Press `s` again to get “as”. For example, type `asstra` to write “astra”."],
      ["Writing in English", "UVie recognizes words like passkey and worry. If you type `chaos` and get cháo, press `Esc` before the space to restore “chaos”."],
    ],
  },
  platforms: {
    title: "Install UVie and try it out",
    copy: "Copy commands",
    copied: "Copied",
    copyFailed: "Select and copy the commands manually",
    mac: "Open the DMG, drag UVieMac into Applications and launch it. Allow Accessibility when prompted. On macOS 15 or later, also allow Input Monitoring.",
    macTest: "Leave the macOS keyboard set to ABC. If you see E in the menu bar, click it to switch to V. Select Telex in UVie, open Notes and type `vieetj`. You should see việt.",
    imk: "To try the experimental macOS input source, open UVie Settings > System and turn on “Dùng UVie làm nguồn nhập” (Use UVie as an input source). If ABC is still active, click “Chọn UVie”.",
    ctaDownload: "Download for",
    ctaSource: "Source code",
    winShowcase: {
      note: "Run the EXE installer. For the portable version, extract the ZIP and open uvie-win.exe. The Windows build is currently unsigned.",
      shortcut: "Press `Ctrl+Shift+Z` to switch between Vietnamese and English. To change the shortcut, right-click the UVie tray icon and open Settings > Tổng quan (General). You can also tell UVie to remember your language for each app here.",
      limitation: "UVie can’t add accents in apps you open with “Run as administrator”.",
      zipCta: "Download the portable ZIP",
      screenshotAlt: "UVie settings on Windows with Telex selected and Ctrl+Shift+Z set as the language shortcut",
      enlarge: "View the full-size settings screenshot",
    },
    linux: {
      pathsLabel: "Choose one package. If you use IBus or Fcitx5, replace uvie in the apt install command with the matching package name. Leave uvie-inputd off.",
      paths: [
        {
          name: "uvie",
          desc: "The standalone package includes uvie-inputd and the settings app. It works without IBus or Fcitx5.",
        },
        {
          name: "ibus-uvie",
          desc: "Restart IBus, then add Vietnamese (UVie) to your input sources.",
        },
        { name: "fcitx5-uvie", desc: "Restart Fcitx5, then add UVie to your input methods." },
      ],
      debianTitle: "Install with APT on Debian, Ubuntu or Mint",
      debianSteps: [
        "curl -fsSL https://uvie-project.github.io/uvie-linux/uvie-repo-key.asc | sudo gpg --dearmor -o /usr/share/keyrings/uvie.gpg",
        "echo \"deb [signed-by=/usr/share/keyrings/uvie.gpg] https://uvie-project.github.io/uvie-linux stable main\" | sudo tee /etc/apt/sources.list.d/uvie.list",
        "sudo apt update && sudo apt install uvie   # or ibus-uvie / fcitx5-uvie",
      ],
      otherTitle: "If you downloaded the .tar.gz file",
      otherSteps: [
        "tar -xzf uvie-for-linux-x86_64.tar.gz",
        "cd uvie-for-linux-x86_64 && ./install.sh",
      ],
      footnote:
        "The standalone service needs membership in the input group and access to /dev/uinput. Log out and back in after joining the group. Per-app language settings work only on X11.",
      cta: "Installation notes for each package",
    },
  },
  performance: {
    title: "How chao becomes chào",
    subtitle:
      "All three apps process keystrokes locally with the same Rust library, uvie-rs. Press f after chao and the library returns (2, \"ào\"). The app deletes the last two characters and inserts ào.",
    benchTitle: "Time to process each sequence",
    bench: [
      { scenario: "Type ghost and press Space", time: "347 ns", note: "6 keys" },
      { scenario: "Type được and press Space", time: "922 ns", note: "9 keys" },
      { scenario: "Type được and backspace to the start", time: "1.09 µs", note: "16 keys" },
    ],
    benchFootnote:
      "These estimates come from Criterion on an Apple Silicon Mac. They cover uvie-rs only and exclude the time it takes an app to display the text.",
    source: "View the benchmark code",
  },
  footer: {
    releases: "All versions",
    issues: "Report a bug",
    license: "MIT or Apache-2.0",
  },
  langSwitchTo: "Tiếng Việt",
};

export const dictionaries = { vi, en } as const;
export type Dictionary = typeof vi;

export function getDict(locale: Locale): Dictionary {
  return dictionaries[locale];
}
