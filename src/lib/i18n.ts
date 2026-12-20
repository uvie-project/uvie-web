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
      "Tải UVie cho macOS, Windows hoặc Linux. UVie là bộ gõ tiếng Việt miễn phí, mã nguồn mở, dùng được với cả Telex, VNI và Simple Telex.",
    keywords:
      "bộ gõ tiếng Việt, macOS, Windows, Linux, Telex, VNI, Simple Telex, Vietnamese input method, UVie",
  },
  nav: {
    skip: "Bỏ qua menu",
    theme: "Chuyển chế độ sáng hoặc tối",
    platforms: "Cài đặt",
    features: "Kiểu gõ",
    architecture: "Bên trong uvie-rs",
    download: "Tải UVie",
  },
  hero: {
    edition: "Miễn phí · Mã nguồn mở",
    title: "Bộ gõ",
    accent: "tiếng Việt",
    subtitle: "UVie có bản cho macOS, Windows và Linux. Cả ba đều hỗ trợ Telex, VNI và Simple Telex.",
    replay: "Xem lại cách gõ “Xin chào!” bằng Telex",
    hint: "Xem cách gõ dấu",
    methods: "Chọn kiểu gõ",
  },
  writing: {
    title: "Cách gõ dấu",
    intro: "Gõ mas theo kiểu Telex hay ma1 theo kiểu VNI đều ra “má”. Bạn thử chọn “mà” hoặc “mã” để xem cách gõ.",
    tones: ["Ngang", "Sắc", "Huyền", "Hỏi", "Ngã", "Nặng"],
    label: "Chọn chữ để xem cách gõ",
    notes: [
      ["Bỏ dấu sau cùng", "Gõ đến chữ t rồi mới bỏ dấu nặng vẫn ra “việt”. Với Telex và Simple Telex, gõ `vieetj`. Với VNI, gõ `viet65`."],
      ["Gõ w mà ra ư", "Telex đổi `w` ở đầu từ thành ư. Nếu muốn giữ nguyên chữ w, bạn chọn Simple Telex. Cả hai kiểu đều gõ được ư bằng `uw`."],
      ["Lỡ bỏ dấu", "Đang gõ “astra” mà mới gõ `as` đã ra “á”, bạn cứ bấm thêm `s` rồi gõ tiếp `tra`. Gõ cả từ là `asstra`."],
      ["Gõ xen tiếng Anh", "Có những từ tiếng Anh trùng hẳn với cách gõ tiếng Việt. Chẳng hạn, `chaos` trong Telex lại ra “cháo”. Bấm `Esc` trước khi gõ dấu cách để lấy lại chữ “chaos”."],
    ],
  },
  platforms: {
    title: "Cài đặt và gõ thử",
    copy: "Sao chép lệnh",
    copied: "Đã sao chép",
    copyFailed: "Chọn và sao chép lệnh bên dưới",
    mac: "Mở file .dmg vừa tải về, kéo UVieMac vào thư mục Applications rồi mở UVieMac từ đó. Lần đầu mở, bạn cần cấp quyền Trợ năng cho UVieMac. Nếu dùng macOS 15 trở lên, cấp thêm quyền Giám sát đầu vào.",
    macTest: "Bạn không cần thêm bàn phím tiếng Việt vào macOS. Cứ để ABC, chọn Telex trong UVie rồi nhìn lên thanh menu. Nếu đang là E, bấm vào để chuyển sang V. Mở Ghi chú, gõ thử `vieetj`. Ra “việt” là được.",
    imk: "Nếu muốn chuyển qua lại giữa ABC và UVie ngay trong menu bàn phím của macOS, bạn có thể thử tính năng “Dùng UVie làm nguồn nhập”. Bật mục này trong UVie ở Cài đặt > Hệ thống, rồi bấm “Chọn UVie” nếu máy vẫn đang dùng ABC. Tính năng này còn đang thử nghiệm.",
    ctaDownload: "Tải UVie cho",
    ctaSource: "Mã nguồn",
    winShowcase: {
      note: "Chạy file .exe để cài UVie. Nếu không muốn cài, tải bản ZIP, giải nén rồi mở uvie-win.exe. Hiện bản Windows chưa có chữ ký số.",
      shortcut: "Bấm `Ctrl+Shift+Z` để bật hoặc tắt tiếng Việt. Muốn đổi phím tắt, bấm chuột phải vào biểu tượng UVie cạnh đồng hồ, chọn Cài đặt > Tổng quan. Nếu hay dùng tiếng Việt trong Word và tiếng Anh trong VS Code, bạn có thể bật “Nhớ ngôn ngữ từng ứng dụng” ở đây.",
      limitation: "Nếu mở một chương trình bằng “Run as administrator”, bạn sẽ không gõ được tiếng Việt bằng UVie trong chương trình đó.",
      zipCta: "Tải bản ZIP",
      screenshotAlt: "Cài đặt UVie trên Windows: kiểu gõ Telex, phím tắt Ctrl+Shift+Z",
      enlarge: "Xem ảnh lớn",
    },
    linux: {
      pathsLabel: "Máy đã dùng IBus hay Fcitx5 thì chỉ cần cài gói dành cho bộ gõ đó. Nhớ thay uvie ở cuối lệnh apt install bằng tên gói bạn chọn. Nếu chạy thêm uvie-inputd, một lần bấm phím có thể bị xử lý hai lần.",
      paths: [
        {
          name: "uvie",
          desc: "Dùng khi không chạy IBus hay Fcitx5. Gói này có sẵn uvie-inputd và giao diện cài đặt.",
        },
        {
          name: "ibus-uvie",
          desc: "Cài xong, khởi động lại IBus rồi thêm Vietnamese (UVie) vào danh sách nguồn nhập.",
        },
        { name: "fcitx5-uvie", desc: "Khởi động lại Fcitx5 rồi thêm UVie vào danh sách bộ gõ." },
      ],
      debianTitle: "Cài bằng APT trên Debian, Ubuntu hoặc Linux Mint",
      debianSteps: [
        "curl -fsSL https://uvie-project.github.io/uvie-linux/uvie-repo-key.asc | sudo gpg --dearmor -o /usr/share/keyrings/uvie.gpg",
        "echo \"deb [signed-by=/usr/share/keyrings/uvie.gpg] https://uvie-project.github.io/uvie-linux stable main\" | sudo tee /etc/apt/sources.list.d/uvie.list",
        "sudo apt update && sudo apt install uvie   # hoặc ibus-uvie / fcitx5-uvie",
      ],
      otherTitle: "Cài từ file .tar.gz",
      otherSteps: [
        "tar -xzf uvie-for-linux-x86_64.tar.gz",
        "cd uvie-for-linux-x86_64 && ./install.sh",
      ],
      footnote:
        "Bản độc lập cần quyền truy cập /dev/uinput. Sau khi thêm tài khoản của bạn vào nhóm input, nhớ đăng xuất rồi đăng nhập lại. Chức năng nhớ ngôn ngữ cho từng ứng dụng chỉ dùng được trên X11.",
      cta: "Hướng dẫn cài từng gói",
    },
  },
  architecture: {
    title: "Vì sao mình tách riêng uvie-host",
    intro: "Nếu gõ “chaof” mà ra “chaò”, mình sẽ xem lại hàm đặt dấu. Cũng từng ấy phím mà ra “chàof” thì mình lại đi tìm xem tại sao cả UVie lẫn ứng dụng đều xử lý phím f.",
    core: "Phần đặt dấu nằm trong crate `uvie`, dùng chung cho cả ba hệ điều hành. Gõ đến “chao”, con trỏ đã nằm sau chữ o. Muốn thêm dấu huyền vào chữ a thì phải xoá cả “ao” rồi gõ lại “ào”. Bởi vậy `feed_diff('f')` trả về `(2, \"ào\")`. Ở đây mình đếm theo `char` của Rust, không đếm byte.",
    host: "Phần khó dùng chung hơn là xử lý phím. Thay chữ xong phải giữ phím f lại (`Consume`), nếu không sẽ thừa một chữ f ở cuối. Phím cách ngay sau đó thì cứ để ứng dụng tự nhận (`Pass`). Mình tách phần này ra một crate riêng là `uvie-host`. Giờ muốn sửa cách xử lý phím cách khi gõ tắt, mình chỉ cần sửa một chỗ cho cả Windows và Linux.",
    boundary: "Tách ra như vậy cũng tiện lúc sửa lỗi. Ví dụ, gõ dở “chao” trong ô soạn thư, bấm sang ô người nhận rồi mới gõ f. Nếu bộ gõ vẫn nhớ chữ “chao”, nó có thể xoá mất hai ký tự trong địa chỉ email. Mình có thể viết test cho `Dispatcher` ngay trong Rust: sau cú nhấp chuột, nó phải quên từ đang gõ dở.",
    source: "Xem sơ đồ trong ARCHITECT.md",
    adapters: "Phần viết riêng cho từng hệ điều hành",
    windows: "Mình dùng hook bàn phím để nhận phím, chuyển thành KeyEvent rồi đưa cho Dispatcher. UVie gọi SendInput để sửa chữ. Nếu Windows chặn hết các phím UVie gửi, ứng dụng vẫn nhận được phím bạn vừa bấm.",
    linux: "Bản chạy độc lập đọc phím từ evdev. Với IBus và Fcitx5, mình dùng uvie_dispatch_* để gọi Dispatcher từ C và C++. UVie chỉ sửa phần chữ còn đang soạn (preedit), không sửa lại những từ đã gửi cho ứng dụng.",
    mac: "Trên Mac, phần quyết định có giữ phím lại hay không vẫn nằm trong code Swift. Cả Event Tap lẫn InputMethodKit đều gọi thẳng sang Rust qua EngineBridge và C ABI, không qua Dispatcher của uvie-host.",
    trace: {
      title: "Gõ “chào” bằng Telex",
      hint: "Bấm lần lượt vào o, f rồi Space để xem chữ thay đổi ra sao.",
      input: "Phím vừa bấm",
      edit: "Xoá và chèn chữ",
      plan: "Cách xử lý phím",
      result: "Trên màn hình",
      consume: "UVie tự sửa chữ, không gửi thêm phím vừa bấm.",
      pass: "UVie để ứng dụng tự nhận phím cách.",
    },
  },
  performance: {
    title: "Đo tốc độ xử lý của uvie-rs",
    subtitle: "Với chữ “được”, mình đo từ lúc đưa phím d đầu tiên vào hàm cho đến khi xử lý xong phím cách. Tính cả chuỗi dduwowcj và phím cách là chín phím, hết 922 ns.",
    benchTitle: "Kết quả đo bằng Criterion",
    bench: [
      { scenario: "Gõ “ghost” rồi nhấn cách", time: "347 ns", note: "6 phím" },
      { scenario: "Gõ “được” rồi nhấn cách", time: "922 ns", note: "9 phím" },
      { scenario: "Gõ “được” rồi xoá hết", time: "1,09 µs", note: "16 phím" },
    ],
    benchFootnote:
      "Kết quả trên máy Mac dùng chip Apple Silicon. Mình chỉ đo phần xử lý trong Rust, chưa tính thời gian từ lúc bấm phím đến khi thấy chữ hiện trên màn hình.",
    source: "Xem cách đo",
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
    architecture: "Explore uvie-rs",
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
  architecture: {
    title: "Why does f delete two letters?",
    intro: "Type “chao” in Telex and press f. The grave accent belongs on the a, but the cursor is already past the o. Working backwards from there means replacing both letters.",
    core: "I wanted the engine to return just two things: how many characters to erase to the left of the cursor, and what to insert in their place. In the `uvie` crate, `feed_diff` compares “chao” with “chào”, keeps the common prefix “ch” and returns `(2, \"ào\")`. The count is in Rust `char` values, not UTF-8 bytes.",
    host: "What happens to the f key? Let it through after applying the edit and you get “chàof”. I put that decision in `uvie-host`, a separate crate shared by Windows and Linux. In this example its `Dispatcher` returns `Consume` for f and `Pass` for Space. The application inserts the space itself.",
    boundary: "Here’s a case I wanted to test without launching a browser: type “chao”, click into a search field, then press f. Remembering the old word could cost you two letters in the new field. That’s why `Dispatcher` drops the composition on pointer-down.",
    source: "Read the architecture notes",
    adapters: "How the edit reaches the app",
    windows: "A keyboard hook translates the event into a KeyEvent. On Consume, UVie uses SendInput to apply the plan. If Windows blocks delivery entirely, UVie lets the original key through.",
    linux: "uvie-inputd reads events from evdev. IBus and Fcitx5 call the same Dispatcher via uvie_dispatch_*, but can only edit their preedit buffer. Both turn off rewrites of committed words.",
    mac: "On macOS I kept event handling in Swift. The event tap and InputMethodKit both call uvie through EngineBridge and the C ABI, bypassing the Rust Dispatcher.",
    trace: {
      title: "Follow a keystroke",
      hint: "Pick a key in this Telex sequence to inspect that step.",
      input: "Key received",
      edit: "Text edit",
      plan: "What happens to the key",
      result: "Text in the field",
      consume: "Suppress the original key and apply the actions above.",
      pass: "The application inserts one space.",
    },
  },
  performance: {
    title: "Measuring the engine",
    subtitle: "Each run covers a complete sequence. For example, the benchmark for “được” feeds dduwowcj followed by a space. The time shown covers all nine keystrokes.",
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
