import type { Locale } from "@/types/release";

export interface FeatureCopy {
  tag: string;
  title: string;
  desc: string;
}

export interface Dictionary {
  seo: {
    homeTitle: string;
    homeDescription: string;
    releasesTitle: string;
    releasesDescription: string;
  };
  nav: {
    features: string;
    releases: string;
    install: string;
    download: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    downloadLatest: string;
    allVersions: string;
    metaPrefix: string;
    metaArch: string;
    simulatorHint: string;
  };
  simulator: {
    hudTriggers: string;
    volDown: string;
    volUp: string;
    brightness: string;
    battery: string;
    airpods: string;
    inputVn: string;
    expand: string;
    collapse: string;
    lyricsOn: string;
    lunarTitle: string;
    countdownLabel: string;
    daysLeft: string;
    keepAwake: string;
    quietFocus: string;
    recLive: string;
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: readonly FeatureCopy[];
  };
  fanControl: {
    eyebrow: string;
    title: string;
    desc: string;
    specChips: string;
    specModes: string;
    specSafety: string;
    consoleTitle: string;
    pinNotch: string;
    simulateLoad: string;
    loadIdle: string;
    loadHeavy: string;
    overheatWarn: string;
    cpuTempLabel: string;
    gpuTempLabel: string;
    fanSpeedLabel: string;
    targetRpmLabel: string;
    curveHint: string;
    safety1: string;
    safety2: string;
    safety3: string;
    modes: {
      auto: { label: string; note: string };
      full: { label: string; note: string };
      constant: { label: string; note: string };
      curve: { label: string; note: string };
    };
  };
  vietnameseIme: {
    eyebrow: string;
    title: string;
    desc: string;
    specShortcutLabel: string;
    specShortcutVal: string;
    specSmartAppLabel: string;
    specSmartAppVal: string;
    specFixLabel: string;
    specFixVal: string;
    consoleTitle: string;
    smartAppTitle: string;
    sampleTitle: string;
    rawLabel: string;
    resultLabel: string;
    badge1: string;
    badge2: string;
    badge3: string;
  };
  install: {
    eyebrow: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    copy: string;
    copied: string;
  };
  releases: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sourceGithub: string;
    sourceManifest: string;
    latestBadge: string;
    stable: string;
    beta: string;
    allChannels: string;
    searchPlaceholder: string;
    quickPickLabel: string;
    downloadBtn: string;
    sizeLabel: string;
    macosLabel: string;
    archLabel: string;
    downloadsLabel: string;
    shaLabel: string;
    added: string;
    improved: string;
    fixed: string;
    noResults: string;
    backHome: string;
  };
  footer: {
    tagline: string;
    releasesLink: string;
    apiLink: string;
  };
}

