export const TRANSLATIONS = {
  vi: {
    metaTitle: "DynamicNoti — Dynamic Island Native cho macOS",
    nav: {
      features: "Tính năng",
      demo: "Dùng thử",
      api: "Developer API",
      download: "Tải về",
      faq: "FAQ",
      cta: "Tải cho macOS"
    },
    hero: {
      eyebrow: "100% Native Swift 6 • Apple Silicon • 120Hz ProMotion",
      titleLine1: "Mang Dynamic Island của iPhone",
      titleLine2: "lên MacBook mượt như nguyên bản.",
      subtitle:
        "Biến cụm tai thỏ trên MacBook thành trung tâm điều khiển thông minh: nhạc Apple Music, Spotify & YouTube, HUD phần cứng, Song Lịch Âm–Dương Việt Nam, File Drop Shelf, Camera chụp/quay và Developer Live Activity API.",
      primaryCta: "Tải miễn phí cho macOS",
      secondaryCta: "Xem mã nguồn GitHub",
      reqNote: "Hỗ trợ macOS 14+ • Nặng chỉ 2.3 MB • Idle CPU < 0.5% • Không cần Electron",
      simHint: "Di chuột hoặc bấm trực tiếp vào tai thỏ bên dưới — hoặc kéo thả thẻ file mẫu lên tai thỏ để dùng thử ngay!",
      dragDemoTitle: "PitchDeck_2026.pdf",
      dragDemoHint: "Kéo tôi lên tai thỏ ↑",
      controls: {
        music: "Nhạc / YouTube",
        volume: "HUD Âm lượng",
        battery: "Sạc MagSafe",
        airpods: "AirPods Pro",
        calendar: "Lịch Âm VN",
        mirror: "Camera & REC",
        cli: "Toast CLI",
        collapse: "Thu gọn"
      }
    },
    metrics: {
      title: "Kiến trúc thuần Swift 6. Nhẹ đến mức bạn quên app đang chạy.",
      items: [
        { value: "2.3 MB", label: "Dung lượng bản Release", sub: "Nhỏ hơn app Electron ~65 lần" },
        { value: "< 0.5%", label: "CPU khi nhàn rỗi", sub: "100% Event-driven CoreAudio & IOKit" },
        { value: "120 FPS", label: "Chuyển động ProMotion", sub: "Spring morphing hoàn toàn trên GPU" },
        { value: "0 Focus", label: "Không cướp con trỏ gõ", sub: "Non-activating NSPanel + Click-through" }
      ]
    },
    features: {
      eyebrow: "TÍNH NĂNG TOÀN DIỆN",
      title: "Mọi thứ bạn thích ở Dynamic Island, cộng thêm siêu năng lực của macOS.",
      subtitle: "Thiết kế né hoàn toàn phần cứng tai thỏ trên mọi dòng MacBook Air 13\"/15\", Pro 14\"/16\" và tự biến thành Floating Pill trên màn hình ngoài.",
      cards: [
        {
          badge: "Now Playing",
          title: "Apple Music, Spotify & YouTube trên trình duyệt",
          desc: "Tự động lấy ảnh bìa HD, trích xuất màu chủ đạo để nhuộm ánh sáng nền và sóng nhạc 2 cánh tai thỏ. Điều khiển phát/tạm dừng, chuyển bài, kéo tua và đổi nhanh loa/AirPods trên Chrome, Safari, Arc, Brave, Edge."
        },
        {
          badge: "Hardware HUDs",
          title: "Âm lượng, Pin MagSafe, AirPods & Chấm cam Micro",
          desc: "Tách gọn 2 cánh trái/phải né tai thỏ mỗi khi bấm phím âm lượng, cắm sạc hoặc kết nối tai nghe Bluetooth. Tự phát hiện và báo chấm cam khi bất kỳ app họp nào đang bật micro."
        },
        {
          badge: "Song Lịch VN",
          title: "Lịch Quốc Tế + Âm Lịch Việt Nam (UTC+7) & Cuộc họp",
          desc: "Tính chuẩn xác ngày Âm lịch Việt Nam (kể cả tháng nhuận), Can Chi năm/ngày và các ngày lễ truyền thống. Kết hợp EventKit đếm ngược cuộc họp sắp tới và nút Join Google Meet / Zoom / Teams 1 chạm."
        },
        {
          badge: "File Drop Shelf",
          title: "Khay giữ file tạm & Chia sẻ AirDrop 1 chạm",
          desc: "Kéo bất kỳ file, ảnh hay PDF nào lên sát tai thỏ để đảo tự bung ra giữ hộ trong lúc chuyển cửa sổ/Space. Kéo thả ngược sang app khác hoặc gửi thẳng qua AirDrop."
        },
        {
          badge: "Camera Studio",
          title: "Gương soi nhanh, Chụp ảnh JPEG & Quay video H.264",
          desc: "Kiểm tra nhanh trước khi vào họp, chụp ảnh hoặc quay video kèm micro lưu thẳng vào ~/Pictures/DynamicNoti và tự ghim vào File Shelf. Hiển thị chấm đỏ REC trực tiếp trên tai thỏ ngay cả khi thu gọn."
        },
        {
          badge: "Focus Timer",
          title: "Pomodoro, Đếm ngược & Bấm giờ Live Activity",
          desc: "Bắt đầu phiên tập trung 5p / 15p / 25p hoặc Stopwatch trong 1 chạm. Đồng hồ đếm ngược chạy mượt ngay cánh phải tai thỏ mà không chiếm không gian làm việc."
        }
      ]
    },
    api: {
      eyebrow: "DÀNH CHO LẬP TRÌNH VIÊN & AUTOMATION",
      title: "Đẩy bất kỳ tiến trình Build, CI hay AI Agent nào lên tai thỏ.",
      subtitle: "Với URL Scheme dynamicnoti:// tích hợp sẵn, chỉ cần một dòng lệnh Terminal hoặc Shell Script để hiển thị thông báo, vòng tiến độ hoặc kích hoạt đồng hồ đếm ngược.",
      runBtn: "Chạy thử trên Simulator",
      copyBtn: "Sao chép",
      copiedBtn: "Đã chép!",
      presets: [
        {
          id: "notify",
          label: "Toast Thông báo",
          cmd: 'open "dynamicnoti://notify?title=Build%20Passed&subtitle=22%2F22%20tests%20green&icon=checkmark.circle.fill&color=34C759"'
        },
        {
          id: "activity",
          label: "Vòng Tiến độ (Live Activity)",
          cmd: 'open "dynamicnoti://activity?id=deploy&title=Deploying&progress=0.78&icon=hammer.fill&ttl=30"'
        },
        {
          id: "timer",
          label: "Bật Pomodoro 25 phút",
          cmd: 'open "dynamicnoti://timer?minutes=25&label=Deep%20Work"'
        }
      ]
    },
    download: {
      eyebrow: "TẢI VỀ & QUYỀN RIÊNG TƯ",
      title: "Sẵn sàng nâng cấp trải nghiệm MacBook của bạn.",
      subtitle: "100% xử lý cục bộ trên máy. Không tài khoản, không theo dõi người dùng, mã nguồn rõ ràng.",
      cardReleaseTitle: "Tải bản đóng gói DynamicNoti.app",
      cardReleaseDesc: "Tải trực tiếp từ GitHub Releases, giải nén và kéo vào thư mục Applications.",
      cardReleaseBtn: "Tải DynamicNoti v1.0.0",
      cardBuildTitle: "Hoặc tự Build từ mã nguồn Swift 6",
      cardBuildDesc: "Chỉ cần Swift Command Line Tools trên macOS — không cần cài Xcode nặng 15 GB.",
      privacyList: [
        "Không thu thập dữ liệu phân tích hay gửi dữ liệu ra ngoài",
        "Camera tự tắt phần cứng hoàn toàn ngay khi đóng tab Mirror",
        "Tự động ẩn mượt mà khi bạn xem video YouTube / Netflix Fullscreen",
        "Tương thích mọi dòng MacBook có Notch, không Notch & màn hình rời"
      ]
    },
    faq: {
      eyebrow: "CÂU HỎI THƯỜNG GẶP",
      title: "Giải đáp nhanh trước khi cài đặt",
      items: [
        {
          q: "DynamicNoti có làm tốn pin hay nặng máy không?",
          a: "Không. App được viết 100% bằng Swift 6 native (AppKit + SwiftUI), hoạt động theo cơ chế Event-Driven (lắng nghe sự kiện CoreAudio, IOKit, DistributedNotification). Khi không hoạt động, CPU ở mức dưới 0.5% và RAM dưới 45 MB."
        },
        {
          q: "MacBook không có tai thỏ hoặc cắm màn hình ngoài có dùng được không?",
          a: "Hoàn toàn được! DynamicNoti tự nhận diện màn hình có hay không có tai thỏ qua API của Apple. Trên màn hình không có tai thỏ hoặc màn hình rời, đảo sẽ tự động chuyển sang giao diện Floating Pill bo tròn tinh tế ở cạnh trên."
        },
        {
          q: "Làm sao để kéo tua và điều khiển YouTube mượt nhất trên Chrome/Safari?",
          a: "Trên Chrome / Brave / Edge / Arc, bạn chỉ cần bật 1 lần: View → Developer → Allow JavaScript from Apple Events (hoặc trên Safari: Develop → Allow JavaScript from Apple Events). Ngoài ra app cũng hỗ trợ phím Media toàn hệ thống qua quyền Accessibility."
        },
        {
          q: "Khi xem phim Fullscreen, đảo có che mất video không?",
          a: "Không. FullscreenMonitor tích hợp sẵn tự động phát hiện ứng dụng mở toàn màn hình và ẩn đảo mượt mà (bạn có thể bật/tắt tùy chọn này bất kỳ lúc nào trong Settings)."
        }
      ]
    },
    footer: {
      tagline: "Xây dựng với tâm huyết bằng Native Swift 6 cho cộng đồng macOS.",
      appRepo: "Repo Ứng dụng",
      webRepo: "Repo Website",
      license: "MIT License"
    }
  },

  en: {
    metaTitle: "DynamicNoti — Native Dynamic Island for macOS",
    nav: {
      features: "Features",
      demo: "Live Demo",
      api: "Developer API",
      download: "Download",
      faq: "FAQ",
      cta: "Download for macOS"
    },
    hero: {
      eyebrow: "100% Native Swift 6 • Apple Silicon • 120Hz ProMotion",
      titleLine1: "iPhone's Dynamic Island,",
      titleLine2: "reimagined natively for macOS.",
      subtitle:
        "Turn your MacBook notch into a fluid, zero-jank live hub: Apple Music, Spotify & YouTube controls, hardware HUDs, International + Vietnamese Lunar Calendar, File Drop Shelf, Camera Photo/Video capture, and a CLI Live Activity API.",
      primaryCta: "Download Free for macOS",
      secondaryCta: "View on GitHub",
      reqNote: "macOS 14+ • 2.3 MB Release Binary • < 0.5% Idle CPU • Zero Electron",
      simHint: "Hover or click the MacBook notch below — or drag the sample file card onto the notch to test File Shelf!",
      dragDemoTitle: "PitchDeck_2026.pdf",
      dragDemoHint: "Drag me to the notch ↑",
      controls: {
        music: "Music / YouTube",
        volume: "Volume HUD",
        battery: "MagSafe Charge",
        airpods: "AirPods Pro",
        calendar: "Lunar Calendar",
        mirror: "Camera & REC",
        cli: "CLI Toast",
        collapse: "Collapse"
      }
    },
    metrics: {
      title: "Pure Swift 6 architecture. So light you forget it's running.",
      items: [
        { value: "2.3 MB", label: "Production Binary", sub: "~65× smaller than Electron apps" },
        { value: "< 0.5%", label: "Idle CPU Usage", sub: "100% Event-driven CoreAudio & IOKit" },
        { value: "120 FPS", label: "ProMotion Fluidity", sub: "Pure GPU spring morphing animations" },
        { value: "0 Focus", label: "Zero Focus Stealing", sub: "Non-activating NSPanel + Click-through" }
      ]
    },
    features: {
      eyebrow: "CRAFTED FOR EVERY WORKFLOW",
      title: "Everything you love about Dynamic Island, upgraded with macOS superpowers.",
      subtitle: "Notch-safe geometry automatically clears the hardware cutout on MacBook Air 13\"/15\", Pro 14\"/16\" and adapts into a sleek Floating Pill on external monitors.",
      cards: [
        {
          badge: "Now Playing",
          title: "Apple Music, Spotify & Browser YouTube",
          desc: "Extracts dominant album artwork colors for live ambient glow and split-wing equalizer bars. Control playback, scrub timelines, and switch audio outputs across Chrome, Safari, Arc, Brave, and Edge."
        },
        {
          badge: "Hardware HUDs",
          title: "Volume, MagSafe Battery, AirPods & Mic Dot",
          desc: "Flanks the hardware notch cleanly whenever you adjust volume, plug in power, or pair Bluetooth headphones — plus an instant orange indicator whenever any app activates your microphone."
        },
        {
          badge: "Dual Calendar",
          title: "International + Vietnamese Lunar Date & Meetings",
          desc: "Displays exact Gregorian and Vietnamese Lunar dates (UTC+7 with Can Chi & traditional holidays) alongside EventKit upcoming meetings with 1-click Google Meet, Zoom & Teams Join."
        },
        {
          badge: "File Drop Shelf",
          title: "Temporary File Stash & 1-Click AirDrop",
          desc: "Drag any file toward the notch to expand a drop zone while switching apps or Spaces. Drag files right back out anywhere or share instantly via native macOS AirDrop."
        },
        {
          badge: "Camera Studio",
          title: "Quick Mirror, JPEG Photo & H.264 Video REC",
          desc: "Check your framing before calls, snap crisp photos or record H.264 video with mic audio directly to ~/Pictures/DynamicNoti and File Shelf — with a live red REC indicator on the collapsed notch."
        },
        {
          badge: "Focus Timer",
          title: "Pomodoro, Countdown & Stopwatch Live Activity",
          desc: "Kick off 5m, 15m, or 25m focus sprints or a stopwatch in one click. Live countdown ticks cleanly in the right notch wing without cluttering your screen."
        }
      ]
    },
    api: {
      eyebrow: "FOR DEVELOPERS & AUTOMATION",
      title: "Stream builds, CI status, or AI agent alerts straight to your notch.",
      subtitle: "With the built-in dynamicnoti:// URL scheme, any shell script, Makefile, or agent workflow can trigger custom banners, progress rings, or timers in one line.",
      runBtn: "Run in Simulator",
      copyBtn: "Copy",
      copiedBtn: "Copied!",
      presets: [
        {
          id: "notify",
          label: "Toast Banner",
          cmd: 'open "dynamicnoti://notify?title=Build%20Passed&subtitle=22%2F22%20tests%20green&icon=checkmark.circle.fill&color=34C759"'
        },
        {
          id: "activity",
          label: "Progress Live Activity",
          cmd: 'open "dynamicnoti://activity?id=deploy&title=Deploying&progress=0.78&icon=hammer.fill&ttl=30"'
        },
        {
          id: "timer",
          label: "Start 25m Focus Timer",
          cmd: 'open "dynamicnoti://timer?minutes=25&label=Deep%20Work"'
        }
      ]
    },
    download: {
      eyebrow: "DOWNLOAD & PRIVACY",
      title: "Ready to upgrade your MacBook notch.",
      subtitle: "100% local execution. No accounts, zero telemetry, clean native Swift codebase.",
      cardReleaseTitle: "Download DynamicNoti.app",
      cardReleaseDesc: "Grab the latest signed release from GitHub Releases and move it to Applications.",
      cardReleaseBtn: "Download DynamicNoti v1.0.0",
      cardBuildTitle: "Or Build from Source (Swift 6)",
      cardBuildDesc: "Requires only macOS Swift Command Line Tools — no 15 GB Xcode download needed.",
      privacyList: [
        "Zero analytics, zero tracking, 100% offline processing",
        "Camera hardware shuts off immediately when Mirror closes",
        "Automatically hides during fullscreen YouTube & movie playback",
        "Works on Notch MacBooks, non-notch Macs, and external displays"
      ]
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title: "Quick answers before you install",
      items: [
        {
          q: "Does DynamicNoti drain battery or slow down my Mac?",
          a: "No. It is engineered in 100% native Swift 6 (AppKit + SwiftUI) using an event-driven architecture (CoreAudio, IOKit, DistributedNotificationCenter). Idle CPU stays under 0.5% and RAM under 45 MB."
        },
        {
          q: "Does it work on non-notch MacBooks or external monitors?",
          a: "Yes! DynamicNoti automatically inspects NSScreen safe area insets and seamlessly switches to a sleek Floating Pill on non-notch Macs and external displays."
        },
        {
          q: "How do I enable YouTube timeline scrubbing in Chrome or Safari?",
          a: "In Chrome / Brave / Edge / Arc, toggle View → Developer → Allow JavaScript from Apple Events once (or Develop → Allow JavaScript from Apple Events in Safari). Universal media keys via Accessibility are also supported."
        },
        {
          q: "Will the island cover fullscreen movies or presentations?",
          a: "No. The built-in FullscreenMonitor detects native fullscreen windows and smoothly hides the Dynamic Island automatically (configurable in Settings)."
        }
      ]
    },
    footer: {
      tagline: "Crafted in Native Swift 6 for the macOS ecosystem.",
      appRepo: "App Repository",
      webRepo: "Website Repository",
      license: "MIT License"
    }
  }
};