export const dictionary: Record<Locale, Dictionary> = {
  vi: {
    seo: {
      homeTitle: "Notch Space — Tai thỏ của bạn. Không gian của bạn.",
      homeDescription:
        "Biến tai thỏ MacBook thành không gian tiện ích: điều khiển nhạc & lời bài hát, bộ gõ Tiếng Việt Telex không gạch chân, chụp màn hình tự copy, HUD 16 vạch, nhiệt độ & điều khiển quạt cho chip M, lịch Âm Việt Nam và nhiều hơn nữa.",
      releasesTitle: "Kho Phiên Bản · Notch Space",
      releasesDescription:
        "Tải phiên bản Notch Space ổn định mới nhất cho macOS hoặc chọn các phiên bản trước đó kèm kiểm tra toàn vẹn SHA-256.",
    },
    nav: {
      features: "Tính năng",
      releases: "Phiên bản",
      install: "Cài đặt",
      download: "Tải xuống",
    },
    hero: {
      badge: "Siêu nhẹ · Tiết kiệm pin & RAM",
      titleLine1: "Tai thỏ của bạn.",
      titleLine2: "Không gian của bạn.",
      subtitle:
        "Điều khiển nhạc & lời bài hát đồng bộ, Bộ gõ Tiếng Việt Telex không gạch chân (⌃Space), Chụp màn hình tự Copy (⌘⇧S / ⌘⇧F), HUD 16 vạch chuẩn Apple, Nhiệt độ CPU/GPU & Điều khiển Quạt (chip M), Lịch Âm Việt Nam, Clipboard & File Shelf — tất cả gọn gàng ngay trên Notch.",
      downloadLatest: "Tải bản mới nhất",
      allVersions: "Chọn phiên bản khác",
      metaPrefix: "macOS",
      metaArch: "Apple Silicon",
      simulatorHint: "Di chuột hoặc bấm vào tai thỏ bên dưới để trải nghiệm trực tiếp",
    },
    simulator: {
      hudTriggers: "Thử HUD phần cứng:",
      volDown: "Âm lượng -",
      volUp: "Âm lượng +",
      brightness: "Độ sáng",
      battery: "Pin 98%",
      airpods: "AirPods Pro",
      inputVn: "Bộ gõ VN",
      expand: "Mở rộng Island",
      collapse: "Thu gọn",
      lyricsOn: "Lời bài hát đang chạy",
      lunarTitle: "Âm Lịch Việt Nam",
      countdownLabel: "Đếm ngược Tết Nguyên Đán",
      daysLeft: "ngày nữa",
      keepAwake: "Giữ màn hình sáng",
      quietFocus: "Chế độ Tập trung",
      recLive: "Đang quay .mov",
    },
    features: {
      eyebrow: "Tất cả trong một · Nhóm 1, 2 & 3",
      title: "Nhỏ gọn trên Notch. Mạnh mẽ mọi tác vụ.",
      subtitle:
        "Tối ưu riêng cho macOS với độ mượt 120Hz ProMotion, tự động cho phép click xuyên qua khi thu gọn để không chắn cửa sổ làm việc.",
      items: [
        {
          tag: "Media & Lyrics",
          title: "Nhạc & Lời bài hát đồng bộ",
          desc: "Tự động bắt nhạc từ Apple Music, Spotify, YouTube & YT Music trên mọi trình duyệt. Hiển thị Live Synced Lyrics, tua bài trực tiếp và đổi thiết bị phát âm thanh 1-click.",
        },
        {
          tag: "Hardware HUDs",
          title: "HUD 16 vạch chuẩn Apple",
          desc: "Âm lượng & độ sáng chia 16 vạch sắc nét, phần trăm pin đồng bộ chuẩn macOS Menu Bar, xem pin từng tai AirPods (L/R/Case), báo Caps Lock và chuyển bộ gõ VN ↔ EN.",
        },
        {
          tag: "Productivity & Telex",
          title: "Bộ gõ Telex, Chụp nhanh ⌘V & Shelf",
          desc: "Bộ gõ Tiếng Việt Telex native (⌃Space, không gạch chân, Smart Per-App & khôi phục tiếng Anh), chụp màn hình chọn vùng (⌘⇧S) / toàn màn hình (⌘⇧F) tự Copy dán ngay ⌘V, Clipboard History, Quick Notes & File Shelf AirDrop.",
        },
        {
          tag: "Lịch Việt",
          title: "Âm Lịch UTC+7 & Đếm Ngược",
          desc: "Xem ngày Âm lịch, Can Chi, ngày lễ Việt Nam, lịch họp sắp tới với nút Join 1-click, đếm ngược sự kiện quan trọng và đồng hồ thế giới (World Clock).",
        },
        {
          tag: "Camera Mirror",
          title: "Gương Webcam & Quay Video",
          desc: "Soi nhanh trước khi vào họp, chụp ảnh JPEG hoặc quay video H.264 (.mov) có âm thanh với đèn báo REC trực tiếp trên tai thỏ. Chỉ bật camera khi bạn mở tab.",
        },
        {
          tag: "System & Fan Control",
          title: "Nhiệt độ, Điều khiển Quạt chip M & Tiện ích",
          desc: "Theo dõi CPU, RAM, tốc độ mạng, nhiệt độ CPU/GPU & điều khiển tốc độ quạt (Auto / Full Blast / Constant RPM / Sensor Curve) kèm lớp bảo vệ quá nhiệt 95°C, Keep Awake, Quiet Focus và notchspace://.",
        },
      ],
    },
    fanControl: {
      eyebrow: "04 / NHIỆT ĐỘ & ĐIỀU KHIỂN QUẠT",
      title: "Kiểm soát nhiệt độ & tốc độ quạt chủ động.",
      desc: "Theo dõi nhiệt độ CPU/GPU theo thời gian thực, ghim trực tiếp lên cánh tai thỏ (Pin °C) và tùy chỉnh tốc độ quạt linh hoạt — tương thích với các dòng Mac chip M và đi kèm 3 lớp bảo vệ quá nhiệt tự động.",
      specChips: "Các dòng Mac chip M",
      specModes: "Auto · Max · RPM · Curve",
      specSafety: "Tự động bảo vệ ở 95°C",
      consoleTitle: "FAN & THERMAL CONTROL",
      pinNotch: "Ghim °C lên Notch",
      simulateLoad: "Mức tải CPU:",
      loadIdle: "Nhẹ (54°C)",
      loadHeavy: "Tải nặng (88°C)",
      overheatWarn: "Cảnh báo ≥ 85°C",
      cpuTempLabel: "CPU DIE",
      gpuTempLabel: "GPU DIE",
      fanSpeedLabel: "QUẠT THỰC TẾ",
      targetRpmLabel: "Mục tiêu RPM (Constant)",
      curveHint: "Đường cong nhiệt 50°C → 80°C tự tăng tốc độ quạt theo tải CPU.",
      safety1: "Watchdog 15s",
      safety2: "Failsafe 95°C → Auto",
      safety3: "Thoát app tự trả Auto",
      modes: {
        auto: {
          label: "Auto",
          note: "Để macOS tự điều phối quạt êm ái theo nhiệt độ mặc định của máy.",
        },
        full: {
          label: "Full Blast",
          note: "Đẩy quạt tối đa ~5,800 RPM để hạ nhiệt nhanh khi render hoặc build code.",
        },
        constant: {
          label: "Constant RPM",
          note: "Khóa cố định tốc độ vòng quay mong muốn từ 1,800 đến 5,800 RPM.",
        },
        curve: {
          label: "Sensor Curve",
          note: "Tự động nội suy RPM theo đường cong nhiệt độ 50°C – 80°C.",
        },
      },
    },
    vietnameseIme: {
      eyebrow: "05 / BỘ GÕ TIẾNG VIỆT",
      title: "Gõ tiếng Việt mượt mà, không gạch chân.",
      desc: "Tích hợp sẵn bộ gõ Telex ngay trong Notch Space — không cần cài thêm app ngoài. Chuyển nhanh VN ↔ EN bằng ⌃Space, tự nhớ ngôn ngữ theo từng ứng dụng, tự khôi phục từ tiếng Anh và không bị đúp chữ trên thanh địa chỉ Chrome, Edge hay Safari.",
      specShortcutLabel: "Chuyển nhanh VN ↔ EN",
      specShortcutVal: "⌃Space · Hiện trên Notch",
      specSmartAppLabel: "Tự nhớ theo ứng dụng",
      specSmartAppVal: "Zalo → VN · Terminal → EN",
      specFixLabel: "Gõ mượt mọi nơi",
      specFixVal: "Không gạch chân · Không đúp chữ",
      consoleTitle: "VIETNAMESE TELEX // LIVE PREVIEW",
      smartAppTitle: "Chọn app để xem tự động đổi VN / EN:",
      sampleTitle: "Gõ lướt tốc độ cao — tự động xử lý dấu & từ tiếng Anh:",
      rawLabel: "Phím bấm Telex",
      resultLabel: "Hiển thị tức thì (không gạch chân)",
      badge1: "Không gạch chân",
      badge2: "Tự giữ từ tiếng Anh",
      badge3: "Fix đúp chữ trình duyệt",
    },
    install: {
      eyebrow: "Cài đặt trong 10 giây",
      title: "Hướng dẫn mở app lần đầu trên macOS",
      subtitle:
        "Vì Notch Space được phát hành độc lập ngoài App Store, macOS có thể hỏi xác nhận bảo mật ở lần mở đầu tiên.",
      step1Title: "1. Giải nén & kéo vào Applications",
      step1Desc: "Mở file NotchSpace-x.y.z-macOS.zip và kéo Notch Space.app vào thư mục Applications.",
      step2Title: "2. Gỡ cờ Quarantine (nếu macOS chặn mở)",
      step2Desc: "Mở Terminal, dán lệnh bên dưới rồi mở lại Notch Space:",
      copy: "Sao chép",
      copied: "Đã chép!",
    },
    releases: {
      eyebrow: "Kho Lưu Trữ Phiên Bản",
      title: "Danh sách phiên bản Notch Space",
      subtitle:
        "Luôn cập nhật bản mới nhất hoặc tùy chọn tải lại bất kỳ phiên bản cũ nào phù hợp với macOS của bạn.",
      sourceGithub: "Đồng bộ tự động từ GitHub Releases",
      sourceManifest: "Nguồn danh sách phiên bản nội bộ (Manifest)",
      latestBadge: "Mới nhất",
      stable: "Ổn định (Stable)",
      beta: "Thử nghiệm (Beta)",
      allChannels: "Tất cả kênh",
      searchPlaceholder: "Tìm phiên bản hoặc tính năng (vd: 1.0.0, lyrics, pin)...",
      quickPickLabel: "Chọn nhanh phiên bản:",
      downloadBtn: "Tải phiên bản này",
      sizeLabel: "Dung lượng",
      macosLabel: "Yêu cầu",
      archLabel: "Kiến trúc",
      downloadsLabel: "Lượt tải",
      shaLabel: "Kiểm tra toàn vẹn SHA-256",
      added: "Tính năng mới",
      improved: "Cải tiến",
      fixed: "Sửa lỗi",
      noResults: "Không tìm thấy phiên bản nào khớp với bộ lọc hiện tại.",
      backHome: "← Quay lại trang chủ",
    },
    footer: {
      tagline: "Tai thỏ của bạn. Không gian của bạn.",
      releasesLink: "Kho phiên bản",
      apiLink: "Releases JSON API",
    },
  },
  en: {
    seo: {
      homeTitle: "Notch Space — Your Notch. Your Space.",
      homeDescription:
        "Dynamic Island for macOS: Live Synced Lyrics, underline-free Vietnamese Telex IME, instant auto-copy Screenshots, Apple-style 16-segment HUDs, Thermal & Fan Control for Apple Silicon M-series Macs, Lunar Calendar, Clipboard & File Shelf.",
      releasesTitle: "Releases & Version Archive · Notch Space",
      releasesDescription:
        "Download the latest stable version of Notch Space for macOS or choose any previous version from the release archive with SHA-256 verification.",
    },
    nav: {
      features: "Features",
      releases: "Releases",
      install: "Install",
      download: "Download",
    },
    hero: {
      badge: "Ultra-lightweight · Built for macOS",
      titleLine1: "Your Notch.",
      titleLine2: "Your Space.",
      subtitle:
        "Music controls with Live Synced Lyrics, underline-free Vietnamese Telex IME (⌃Space), instant auto-copy Screenshots (⌘⇧S / ⌘⇧F), Apple-style 16-segment HUDs, CPU/GPU Thermal & Fan Control (M-series), Lunar Calendar, Clipboard & File Shelf — all right in your notch.",
      downloadLatest: "Download Latest",
      allVersions: "Browse All Versions",
      metaPrefix: "macOS",
      metaArch: "Apple Silicon",
      simulatorHint: "Hover or click the interactive notch below to try it live",
    },
    simulator: {
      hudTriggers: "Trigger Hardware HUD:",
      volDown: "Vol -",
      volUp: "Vol +",
      brightness: "Brightness",
      battery: "Battery 98%",
      airpods: "AirPods Pro",
      inputVn: "Input VN",
      expand: "Expand Island",
      collapse: "Collapse",
      lyricsOn: "Live Synced Lyrics",
      lunarTitle: "Vietnamese Lunar Calendar",
      countdownLabel: "Lunar New Year Countdown",
      daysLeft: "days left",
      keepAwake: "Keep Awake",
      quietFocus: "Quiet Focus",
      recLive: "Recording .mov",
    },
    features: {
      eyebrow: "All-in-One · Groups 1, 2 & 3",
      title: "Minimal in your Notch. Powerful everywhere.",
      subtitle:
        "Crafted specifically for macOS with 120Hz ProMotion smoothness and smart click-through that never blocks windows underneath.",
      items: [
        {
          tag: "Media & Lyrics",
          title: "Media & Live Synced Lyrics",
          desc: "Supports Apple Music, Spotify, YouTube & YT Music across major browsers. Includes real-time synced lyrics, interactive scrubber, and 1-click audio output switching.",
        },
        {
          tag: "Hardware HUDs",
          title: "Apple-Style 16-Segment HUDs",
          desc: "Crisp 16-segment Volume & Brightness bars, Menu Bar-synced Battery %, AirPods L/R/Case breakdown, Caps Lock & VN/EN input indicator, and active Mic dot.",
        },
        {
          tag: "Productivity & Telex",
          title: "Vietnamese Telex, Quick Shot & Shelf",
          desc: "Built-in underline-free Vietnamese Telex IME (⌃Space, Smart Per-App & English auto-restore), instant Area (⌘⇧S) & Full Screen (⌘⇧F) auto-copy screenshots (⌘V), Clipboard History, Quick Notes & AirDrop File Shelf.",
        },
        {
          tag: "Calendar",
          title: "Lunar Calendar & Countdowns",
          desc: "Solar + Vietnamese Lunar Calendar (UTC+7 Can Chi & holidays), upcoming calendar meetings with 1-click Join, Event Countdowns, and World Clock.",
        },
        {
          tag: "Camera Mirror",
          title: "Webcam Mirror & Video REC",
          desc: "Quick pre-meeting mirror, JPEG photo capture, and H.264 (.mov) video recording with mic audio and a live notch REC indicator. Camera activates strictly on demand.",
        },
        {
          tag: "System & Fan Control",
          title: "Thermal, M-Series Fan Control & Shortcuts",
          desc: "Real-time CPU, RAM, Network, CPU/GPU temperature & Fan Control (Auto / Full Blast / Constant RPM / Sensor Curve) with 95°C overheat protection, Keep Awake, Quiet Focus & notchspace:// shortcuts.",
        },
      ],
    },
    fanControl: {
      eyebrow: "04 / THERMAL & FAN CONTROL",
      title: "Precision thermal & fan control.",
      desc: "Monitor live CPU/GPU temperatures, pin °C + RPM directly onto your compact notch wing, and customize fan speeds — compatible with Apple Silicon M-series Macs and backed by 3 automatic thermal safety layers.",
      specChips: "Apple Silicon (M-series)",
      specModes: "Auto · Max · RPM · Curve",
      specSafety: "Auto safety at 95°C",
      consoleTitle: "FAN & THERMAL CONTROL",
      pinNotch: "Pin °C to Notch",
      simulateLoad: "CPU Load:",
      loadIdle: "Idle (54°C)",
      loadHeavy: "Heavy (88°C)",
      overheatWarn: "Alert ≥ 85°C",
      cpuTempLabel: "CPU DIE",
      gpuTempLabel: "GPU DIE",
      fanSpeedLabel: "ACTUAL RPM",
      targetRpmLabel: "Target RPM (Constant)",
      curveHint: "Progressive 50°C → 80°C thermal curve ramps fan speed with CPU load.",
      safety1: "15s Watchdog",
      safety2: "95°C Auto Failsafe",
      safety3: "Restore Auto on Quit",
      modes: {
        auto: {
          label: "Auto",
          note: "Hands fan control back to macOS default thermal management.",
        },
        full: {
          label: "Full Blast",
          note: "Locks fans at max ~5,800 RPM for sustained builds or 4K exports.",
        },
        constant: {
          label: "Constant RPM",
          note: "Holds a steady manual fan speed between 1,800 and 5,800 RPM.",
        },
        curve: {
          label: "Sensor Curve",
          note: "Dynamically interpolates RPM across a 50°C – 80°C sensor curve.",
        },
      },
    },
    vietnameseIme: {
      eyebrow: "05 / VIETNAMESE TYPING",
      title: "Smooth Vietnamese Telex, zero underline.",
      desc: "Built-in Vietnamese Telex keyboard right inside Notch Space — no extra input app needed. Toggle VN ↔ EN instantly with ⌃Space, auto-switch per app, auto-restore English words, and eliminate duplicate characters in Chrome, Edge, Safari, and Spotlight.",
      specShortcutLabel: "Instant Toggle",
      specShortcutVal: "⌃Space · Shown on Notch",
      specSmartAppLabel: "Smart Per-App",
      specSmartAppVal: "Zalo → VN · Terminal → EN",
      specFixLabel: "Browser & App Ready",
      specFixVal: "No underline · No double letters",
      consoleTitle: "VIETNAMESE TELEX // LIVE PREVIEW",
      smartAppTitle: "Click an app to preview automatic VN / EN switching:",
      sampleTitle: "High-speed typing — smart tone placement & English auto-restore:",
      rawLabel: "Telex Keystrokes",
      resultLabel: "Instant Output (underline-free)",
      badge1: "Underline-free",
      badge2: "English auto-restore",
      badge3: "Browser bar fix",
    },
    install: {
      eyebrow: "10-Second Setup",
      title: "First-launch guide on macOS",
      subtitle:
        "Because Notch Space is independently distributed outside the App Store, macOS may ask for confirmation on first launch.",
      step1Title: "1. Unzip & drag to Applications",
      step1Desc: "Extract NotchSpace-x.y.z-macOS.zip and move Notch Space.app into your Applications folder.",
      step2Title: "2. Clear Quarantine flag (if Gatekeeper prompts)",
      step2Desc: "Run this single command in Terminal, then open Notch Space:",
      copy: "Copy",
      copied: "Copied!",
    },
    releases: {
      eyebrow: "Version Archive",
      title: "Notch Space Releases",
      subtitle:
        "Grab the latest stable build or pick any previous version that matches your macOS environment.",
      sourceGithub: "Auto-synced from GitHub Releases",
      sourceManifest: "Served from local release manifest",
      latestBadge: "Latest",
      stable: "Stable",
      beta: "Beta",
      allChannels: "All Channels",
      searchPlaceholder: "Search version or changelog (e.g. 1.0.0, lyrics, battery)...",
      quickPickLabel: "Quick jump to version:",
      downloadBtn: "Download this version",
      sizeLabel: "Size",
      macosLabel: "Requires",
      archLabel: "Architecture",
      downloadsLabel: "Downloads",
      shaLabel: "SHA-256 Checksum",
      added: "Added",
      improved: "Improved",
      fixed: "Fixed",
      noResults: "No releases match your current filter.",
      backHome: "← Back to Home",
    },
    footer: {
      tagline: "Your Notch. Your Space.",
      releasesLink: "All Releases",
      apiLink: "Releases JSON API",
    },
  },
};
