// Auto-generated from data/tools.json by agent/merge_tools.py
window.GAMERHUB_DATA = {
  "site_name": "ToolHub VN",
  "updated_at": "2026-11-29",
  "categories": [
    {
      "id": "ai-assistant",
      "name": "AI & Trợ lý Công việc",
      "description": "Chatbot AI, tạo slide, tóm tắt tài liệu, dịch thuật và chuyển giọng nói thành văn bản."
    },
    {
      "id": "office-study",
      "name": "Văn phòng, Học tập & PDF",
      "description": "Xử lý PDF, ghi chú, vẽ sơ đồ, quản lý công việc, flashcard và trích dẫn tài liệu."
    },
    {
      "id": "design-media",
      "name": "Thiết kế, Ảnh, Video & Âm thanh",
      "description": "Thiết kế ảnh, tách nền, dựng video, livestream, chỉnh âm thanh và tạo nhạc nền."
    },
    {
      "id": "dev-tech",
      "name": "Lập trình, Web & Tự động hóa",
      "description": "Trình soạn code, lưu trữ mã nguồn, host web miễn phí, test API và tự động hóa."
    },
    {
      "id": "pc-utilities",
      "name": "Tối ưu Máy tính & Bảo mật",
      "description": "Kiểm tra phần cứng, dọn ổ cứng, gửi file không dây, quản lý mật khẩu và VPN."
    },
    {
      "id": "gaming-entertainment",
      "name": "Game, Mod & Giải trí",
      "description": "Soi stats leo rank, săn deal game bản quyền, kho mod sạch và tiện ích chơi game."
    }
  ],
  "tools": [
    {
      "id": "obs-studio",
      "name": "OBS Studio",
      "category": "design-media",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Phần mềm quay màn hình và livestream chuẩn mực, nhẹ máy, không watermark.",
      "games_or_use": [
        "Livestream YouTube/TikTok",
        "Quay gameplay 60fps",
        "Replay Buffer"
      ],
      "url": "https://obsproject.com/",
      "affiliate_url": "",
      "rating": 4.9,
      "featured": true,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Tải bản cài đặt chính thức từ obsproject.com (hỗ trợ Windows/macOS/Linux).",
        "Chạy Auto-Configuration Wizard lần đầu để OBS tự chọn bitrate và encoder (NVENC/AMD) theo cấu hình máy.",
        "Bật tính năng Replay Buffer trong Settings > Output để bấm 1 phím lưu lại 30–60 giây highlight vừa chơi mà không phải quay cả trận."
      ],
      "pros": [
        "Miễn phí hoàn toàn, không dính logo",
        "Hỗ trợ quay bằng GPU nên ít tụt FPS",
        "Hệ sinh thái plugin cực lớn"
      ],
      "cons": [
        "Giao diện nhiều tùy chọn, người mới mất khoảng 10 phút làm quen"
      ],
      "downloads": 1250000
    },
    {
      "id": "steelseries-gg-sonar",
      "name": "SteelSeries Sonar",
      "category": "design-media",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Windows"
      ],
      "tagline": "Bộ chỉnh EQ âm thanh bước chân, lọc ồn mic và tách kênh stream miễn phí.",
      "games_or_use": [
        "Valorant",
        "CS2",
        "PUBG",
        "Tách âm thanh Discord khi quay"
      ],
      "url": "https://steelseries.com/gg/sonar",
      "affiliate_url": "",
      "rating": 4.8,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Cài SteelSeries GG và bật mục Sonar (không cần sở hữu tai nghe SteelSeries vẫn dùng được).",
        "Chọn preset EQ theo đúng game (Valorant, Apex, CS2) để nghe rõ tiếng bước chân và giảm chói tiếng súng.",
        "Bật ClearCast AI Noise Cancellation ở kênh Mic để loại tiếng quạt, phím cơ khi call Discord."
      ],
      "pros": [
        "Dùng được cho mọi tai nghe/micro",
        "Tách riêng kênh Game/Chat/Media rất tiện khi stream",
        "Preset EQ làm sẵn theo từng game"
      ],
      "cons": [
        "Chỉ hỗ trợ Windows",
        "Cài kèm bộ SteelSeries GG nên hơi nặng RAM hơn tool đơn lẻ"
      ],
      "downloads": 340000
    },
    {
      "id": "medal-tv",
      "name": "Medal.tv",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Windows",
        "Mobile"
      ],
      "tagline": "Bấm 1 phím cắt nhanh highlight 15–120 giây, tự nhận diện mạng hạ gục và chia sẻ link.",
      "games_or_use": [
        "Liên Minh Huyền Thoại",
        "Valorant",
        "CS2",
        "GTA V"
      ],
      "url": "https://medal.tv/",
      "affiliate_url": "",
      "rating": 4.7,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Tải Medal trên máy tính và đăng nhập tài khoản miễn phí.",
        "Đặt phím tắt Clip (ví dụ F8) và chọn chất lượng 1080p 60fps hoặc 720p cho máy yếu.",
        "Vào game chơi bình thường; sau pha xử lý hay chỉ cần bấm phím tắt rồi cắt/tải clip về máy hoặc gửi link cho bạn bè."
      ],
      "pros": [
        "Cực dễ dùng cho người không biết OBS",
        "Gửi link clip nhanh vào Discord không bị giới hạn dung lượng",
        "Hỗ trợ tự động cắt ở một số game lớn"
      ],
      "cons": [
        "Bản Free có giới hạn lưu trữ cloud nâng cao và xuất 4K"
      ],
      "downloads": 480000
    },
    {
      "id": "msi-afterburner",
      "name": "MSI Afterburner + RTSS",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Windows"
      ],
      "tagline": "Hiển thị FPS, nhiệt độ CPU/GPU, RAM ngay trong game và giới hạn khung hình chống xé hình.",
      "games_or_use": [
        "Test hiệu năng máy",
        "Theo dõi quá nhiệt laptop",
        "Khóa FPS ổn định"
      ],
      "url": "https://www.msi.com/Landing/afterburner/graphics-cards",
      "affiliate_url": "",
      "rating": 4.9,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Tải trực tiếp từ trang chủ MSI (cẩn thận tránh tải nhầm web giả mạo).",
        "Khi cài nhớ tick chọn cài kèm RivaTuner Statistics Server (RTSS).",
        "Mở Settings > Monitoring, tích các thông số cần xem (GPU temp, CPU temp, Framerate) và bật 'Show in On-Screen Display'."
      ],
      "pros": [
        "Chuẩn mực đo FPS và nhiệt độ nhẹ nhất hiện nay",
        "Dùng được cho mọi hãng card màn hình",
        "Khóa FPS bằng RTSS giúp frametime mượt hơn"
      ],
      "cons": [
        "Nhiều trang giả mạo trên Google, cần vào đúng domain msi.com"
      ],
      "downloads": 980000
    },
    {
      "id": "fan-control",
      "name": "FanControl",
      "category": "pc-utilities",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Điều chỉnh tốc độ quạt PC cực nhẹ, tự tăng quạt theo nhiệt độ GPU/CPU khi vào game.",
      "games_or_use": [
        "PC Gaming",
        "Giảm ồn khi làm việc",
        "Tối ưu tản nhiệt khi chơi game nặng"
      ],
      "url": "https://getfancontrol.com/",
      "affiliate_url": "",
      "rating": 4.9,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Tải bản portable hoặc installer từ getfancontrol.com.",
        "Cho phần mềm chạy nhận diện cảm biến quạt lần đầu (Guided Setup).",
        "Tạo đường cong Mix chọn mức cao nhất giữa CPU và GPU để quạt case tự tăng tốc khi card đồ họa nóng."
      ],
      "pros": [
        "Rất nhẹ, không chạy ngầm nặng như phần mềm hãng mainboard",
        "Tùy biến sâu theo cảm biến CPU lẫn GPU",
        "Mã nguồn mở minh bạch"
      ],
      "cons": [
        "Ít tương thích trên laptop do BIOS khóa điều khiển quạt"
      ],
      "downloads": 260000
    },
    {
      "id": "playnite",
      "name": "Playnite",
      "category": "gaming-entertainment",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Gom toàn bộ game từ Steam, Epic, GOG, Game Pass và giả lập vào 1 giao diện duy nhất.",
      "games_or_use": [
        "Quản lý thư viện game lớn",
        "Chế độ tay cầm Fullscreen",
        "Theo dõi tổng giờ chơi"
      ],
      "url": "https://playnite.link/",
      "affiliate_url": "",
      "rating": 4.8,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Cài đặt Playnite trên Windows và chọn các nền tảng bạn đang dùng (Steam, Epic, Xbox, Ubisoft).",
        "Đăng nhập/đồng bộ thư viện để Playnite tự tải ảnh bìa và thông tin game.",
        "Chuyển sang Fullscreen Mode nếu dùng tay cầm chơi trên màn hình lớn."
      ],
      "pros": [
        "Nhẹ, không ngốn RAM như mở 4–5 launcher cùng lúc",
        "Hỗ trợ nhiều theme đẹp và plugin cộng đồng",
        "Hoàn toàn miễn phí"
      ],
      "cons": [
        "Một số game vẫn cần bật launcher gốc khi khởi chạy để xác thực bản quyền"
      ],
      "downloads": 310000
    },
    {
      "id": "tracker-gg",
      "name": "Tracker.gg",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows"
      ],
      "tagline": "Soi lịch sử đấu, tỉ lệ thắng, headshot % và thứ hạng chi tiết cho Valorant, Apex, Fortnite, CS2.",
      "games_or_use": [
        "Valorant",
        "CS2",
        "Apex Legends",
        "Fortnite",
        "Rocket League"
      ],
      "url": "https://tracker.gg/",
      "affiliate_url": "",
      "rating": 4.8,
      "featured": true,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Truy cập tracker.gg và chọn tựa game bạn đang chơi.",
        "Nhập Riot ID / Steam ID (đảm bảo hồ sơ game đang để chế độ công khai).",
        "Xem biểu đồ tiến bộ theo từng map, vũ khí và tìm điểm yếu cần cải thiện."
      ],
      "pros": [
        "Dùng ngay trên web không cần cài phần mềm",
        "Số liệu chi tiết theo từng bản đồ và đặc vụ",
        "Cập nhật theo mùa giải rất nhanh"
      ],
      "cons": [
        "App cài trên Windows đi kèm Overwolf hơi nặng máy nếu dùng máy cấu hình thấp"
      ],
      "downloads": 890000
    },
    {
      "id": "op-gg",
      "name": "OP.GG",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "Mobile"
      ],
      "tagline": "Tra cứu bảng ngọc, lối lên đồ meta, tier list và check đồng đội/đối thủ cho LMHT, ĐTCL, Valorant.",
      "games_or_use": [
        "Liên Minh Huyền Thoại",
        "Đấu Trường Chân Lý",
        "Valorant"
      ],
      "url": "https://www.op.gg/",
      "affiliate_url": "",
      "rating": 4.8,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Vào op.gg, chọn đúng máy chủ (VN2 cho Việt Nam) và tìm tên người chơi.",
        "Xem tab Champions / Tier List để cập nhật tướng mạnh và cách lên đồ ở bản vá mới nhất.",
        "Dùng tính năng Live Game khi đang tải trận để xem rank và chuỗi thắng/thua của trận đấu."
      ],
      "pros": [
        "Hỗ trợ tốt server Việt Nam",
        "Dữ liệu meta ĐTCL và LMHT cực nhanh sau mỗi bản cập nhật",
        "Có app điện thoại tra cứu tiện lợi"
      ],
      "cons": [
        "Phiên bản web miễn phí có banner quảng cáo"
      ],
      "downloads": 1400000
    },
    {
      "id": "protondb",
      "name": "ProtonDB",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Kiểm tra nhanh game Steam có chạy mượt trên Steam Deck / Linux và xem mẹo sửa lỗi từ cộng đồng.",
      "games_or_use": [
        "Steam Deck",
        "Linux Gaming",
        "Handheld PC"
      ],
      "url": "https://www.protondb.com/",
      "affiliate_url": "",
      "rating": 4.9,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Gõ tên game Steam bạn định mua hoặc cài lên Steam Deck vào ô tìm kiếm.",
        "Kiểm tra huy hiệu xếp hạng (Platinum, Gold, Silver, Borked).",
        "Đọc các báo cáo bên dưới để lấy dòng lệnh Launch Options giúp game chạy ổn định hơn."
      ],
      "pros": [
        "Thông tin thực tế từ hàng nghìn người chơi",
        "Tránh mua nhầm game bị lỗi anti-cheat trên Steam Deck",
        "Không quảng cáo rườm rà"
      ],
      "cons": [
        "Nội dung báo cáo chủ yếu bằng tiếng Anh"
      ],
      "downloads": 210000
    },
    {
      "id": "modrinth",
      "name": "Modrinth",
      "category": "gaming-entertainment",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Kho mod, shader, resource pack Minecraft sạch sẽ, tốc độ tải nhanh và kiểm duyệt bảo mật kỹ.",
      "games_or_use": [
        "Minecraft Java",
        "Modpack tối ưu FPS",
        "Shaders"
      ],
      "url": "https://modrinth.com/",
      "affiliate_url": "",
      "rating": 4.9,
      "featured": true,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Truy cập modrinth.com hoặc tải Modrinth App.",
        "Lọc theo phiên bản Minecraft và Mod Loader (Fabric, Forge, NeoForge).",
        "Tìm các gói tối ưu như Sodium/Iris để tăng mạnh FPS mà vẫn cài được shader đẹp."
      ],
      "pros": [
        "Giao diện hiện đại, tải mod cực nhanh",
        "Kiểm duyệt file chặt chẽ hạn chế mã độc",
        "App hỗ trợ tạo nhiều profile mod riêng biệt"
      ],
      "cons": [
        "Chủ yếu dành cho Minecraft, chưa phủ các game khác"
      ],
      "downloads": 520000
    },
    {
      "id": "nexus-mods",
      "name": "Nexus Mods & Vortex",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows"
      ],
      "tagline": "Kho mod lớn nhất cho game offline/RPG kèm trình quản lý Vortex tự cài đặt không lo hỏng file game.",
      "games_or_use": [
        "Cyberpunk 2077",
        "Skyrim",
        "Stardew Valley",
        "Baldur's Gate 3",
        "Witcher 3"
      ],
      "url": "https://www.nexusmods.com/",
      "affiliate_url": "",
      "rating": 4.7,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Tạo tài khoản miễn phí trên nexusmods.com và cài Vortex Mod Manager.",
        "Chọn đúng tựa game cần mod trong Vortex để tool tự nhận đường dẫn thư mục game.",
        "Trên web bấm nút 'Mod Manager Download' để Vortex tự tải, giải nén và bật/tắt mod an toàn."
      ],
      "pros": [
        "Hỗ trợ hàng trăm tựa game lớn nhỏ",
        "File mod có quét virus cơ bản và phần bình luận kiểm chứng",
        "Dễ gỡ mod khi game cập nhật phiên bản mới"
      ],
      "cons": [
        "Tài khoản miễn phí bị giới hạn tốc độ tải tối đa ~3MB/s"
      ],
      "downloads": 1100000
    },
    {
      "id": "steamgriddb",
      "name": "SteamGridDB",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Kho ảnh bìa, logo, icon và banner chất lượng cao để làm đẹp thư viện Steam/Playnite.",
      "games_or_use": [
        "Làm đẹp Steam Library",
        "Non-Steam Games",
        "Playnite Themes"
      ],
      "url": "https://www.steamgriddb.com/",
      "affiliate_url": "",
      "rating": 4.8,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Tìm tên game trên steamgriddb.com.",
        "Chọn loại ảnh cần thay: Grids (ảnh bìa dọc), Heroes (banner ngang), hoặc Logos.",
        "Chuột phải vào game trong Steam > Manage > Set custom artwork để thay ảnh vừa tải."
      ],
      "pros": [
        "Miễn phí 100%, nhiều ảnh động APNG/WebP đẹp",
        "Phân loại kích thước chuẩn cho Steam và Playnite",
        "Không cần đăng nhập vẫn tải được"
      ],
      "cons": [
        "Chỉ là kho artwork, không thay đổi nội dung bên trong game"
      ],
      "downloads": 185000
    },
    {
      "id": "nvidia-broadcast",
      "name": "NVIDIA Broadcast",
      "category": "design-media",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Windows"
      ],
      "tagline": "Dùng AI xóa sạch tiếng ồn mic, lọc tiếng vọng phòng và xóa phông webcam không cần phông xanh.",
      "games_or_use": [
        "Card RTX 2060 trở lên",
        "Discord/TeamSpeak",
        "Livestream tại nhà"
      ],
      "url": "https://www.nvidia.com/en-us/geforce/broadcasting/broadcast-app/",
      "affiliate_url": "",
      "rating": 4.9,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Kiểm tra máy đang dùng card đồ họa NVIDIA GeForce RTX.",
        "Tải và cài NVIDIA Broadcast, chọn Microphone đầu vào và bật Noise Removal.",
        "Trong Discord hoặc OBS, đổi thiết bị thu âm thành 'Microphone (NVIDIA Broadcast)'."
      ],
      "pros": [
        "Khử tiếng quạt, tiếng gõ phím và tiếng xe cộ cực sạch",
        "Miễn phí hoàn toàn cho người dùng RTX",
        "Cài 1 lần dùng chung cho mọi app gọi thoại và quay video"
      ],
      "cons": [
        "Yêu cầu card NVIDIA RTX và tiêu tốn khoảng 5–10% tài nguyên GPU khi bật nhiều hiệu ứng"
      ],
      "downloads": 640000
    },
    {
      "id": "elevenlabs",
      "name": "ElevenLabs",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Tạo giọng lồng tiếng AI tự nhiên đa ngôn ngữ để làm video highlight, lore game hoặc cảnh báo stream.",
      "games_or_use": [
        "Video TikTok/Shorts game",
        "Tạo âm thanh donate stream",
        "Kể chuyện cốt truyện game"
      ],
      "url": "https://elevenlabs.io/",
      "affiliate_url": "",
      "rating": 4.7,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Đăng ký tài khoản miễn phí trên elevenlabs.io (có sẵn hạn mức ký tự dùng thử hàng tháng).",
        "Chọn mô hình đa ngôn ngữ (Multilingual v2 / Flash) và thử các giọng đọc phù hợp.",
        "Dán kịch bản ngắn, xuất file MP3 để ghép vào video highlight hoặc cài làm âm báo donate."
      ],
      "pros": [
        "Giọng đọc có ngữ điệu rất thật",
        "Hỗ trợ tiếng Việt khá ổn với các câu ngắn, rõ dấu",
        "Chạy trực tiếp trên trình duyệt"
      ],
      "cons": [
        "Bản Free giới hạn số ký tự mỗi tháng và cần ghi nguồn nếu dùng cho mục đích công khai"
      ],
      "downloads": 290000
    },
    {
      "id": "suno",
      "name": "Suno AI",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Tạo nhạc nền không lời (Lo-fi, Synthwave, Epic) trong 30 giây cho livestream và video gaming.",
      "games_or_use": [
        "Nhạc chờ livestream",
        "Nhạc nền montage game",
        "Nhạc chill Discord"
      ],
      "url": "https://suno.com/",
      "affiliate_url": "",
      "rating": 4.7,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Đăng nhập Suno trên trình duyệt (được tặng credit miễn phí mỗi ngày).",
        "Bật chế độ Custom > Instrumental để tạo nhạc không lời tránh rối giọng bình luận.",
        "Mô tả thể loại như 'energetic electronic phonk for gaming montage' rồi tải file nhạc về dựng clip."
      ],
      "pros": [
        "Tạo nhạc nhanh, chất lượng âm thanh bắt tai",
        "Có credit miễn phí mỗi ngày để thử nghiệm",
        "Rất hợp làm nhạc nền chờ stream hoặc montage"
      ],
      "cons": [
        "Bản miễn phí không cấp quyền thương mại (muốn bật kiếm tiền kênh lớn cần cân nhắc gói trả phí hoặc dùng kho nhạc CC0)"
      ],
      "downloads": 430000
    },
    {
      "id": "discord-krisp-guide",
      "name": "Equalizer APO + RNNoise",
      "category": "design-media",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Lọc tiếng quạt và phím cơ siêu nhẹ cho mọi mic USB/3.5mm mà không cần card RTX.",
      "games_or_use": [
        "Discord",
        "Valorant Voice",
        "Máy không có RTX"
      ],
      "url": "https://github.com/werman/noise-suppression-for-voice",
      "affiliate_url": "",
      "rating": 4.8,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Cài Equalizer APO và chọn đúng micro của bạn trong Configurator.",
        "Tải plugin VST RNNoise từ GitHub chính thức của werman.",
        "Thêm VST Plugin vào Equalizer APO để lọc ồn hệ thống ngay lập tức với ~1% CPU."
      ],
      "pros": [
        "Chạy trên mọi CPU, không đòi hỏi card RTX",
        "Miễn phí mã nguồn mở",
        "Độ trễ cực thấp"
      ],
      "cons": [
        "Cần cài Equalizer APO trước khi gắn plugin"
      ],
      "downloads": 78000
    },
    {
      "id": "borderless-gaming",
      "name": "Borderless Gaming",
      "category": "gaming-entertainment",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Ép mọi game cũ hoặc game không hỗ trợ sang chế độ toàn màn hình không viền để Alt-Tab mượt.",
      "games_or_use": [
        "Game cũ/Indie",
        "Chơi 2 màn hình",
        "Stream OBS Window Capture"
      ],
      "url": "https://github.com/Codeusa/Borderless-Gaming/releases",
      "affiliate_url": "",
      "rating": 4.7,
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29",
      "guide_steps": [
        "Tải bản miễn phí từ mục Releases trên GitHub chính thức của dự án.",
        "Chỉnh game sang chế độ Windowed (Cửa sổ) ở độ phân giải màn hình.",
        "Chọn cửa sổ game trong danh sách bên trái và bấm mũi tên sang Favorites."
      ],
      "pros": [
        "Alt-Tab tức thì không bị đen màn hình",
        "Hoàn toàn miễn phí trên GitHub",
        "Nhẹ, ít tốn RAM"
      ],
      "cons": [
        "Bản trên Steam có tính phí ủng hộ tác giả (nhưng bản GitHub Releases miễn phí)"
      ],
      "downloads": 145000
    },
    {
      "id": "hwinfo64",
      "name": "HWiNFO64",
      "category": "pc-utilities",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Windows"
      ],
      "tagline": "Đọc chính xác mọi cảm biến nhiệt độ CPU, GPU Hotspot, điện áp và tốc độ RAM/SSD.",
      "games_or_use": [
        "Kiểm tra quá nhiệt",
        "Test laptop/PC cũ",
        "Theo dõi xung nhịp"
      ],
      "url": "https://www.hwinfo.com/",
      "rating": 4.9,
      "downloads": 760000,
      "guide_steps": [
        "Tải bản Portable hoặc Installer từ hwinfo.com.",
        "Tick chọn 'Sensors-only' khi mở để xem bảng thông số trực tiếp.",
        "Kiểm tra mục CPU Package và GPU Hot Spot khi chơi game nặng để phát hiện nghẽn nhiệt."
      ],
      "pros": [
        "Thông số chính xác hàng đầu",
        "Có bản Portable không cần cài",
        "Kết nối tốt với RivaTuner"
      ],
      "cons": [
        "Bảng thông số nhiều chữ, hơi ngợp với người mới"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "cpu-z",
      "name": "CPU-Z",
      "category": "pc-utilities",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Windows",
        "Android"
      ],
      "tagline": "Xem nhanh tên CPU, mainboard, tốc độ RAM thực tế và kiểm tra XMP/EXPO đã bật chưa.",
      "games_or_use": [
        "Check cấu hình máy",
        "Kiểm tra bus RAM",
        "Mua bán PC cũ"
      ],
      "url": "https://www.cpuid.com/softwares/cpu-z.html",
      "rating": 4.8,
      "downloads": 1150000,
      "guide_steps": [
        "Tải bản ZIP English từ trang chủ cpuid.com.",
        "Mở tab Memory để xem DRAM Frequency (nhân đôi lên sẽ ra bus RAM thực tế).",
        "Mở tab SPD để kiểm tra từng khe RAM còn trống hay đang chạy Dual Channel."
      ],
      "pros": [
        "Siêu nhẹ chỉ vài MB",
        "Giao diện gọn dễ đọc",
        "Có sẵn bài test benchmark nhanh CPU"
      ],
      "cons": [
        "Không hiển thị nhiệt độ trực tiếp trong game"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "gpu-z",
      "name": "TechPowerUp GPU-Z",
      "category": "pc-utilities",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Windows"
      ],
      "tagline": "Kiểm tra card đồ họa thật/giả, dung lượng VRAM, chuẩn PCIe và nhiệt độ GPU.",
      "games_or_use": [
        "Check VGA cũ",
        "Theo dõi VRAM khi chơi game",
        "Kiểm tra Resizable BAR"
      ],
      "url": "https://www.techpowerup.com/gpuz/",
      "rating": 4.9,
      "downloads": 890000,
      "guide_steps": [
        "Tải và chạy trực tiếp file GPU-Z (chọn chế độ chạy không cần cài).",
        "Xem tab Graphics Card để kiểm tra thông số GPU, Bus Interface và Resizable BAR.",
        "Chuyển sang tab Sensors để xem mức ăn điện và mức ngốn VRAM khi vào game."
      ],
      "pros": [
        "Phát hiện card fake BIOS hiệu quả",
        "Nhẹ, chạy ngay 1 file exe",
        "Ghi log cảm biến dễ dàng"
      ],
      "cons": [
        "Chỉ hỗ trợ Windows"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "crystaldiskinfo",
      "name": "CrystalDiskInfo",
      "category": "pc-utilities",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Kiểm tra sức khỏe ổ cứng SSD/HDD, số giờ chạy và nhiệt độ tránh mất dữ liệu game.",
      "games_or_use": [
        "Check sức khỏe SSD",
        "Kiểm tra ổ cứng cũ",
        "Chẩn đoán game load chậm"
      ],
      "url": "https://crystalmark.info/en/software/crystaldiskinfo/",
      "rating": 4.9,
      "downloads": 940000,
      "guide_steps": [
        "Tải Standard Edition bản ZIP từ crystalmark.info.",
        "Giải nén và mở file DiskInfo64.exe.",
        "Xem ô Health Status (Good là ổn, Caution/Bad cần sao lưu ngay) và nhiệt độ SSD."
      ],
      "pros": [
        "Mã nguồn mở sạch sẽ",
        "Đọc SMART rất chuẩn",
        "Không chạy ngầm tốn tài nguyên"
      ],
      "cons": [
        "Giao diện mặc định hơi cổ điển"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "ddu",
      "name": "Display Driver Uninstaller (DDU)",
      "category": "pc-utilities",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Windows"
      ],
      "tagline": "Gỡ sạch tận gốc driver card màn hình cũ để sửa lỗi tụt FPS, giật khung hình hoặc đổi VGA.",
      "games_or_use": [
        "Đổi từ NVIDIA sang AMD",
        "Sửa lỗi crash driver",
        "Cài mới driver sạch"
      ],
      "url": "https://www.wagnardsoft.com/display-driver-uninstaller-ddu-",
      "rating": 4.9,
      "downloads": 620000,
      "guide_steps": [
        "Tải sẵn bộ cài driver mới về máy trước, sau đó ngắt mạng.",
        "Khởi động Windows vào chế độ Safe Mode và chạy DDU.",
        "Chọn hãng GPU cần gỡ > bấm 'Clean and restart', rồi cài lại driver mới vừa tải."
      ],
      "pros": [
        "Xử lý triệt để lỗi xung đột driver",
        "Miễn phí 100%",
        "Được cộng đồng phần cứng tin dùng"
      ],
      "cons": [
        "Nên chạy trong Safe Mode nên mất thêm 2–3 phút thao tác"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "process-lasso",
      "name": "Process Lasso",
      "category": "pc-utilities",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Windows"
      ],
      "tagline": "Tự động cân bằng CPU, ưu tiên tiến trình game và chặn app nền gây khựng FPS.",
      "games_or_use": [
        "Game ăn nhiều CPU",
        "Tối ưu chip Intel P-Core/E-Core",
        "Chống giật khi vừa game vừa mở Chrome"
      ],
      "url": "https://bitsum.com/",
      "rating": 4.7,
      "downloads": 410000,
      "guide_steps": [
        "Cài Process Lasso và bật tính năng ProBalance mặc định.",
        "Mở game lên, chuột phải vào file .exe của game trong danh sách > Priority Class > High.",
        "Kích hoạt Bitsum Highest Performance profile khi chơi game nếu cần."
      ],
      "pros": [
        "Bản Free dùng lâu dài ổn định",
        "Giảm tình trạng app nền chiếm CPU bất ngờ",
        "Tùy chỉnh CPU Affinity sâu"
      ],
      "cons": [
        "Một số quy tắc tự động nâng cao yêu cầu bản Pro"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "latencymon",
      "name": "LatencyMon",
      "category": "pc-utilities",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Windows"
      ],
      "tagline": "Tìm ra driver hoặc thiết bị nào đang gây khựng hình (stutter) và rè tiếng khi chơi game.",
      "games_or_use": [
        "Sửa lỗi stutter game",
        "Sửa rè âm thanh",
        "Kiểm tra DPC latency"
      ],
      "url": "https://www.resplendence.com/latencymon",
      "rating": 4.7,
      "downloads": 195000,
      "guide_steps": [
        "Tải bản miễn phí cho sử dụng cá nhân từ resplendence.com.",
        "Bấm nút Start (tam giác xanh) và để chạy khoảng 2–5 phút khi mở game/nghe nhạc.",
        "Vào tab Drivers để xem file .sys nào có thời gian xử lý cao bất thường (thường là Wi-Fi hoặc audio driver)."
      ],
      "pros": [
        "Bắt đúng bệnh giật khựng do driver",
        "Hoàn toàn miễn phí cho người dùng cá nhân",
        "Nhẹ máy"
      ],
      "cons": [
        "Cần đọc tên file driver để tự cập nhật đúng mục"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "capframex",
      "name": "CapFrameX",
      "category": "gaming-entertainment",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Đo và phân tích sâu FPS trung bình, 1% Low và biểu đồ frametime khi test setting game.",
      "games_or_use": [
        "Benchmark setting game",
        "So sánh trước/sau tối ưu",
        "Kiểm tra độ mượt 1% Low"
      ],
      "url": "https://www.capframex.com/",
      "rating": 4.8,
      "downloads": 165000,
      "guide_steps": [
        "Cài CapFrameX và mở game cần đo.",
        "Đặt phím tắt Capture (mặc định F11) và thời lượng đo (20–60 giây).",
        "Xem tab Analysis để so sánh 1% Low FPS giữa các mức đồ họa khác nhau."
      ],
      "pros": [
        "Biểu đồ chuyên nghiệp hơn đo FPS thông thường",
        "Miễn phí mã nguồn mở",
        "Hỗ trợ so sánh trực tiếp 2 lần chạy"
      ],
      "cons": [
        "Phù hợp cho người thích test cấu hình hơn người dùng phổ thông"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "special-k",
      "name": "Special K",
      "category": "gaming-entertainment",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Bộ tinh chỉnh đồ họa nâng cao cho game PC offline: sửa lỗi frametime, HDR và giới hạn FPS chuẩn.",
      "games_or_use": [
        "Game PC port kém",
        "Sửa lỗi micro-stutter",
        "Tùy chỉnh HDR"
      ],
      "url": "https://www.special-k.info/",
      "rating": 4.7,
      "downloads": 230000,
      "guide_steps": [
        "Tải Special K Installer (SKIF) từ special-k.info.",
        "Chỉ dùng cho game offline/single-player (không bật với game online có anti-cheat).",
        "Bấm Ctrl + Shift + Backspace trong game để mở menu tinh chỉnh frametime và FPS."
      ],
      "pros": [
        "Cứu mượt nhiều tựa game PC tối ưu kém",
        "Có bộ giới hạn FPS độ trễ cực thấp",
        "Miễn phí hoàn toàn"
      ],
      "cons": [
        "Tuyệt đối không dùng chung với game online có anti-cheat"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "openrgb",
      "name": "OpenRGB",
      "category": "pc-utilities",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "Linux",
        "macOS"
      ],
      "tagline": "Đồng bộ đèn LED bàn phím, chuột, RAM, mainboard của mọi hãng trong 1 app siêu nhẹ.",
      "games_or_use": [
        "Thay thế Armoury Crate/iCUE",
        "Đồng bộ LED đa hãng",
        "Giảm tốn RAM nền"
      ],
      "url": "https://openrgb.org/",
      "rating": 4.7,
      "downloads": 380000,
      "guide_steps": [
        "Tải bản mới nhất từ openrgb.org và giải nén.",
        "Chạy lần đầu với quyền Admin để phần mềm quét thiết bị LED.",
        "Chọn màu/hiệu ứng chung rồi lưu thành Profile để tự áp dụng."
      ],
      "pros": [
        "Thay thế được nhiều phần mềm hãng nặng máy",
        "Miễn phí không quảng cáo",
        "Hỗ trợ hàng trăm thiết bị"
      ],
      "cons": [
        "Một số thiết bị mới ra có thể chưa được hỗ trợ ngay"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "signalrgb",
      "name": "SignalRGB",
      "category": "pc-utilities",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Windows"
      ],
      "tagline": "Đồng bộ hiệu ứng LED RGB theo màn hình game và nhạc từ nhiều hãng gear khác nhau.",
      "games_or_use": [
        "Setup góc gaming",
        "Đồng bộ đèn theo nhạc",
        "Quản lý gear đa hãng"
      ],
      "url": "https://signalrgb.com/",
      "rating": 4.6,
      "downloads": 450000,
      "guide_steps": [
        "Cài SignalRGB và tắt các phần mềm chỉnh LED gốc của từng hãng để tránh xung đột.",
        "Chọn bố cục vị trí bàn phím, chuột, case trong phần Layouts.",
        "Chọn các hiệu ứng miễn phí trong thư viện hoặc đồng bộ theo màu màn hình."
      ],
      "pros": [
        "Hiệu ứng đẹp và đồng bộ mượt giữa nhiều hãng",
        "Có thư viện hiệu ứng miễn phí phong phú",
        "Dễ thiết lập trực quan"
      ],
      "cons": [
        "Tính năng tích hợp sâu theo từng game yêu cầu gói Pro"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "heroic-games-launcher",
      "name": "Heroic Games Launcher",
      "category": "gaming-entertainment",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "Linux",
        "macOS"
      ],
      "tagline": "Launcher thay thế nhẹ nhàng để tải và chơi game từ Epic Games, GOG và Amazon Games.",
      "games_or_use": [
        "Epic Games nhẹ máy",
        "Steam Deck",
        "Quản lý game GOG"
      ],
      "url": "https://heroicgameslauncher.com/",
      "rating": 4.8,
      "downloads": 390000,
      "guide_steps": [
        "Cài Heroic từ heroicgameslauncher.com.",
        "Đăng nhập tài khoản Epic Games hoặc GOG của bạn.",
        "Tải game và thêm shortcut thẳng vào Steam nếu chơi trên Steam Deck."
      ],
      "pros": [
        "Nhẹ hơn Epic Games Launcher gốc đáng kể",
        "Hỗ trợ đa nền tảng cực tốt",
        "Miễn phí mã nguồn mở"
      ],
      "cons": [
        "Một số game cần mở kèm anticheat riêng vẫn yêu cầu thêm bước cấu hình"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "sunshine",
      "name": "Sunshine",
      "category": "pc-utilities",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "Linux",
        "macOS"
      ],
      "tagline": "Biến PC gaming thành server stream game độ trễ cực thấp tới điện thoại, tablet hoặc TV.",
      "games_or_use": [
        "Chơi game PC trên điện thoại",
        "Thay thế NVIDIA GameStream",
        "Remote gaming qua Wi-Fi"
      ],
      "url": "https://app.lizardbyte.dev/Sunshine/",
      "rating": 4.9,
      "downloads": 320000,
      "guide_steps": [
        "Cài Sunshine trên PC đang gắn màn hình/card đồ họa.",
        "Mở giao diện web quản trị tại https://localhost:47990 để tạo tài khoản cục bộ.",
        "Kết hợp với app Moonlight trên điện thoại/TV để ghép nối bằng mã PIN."
      ],
      "pros": [
        "Hỗ trợ cả card NVIDIA, AMD và Intel",
        "Độ trễ cực thấp, hình ảnh sắc nét",
        "Hoàn toàn miễn phí mã nguồn mở"
      ],
      "cons": [
        "Chơi từ xa ngoài mạng nhà cần tự mở port hoặc dùng Tailscale/ZeroTier"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "moonlight",
      "name": "Moonlight",
      "category": "pc-utilities",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux",
        "Mobile"
      ],
      "tagline": "Ứng dụng nhận stream game từ PC (chạy Sunshine) lên điện thoại, laptop yếu hoặc TV 4K 120fps.",
      "games_or_use": [
        "Chơi game AAA trên điện thoại",
        "Nằm giường chơi game PC",
        "Hỗ trợ tay cầm Bluetooth"
      ],
      "url": "https://moonlight-stream.org/",
      "rating": 4.9,
      "downloads": 540000,
      "guide_steps": [
        "Cài Moonlight trên điện thoại, iPad, TV hoặc laptop phụ cùng mạng Wi-Fi.",
        "Chọn PC đang chạy Sunshine và nhập mã PIN hiện trên màn hình.",
        "Chỉnh bitrate và độ phân giải phù hợp mạng Wi-Fi 5GHz rồi vào game."
      ],
      "pros": [
        "Độ trễ thấp hơn nhiều so với các app remote desktop thường",
        "Hỗ trợ tay cầm mượt mà",
        "Miễn phí 100% không giới hạn giờ"
      ],
      "cons": [
        "Cần mạng Wi-Fi 5GHz ổn định hoặc dây LAN để đạt độ trễ tốt nhất"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "parsec",
      "name": "Parsec",
      "category": "pc-utilities",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Windows",
        "macOS",
        "Linux",
        "Android"
      ],
      "tagline": "Chơi co-op cùng bạn bè từ xa qua mạng như ngồi chung 1 máy với độ trễ siêu thấp.",
      "games_or_use": [
        "Co-op game offline cùng bạn",
        "Remote PC làm việc/gaming",
        "Chia sẻ tay cầm ảo"
      ],
      "url": "https://parsec.app/",
      "rating": 4.8,
      "downloads": 680000,
      "guide_steps": [
        "Cả chủ phòng và người chơi cùng cài Parsec và kết bạn tài khoản.",
        "Chủ phòng mở game ở chế độ cửa sổ/không viền và bật quyền chia sẻ Host.",
        "Gửi link mời để bạn bè bấm tham gia và điều khiển tay cầm ảo ngay trên máy họ."
      ],
      "pros": [
        "Chơi game 2 người offline qua mạng rất mượt",
        "Không cần mở port modem phức tạp",
        "Miễn phí cho cá nhân"
      ],
      "cons": [
        "Chất lượng hình ảnh phụ thuộc tốc độ mạng upload của máy chủ phòng"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "microsoft-powertoys",
      "name": "Microsoft PowerToys",
      "category": "dev-tech",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Bộ tiện ích chính chủ Microsoft: chia màn hình, giữ máy thức, đổi phím tắt và dọn file nhanh.",
      "games_or_use": [
        "Quản lý 2 màn hình",
        "Đổi phím tắt chơi game",
        "Giữ màn hình khi tải game lớn"
      ],
      "url": "https://learn.microsoft.com/en-us/windows/powertoys/",
      "rating": 4.9,
      "downloads": 870000,
      "guide_steps": [
        "Cài PowerToys từ Microsoft Store hoặc GitHub chính thức.",
        "Bật tính năng Awake khi treo máy tải game qua đêm để PC không tự ngủ.",
        "Dùng Keyboard Manager nếu muốn remap tạm các phím hay bấm nhầm như Windows/CapsLock."
      ],
      "pros": [
        "Chính chủ Microsoft, an toàn tuyệt đối",
        "Gom hơn 20 tiện ích nhỏ vào 1 app",
        "Miễn phí mã nguồn mở"
      ],
      "cons": [
        "Chỉ hỗ trợ Windows 10/11"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "u-gg",
      "name": "U.GG",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows"
      ],
      "tagline": "Tra cứu tỉ lệ thắng, bảng ngọc, trang bị và khắc chế tướng LMHT/ĐTCL/Valorant nhanh nhất.",
      "games_or_use": [
        "Liên Minh Huyền Thoại",
        "Đấu Trường Chân Lý",
        "Valorant"
      ],
      "url": "https://u.gg/",
      "rating": 4.8,
      "downloads": 790000,
      "guide_steps": [
        "Truy cập u.gg trên trình duyệt (không cần cài app vẫn xem đủ dữ liệu).",
        "Chọn tướng hoặc đội hình ĐTCL để xem build chuẩn theo mức rank hiện tại.",
        "Chọn tab Matchups để biết cách đi đường và chọn phép bổ trợ khắc chế."
      ],
      "pros": [
        "Tốc độ tải web nhanh, bố cục sạch sẽ",
        "Phân tích chi tiết theo từng bậc rank",
        "Cập nhật nhanh ngay đầu bản vá"
      ],
      "cons": [
        "Bản web miễn phí có quảng cáo ở cạnh trang"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "mobalytics",
      "name": "Mobalytics",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows"
      ],
      "tagline": "Phân tích điểm mạnh yếu cá nhân, gợi ý đội hình ĐTCL và build nhân vật Genshin/Diablo.",
      "games_or_use": [
        "LMHT",
        "ĐTCL",
        "Genshin Impact",
        "Diablo IV",
        "Path of Exile"
      ],
      "url": "https://mobalytics.gg/",
      "rating": 4.7,
      "downloads": 510000,
      "guide_steps": [
        "Vào mobalytics.gg và chọn tựa game bạn đang chơi.",
        "Liên kết tài khoản Riot hoặc xem trực tiếp mục Tier List & Builds.",
        "Theo dõi biểu đồ GPI để biết bạn đang yếu ở khâu farm, kiểm soát tầm nhìn hay giao tranh."
      ],
      "pros": [
        "Hỗ trợ cả game MOBA lẫn game nhập vai/cày cuốc",
        "Biểu đồ phân tích trực quan",
        "Đội hình ĐTCL chia theo độ khó dễ chơi"
      ],
      "cons": [
        "Một số phân tích chuyên sâu và overlay cần gói Plus"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "blitz-gg",
      "name": "Blitz.gg",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Windows",
        "macOS"
      ],
      "tagline": "Tự động nhập bảng ngọc, phép bổ trợ, đếm thời gian rừng và soi thông số ngay trong trận.",
      "games_or_use": [
        "Liên Minh Huyền Thoại",
        "ĐTCL",
        "Valorant",
        "Apex Legends"
      ],
      "url": "https://blitz.gg/",
      "rating": 4.6,
      "downloads": 640000,
      "guide_steps": [
        "Tải Blitz từ blitz.gg và mở song song với Riot Client.",
        "Bật tính năng Auto Import Runes nếu muốn tự động cài bảng ngọc khi chọn tướng.",
        "Tắt bớt các overlay không cần thiết trong Settings để tiết kiệm RAM."
      ],
      "pros": [
        "Tự động hóa tốt cho người mới chơi LMHT/ĐTCL",
        "Giao diện hiện đại",
        "Hỗ trợ đa game Riot"
      ],
      "cons": [
        "Chạy nền tốn thêm RAM so với tra cứu trực tiếp trên web"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "porofessor",
      "name": "Porofessor.gg",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows"
      ],
      "tagline": "Soi phong độ đồng đội và đối thủ trước trận LMHT: chuỗi thắng, tướng tủ, thói quen đi rừng.",
      "games_or_use": [
        "Liên Minh Huyền Thoại",
        "Check thông tin Live Game",
        "Leo rank đơn/đôi"
      ],
      "url": "https://porofessor.gg/",
      "rating": 4.8,
      "downloads": 470000,
      "guide_steps": [
        "Mở porofessor.gg và chọn server VN2.",
        "Gõ tên Riot ID của bạn khi đang ở màn hình tải trận.",
        "Đọc các tag cảnh báo (ví dụ: 'Hay gank sớm', 'Ít cắm mắt') để điều chỉnh lối chơi."
      ],
      "pros": [
        "Tag nhận diện lối chơi ngắn gọn, dễ hiểu",
        "Dùng thẳng trên web rất nhẹ",
        "Cập nhật thông số trận đang đánh nhanh"
      ],
      "cons": [
        "Chỉ tập trung cho Liên Minh Huyền Thoại"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "leetify",
      "name": "Leetify",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Huấn luyện viên AI phân tích demo CS2: chấm điểm aim, ném bom, vị trí và tạo clip highlight.",
      "games_or_use": [
        "Counter-Strike 2",
        "FACEIT CS2",
        "Phân tích lỗi bắn trượt"
      ],
      "url": "https://leetify.com/",
      "rating": 4.9,
      "downloads": 360000,
      "guide_steps": [
        "Đăng nhập leetify.com bằng tài khoản Steam.",
        "Làm theo hướng dẫn cấp mã Match History Authentication của CS2 (không cần cài phần mềm).",
        "Sau mỗi trận, vào xem điểm Aim, Utility và các pha xử lý nổi bật."
      ],
      "pros": [
        "Phân tích cực sâu từng kỹ năng CS2 (counter-strafe, flash hiệu quả)",
        "Không cần cài app nặng máy",
        "Miễn phí nhiều tính năng lõi"
      ],
      "cons": [
        "Chủ yếu dành cho Counter-Strike 2"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "liquipedia",
      "name": "Liquipedia",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Bách khoa toàn thư Esports số 1: lịch thi đấu, kết quả, chuyển nhượng và setting của pro player.",
      "games_or_use": [
        "Valorant",
        "CS2",
        "LMHT",
        "Dota 2",
        "Liên Quân / Mobile Legends"
      ],
      "url": "https://liquipedia.net/",
      "rating": 4.9,
      "downloads": 820000,
      "guide_steps": [
        "Truy cập liquipedia.net và chọn tựa game Esports bạn theo dõi.",
        "Vào mục Tournaments để xem nhánh đấu, giờ thi đấu quy đổi theo giờ Việt Nam.",
        "Tìm tên tuyển thủ yêu thích để xem đội hình, lịch sử giải và cấu hình chuột/crosshair."
      ],
      "pros": [
        "Thông tin chính xác, cập nhật từng phút khi có giải",
        "Bao phủ gần như mọi bộ môn Esports",
        "Không quảng cáo pop-up"
      ],
      "cons": [
        "Giao diện dạng wiki thiên về chữ và bảng số liệu"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "faceit",
      "name": "FACEIT",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows"
      ],
      "tagline": "Nền tảng thi đấu rank cạnh tranh cho CS2/Dota 2 với anti-cheat riêng và hệ thống giải cộng đồng.",
      "games_or_use": [
        "Counter-Strike 2",
        "Leo rank nghiêm túc",
        "Tham gia giải đấu cộng đồng"
      ],
      "url": "https://www.faceit.com/",
      "rating": 4.6,
      "downloads": 910000,
      "guide_steps": [
        "Tạo tài khoản FACEIT miễn phí và liên kết với Steam.",
        "Tải và bật FACEIT Anti-Cheat trước khi tìm trận.",
        "Chọn khu vực máy chủ châu Á (SEA) và tìm trận như bình thường."
      ],
      "pros": [
        "Giảm hẳn tình trạng hack/cheat so với matchmaking thường",
        "Trình độ cạnh tranh cao giúp lên tay nhanh",
        "Chơi miễn phí không cần mua gói"
      ],
      "cons": [
        "Mức kỹ năng mặt bằng chung khá cao, dễ ngợp với người mới tập bắn"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "vlr-gg",
      "name": "VLR.gg",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Cập nhật trực tiếp giải đấu Valorant VCT, thống kê ACS/KAST từng tuyển thủ và đội hình.",
      "games_or_use": [
        "Valorant Esports",
        "Xem thông số VCT",
        "Soi meta đặc vụ giải đấu"
      ],
      "url": "https://www.vlr.gg/",
      "rating": 4.9,
      "downloads": 310000,
      "guide_steps": [
        "Vào vlr.gg để xem lịch các trận VCT Pacific / Masters / Champions đang diễn ra.",
        "Bấm vào từng trận để xem bảng điểm, tỉ lệ chọn đặc vụ theo từng map.",
        "Xem mục Stats để lọc meta đặc vụ hiệu quả nhất ở các giải chuyên nghiệp."
      ],
      "pros": [
        "Tải trang siêu nhanh, nhẹ",
        "Số liệu giải Valorant chi tiết nhất",
        "Cập nhật tỉ số trực tiếp theo từng round"
      ],
      "cons": [
        "Chỉ phục vụ mảng Valorant Esports"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "dotabuff",
      "name": "Dotabuff",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Thống kê Dota 2 lâu đời nhất: meta tướng, cách lên đồ, tỉ lệ thắng và lịch sử trận đấu.",
      "games_or_use": [
        "Dota 2",
        "Tra cứu build đồ",
        "Soi khắc chế tướng"
      ],
      "url": "https://www.dotabuff.com/",
      "rating": 4.8,
      "downloads": 530000,
      "guide_steps": [
        "Trong game Dota 2, bật tùy chọn 'Expose Public Match Data' trong Settings.",
        "Đăng nhập dotabuff.com bằng Steam để đồng bộ lịch sử trận.",
        "Vào mục Heroes > Meta để xem tướng mạnh theo từng bậc rank."
      ],
      "pros": [
        "Kho dữ liệu Dota 2 khổng lồ",
        "Xem được cách lên đồ của top player theo từng phút",
        "Chạy trực tiếp trên web"
      ],
      "cons": [
        "Một số phân tích chuyên sâu yêu cầu gói Plus"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "opendota",
      "name": "OpenDota",
      "category": "gaming-entertainment",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Web"
      ],
      "tagline": "Nền tảng phân tích replay Dota 2 miễn phí 100%, mở khóa mọi chỉ số farm, ward và giao tranh.",
      "games_or_use": [
        "Dota 2",
        "Phân tích replay miễn phí",
        "Kiểm tra MMR ước tính"
      ],
      "url": "https://www.opendota.com/",
      "rating": 4.9,
      "downloads": 275000,
      "guide_steps": [
        "Đăng nhập opendota.com bằng Steam (nhớ bật chia sẻ dữ liệu trận trong Dota 2).",
        "Chọn trận đấu vừa chơi và bấm nút 'Parse Replay' để hệ thống đọc dữ liệu chi tiết.",
        "Xem bản đồ cắm mắt, biểu đồ vàng/kinh nghiệm và hiệu quả đi đường."
      ],
      "pros": [
        "Miễn phí mọi tính năng phân tích chuyên sâu",
        "Mã nguồn mở minh bạch",
        "Không có tường thu phí"
      ],
      "cons": [
        "Phải chờ vài chục giây khi yêu cầu Parse Replay trận mới"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "metatft",
      "name": "MetaTFT",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows"
      ],
      "tagline": "Cập nhật nhanh nhất đội hình mạnh, tỉ lệ vào top 4, lõi nâng cấp và xếp bài Đấu Trường Chân Lý.",
      "games_or_use": [
        "Đấu Trường Chân Lý (TFT)",
        "Check tỉ lệ thắng lõi công nghệ",
        "Leo rank ĐTCL"
      ],
      "url": "https://www.metatft.com/",
      "rating": 4.9,
      "downloads": 460000,
      "guide_steps": [
        "Mở metatft.com/comps trên điện thoại hoặc màn hình phụ khi chơi ĐTCL.",
        "Xem bảng xếp hạng đội hình S/A tier kèm tỉ lệ Top 4 và tỉ lệ Top 1.",
        "Dùng mục Augments để tra xem lõi nâng cấp đang chọn có tỉ lệ thắng cao không."
      ],
      "pros": [
        "Dữ liệu thống kê chuẩn xác theo từng mùa ĐTCL",
        "Có bộ mô phỏng xếp đội hình rất tiện",
        "Dùng trên web hoàn toàn miễn phí"
      ],
      "cons": [
        "App overlay trên Windows đi kèm Overwolf hơi nặng với máy yếu"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "tactics-tools",
      "name": "Tactics.tools",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Tra cứu lịch sử đấu ĐTCL server VN, xem chỉ số đồ chuẩn cho từng tướng và công cụ Team Planner.",
      "games_or_use": [
        "Đấu Trường Chân Lý",
        "Soi profile người chơi VN2",
        "Kiểm tra đồ chuẩn theo tướng"
      ],
      "url": "https://tactics.tools/",
      "rating": 4.8,
      "downloads": 390000,
      "guide_steps": [
        "Truy cập tactics.tools và chọn máy chủ VN2.",
        "Nhập Riot ID để xem đánh giá điểm mạnh/yếu trong các trận ĐTCL gần nhất.",
        "Dùng mục Units để xem 3 món đồ có tỉ lệ thắng cao nhất cho chủ lực."
      ],
      "pros": [
        "Giao diện web tối giản, tải nhanh trên cả điện thoại",
        "Hỗ trợ tốt server Việt Nam",
        "Không cần cài đặt"
      ],
      "cons": [
        "Một số bộ lọc dữ liệu nâng cao giới hạn ở bản supporter"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "steamdb",
      "name": "SteamDB",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Kiểm tra lịch sử giá game Steam (tránh mua hớ), số người đang chơi và thông tin cập nhật ngầm.",
      "games_or_use": [
        "Canh sale Steam",
        "Xem lượng người chơi thực",
        "Săn game miễn phí/giảm sâu"
      ],
      "url": "https://steamdb.info/",
      "rating": 4.9,
      "downloads": 920000,
      "guide_steps": [
        "Tìm tên game trên steamdb.info.",
        "Kéo xuống mục Price History và chọn vùng tiền tệ VND để xem giá thấp nhất lịch sử.",
        "Xem tab Charts để biết game còn đông người chơi hay không trước khi mua."
      ],
      "pros": [
        "Biết ngay game đã chạm đáy giá chưa",
        "Có mục Free Promotions tổng hợp game đang tặng miễn phí",
        "Cực kỳ uy tín trong cộng đồng Steam"
      ],
      "cons": [
        "Chỉ là web tra cứu dữ liệu, không bán trực tiếp"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "isthereanydeal",
      "name": "IsThereAnyDeal",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "So sánh giá game bản quyền hợp pháp giữa Steam, Epic, Humble, Fanatical và báo email khi giảm giá.",
      "games_or_use": [
        "Săn key game bản quyền",
        "Theo dõi bundle game",
        "Đồng bộ Steam Wishlist"
      ],
      "url": "https://isthereanydeal.com/",
      "rating": 4.8,
      "downloads": 340000,
      "guide_steps": [
        "Tạo tài khoản hoặc đồng bộ Steam Wishlist vào isthereanydeal.com.",
        "Đặt mức giá mục tiêu (Waitlist) bạn muốn mua cho từng game.",
        "Hệ thống chỉ liệt kê các cửa hàng bán key chính hãng, tránh rủi ro bị thu hồi key."
      ],
      "pros": [
        "Chỉ tổng hợp store ủy quyền chính thức (không bán key lậu)",
        "Cảnh báo giá tự động qua email",
        "Theo dõi được cả các gói Bundle"
      ],
      "cons": [
        "Giá hiển thị chủ yếu theo USD/EUR nên cần quy đổi khi so với giá trợ giá vùng VN trên Steam"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "gg-deals",
      "name": "GG.deals",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Tổng hợp deal game giảm giá sâu, game tặng miễn phí hàng tuần và cảnh báo lịch sử giá.",
      "games_or_use": [
        "Săn game free Epic/Steam",
        "So sánh giá game PC",
        "Tìm game sale dưới 100k"
      ],
      "url": "https://gg.deals/",
      "rating": 4.8,
      "downloads": 480000,
      "guide_steps": [
        "Truy cập gg.deals và vào mục News / Freebies để xem danh sách game đang phát miễn phí.",
        "Tìm tên game và xem mục Historical Low để biết giá giảm sâu nhất từng có.",
        "Ưu tiên chọn mua ở cột 'Official Stores' để an toàn tài khoản."
      ],
      "pros": [
        "Giao diện rất đẹp, lọc game theo giá và thể loại dễ dàng",
        "Tách riêng rõ ràng Store chính hãng và Keyshop",
        "Cập nhật deal cực nhanh"
      ],
      "cons": [
        "Nên cẩn thận tránh mục Keyshops nếu không muốn rủi ro nguồn key"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "howlongtobeat",
      "name": "HowLongToBeat",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Xem trước cần bao nhiêu giờ để phá đảo cốt truyện chính hoặc cày 100% một tựa game.",
      "games_or_use": [
        "Chọn game hợp quỹ thời gian",
        "Quản lý backlog game",
        "So sánh độ dài RPG"
      ],
      "url": "https://howlongtobeat.com/",
      "rating": 4.9,
      "downloads": 590000,
      "guide_steps": [
        "Gõ tên tựa game vào ô tìm kiếm trên howlongtobeat.com.",
        "Xem 3 mốc thời gian: Main Story (chơi cốt truyện), Main + Sides, và Completionist.",
        "Tạo tài khoản miễn phí nếu muốn lưu danh sách game đang chơi và đã phá đảo."
      ],
      "pros": [
        "Số liệu tổng hợp từ hàng chục nghìn người chơi thật",
        "Giúp tránh mua nhầm game quá dài hoặc quá ngắn so với kỳ vọng",
        "Hoàn toàn miễn phí"
      ],
      "cons": [
        "Giao diện chỉ có tiếng Anh"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "pcgamingwiki",
      "name": "PCGamingWiki",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Kho giải pháp sửa lỗi crash, mở khóa FPS, chỉnh FOV và vị trí file save cho hàng nghìn game PC.",
      "games_or_use": [
        "Sửa lỗi game cũ không chạy trên Win 11",
        "Tìm thư mục file save",
        "Mở khóa 60fps/Ultrawide"
      ],
      "url": "https://www.pcgamingwiki.com/",
      "rating": 4.9,
      "downloads": 610000,
      "guide_steps": [
        "Tìm tên game PC bạn đang gặp lỗi trên pcgamingwiki.com.",
        "Xem mục 'Issues fixed' hoặc 'Essential improvements' để tải bản vá cộng đồng an toàn.",
        "Kiểm tra mục 'Game data' để biết chính xác đường dẫn sao lưu file save."
      ],
      "pros": [
        "Cứu cánh số 1 khi chơi game PC cũ hoặc game port lỗi",
        "Thông tin chuẩn xác, có trích nguồn rõ ràng",
        "Không quảng cáo rác"
      ],
      "cons": [
        "Chủ yếu bằng tiếng Anh kỹ thuật ngắn gọn"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "curseforge",
      "name": "CurseForge",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Kho mod và modpack khổng lồ cho Minecraft, World of Warcraft, Sims 4 và ARK với app quản lý 1 click.",
      "games_or_use": [
        "Minecraft Modpacks",
        "The Sims 4 CC/Mods",
        "World of Warcraft Addons"
      ],
      "url": "https://www.curseforge.com/",
      "rating": 4.7,
      "downloads": 1350000,
      "guide_steps": [
        "Truy cập curseforge.com hoặc tải bản CurseForge Standalone (không cần cài kèm Overwolf nếu muốn nhẹ).",
        "Chọn tựa game và duyệt mod theo lượt tải hoặc phiên bản game.",
        "Bấm Install để tự động tải đúng phiên bản mod và các file thư viện đi kèm."
      ],
      "pros": [
        "Kho modpack Minecraft lớn nhất thế giới",
        "Tự động tải dependency tránh lỗi thiếu file",
        "Hỗ trợ nhiều game nổi tiếng"
      ],
      "cons": [
        "Nên chọn bản Standalone để tránh cài kèm app phụ nặng máy"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "thunderstore",
      "name": "Thunderstore",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web",
        "Windows",
        "Linux"
      ],
      "tagline": "Kho mod chuẩn cho các game co-op hot như Lethal Company, Risk of Rain 2, Valheim và Content Warning.",
      "games_or_use": [
        "Lethal Company",
        "Valheim",
        "Risk of Rain 2",
        "R.E.P.O / Co-op Indie"
      ],
      "url": "https://thunderstore.io/",
      "rating": 4.8,
      "downloads": 490000,
      "guide_steps": [
        "Cài trình quản lý mã nguồn mở r2modman (hoặc dùng trực tiếp từ thunderstore.io).",
        "Chọn game cần mod, tạo Profile mới và tìm mod muốn cài.",
        "Bấm nút 'Export profile as code' để gửi mã cho cả nhóm bạn bè đồng bộ y hệt bộ mod chỉ trong 10 giây."
      ],
      "pros": [
        "Chia sẻ cả gói mod cho bạn bè bằng 1 đoạn mã code cực tiện",
        "Dùng với r2modman rất nhẹ và sạch",
        "Miễn phí hoàn toàn"
      ],
      "cons": [
        "Chủ yếu hỗ trợ các game Unity/co-op phổ biến"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "mod-organizer-2",
      "name": "Mod Organizer 2 (MO2)",
      "category": "gaming-entertainment",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Trình quản lý mod chuyên nghiệp dùng hệ thống thư mục ảo — cài hàng trăm mod mà không làm bẩn thư mục game gốc.",
      "games_or_use": [
        "Skyrim SE",
        "Fallout 4",
        "Starfield",
        "Cyberpunk 2077"
      ],
      "url": "https://www.modorganizer.org/",
      "rating": 4.9,
      "downloads": 420000,
      "guide_steps": [
        "Tải và cài MO2, chọn đường dẫn tới thư mục game Bethesda/RPG của bạn.",
        "Liên kết tài khoản Nexus Mods trong Settings để tải mod trực tiếp vào MO2.",
        "Sắp xếp thứ tự load order ở cột bên phải và bấm Run để vào game."
      ],
      "pros": [
        "Không ghi đè file gốc của game nên cực dễ gỡ hoặc sửa lỗi",
        "Tạo nhiều bộ mod (Profile) riêng biệt",
        "Chuẩn mực của cộng đồng modder nặng đô"
      ],
      "cons": [
        "Mất khoảng 20 phút làm quen ban đầu so với Vortex"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "reshade",
      "name": "ReShade",
      "category": "gaming-entertainment",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Bộ lọc hậu kỳ giúp tăng độ nét, cân chỉnh màu sắc, ánh sáng rực rỡ hơn cho hầu hết mọi game PC.",
      "games_or_use": [
        "Làm đẹp đồ họa game cũ",
        "Chụp ảnh game (Virtual Photography)",
        "Tăng độ nét nhẹ"
      ],
      "url": "https://reshade.me/",
      "rating": 4.8,
      "downloads": 720000,
      "guide_steps": [
        "Tải ReShade từ reshade.me (chọn bản thường cho game offline).",
        "Chọn file .exe của game và API đồ họa (DirectX 10/11/12 hoặc Vulkan).",
        "Vào game bấm phím Home để bật/tắt các hiệu ứng như Clarity, LumaSharpen hoặc Curves."
      ],
      "pros": [
        "Thay đổi rõ rệt màu sắc game cũ mà ít tốn FPS nếu chọn shader nhẹ",
        "Miễn phí mã nguồn mở",
        "Tải được hàng nghìn preset từ cộng đồng"
      ],
      "cons": [
        "Không nên cài bản có tính năng depth buffer mở vào game online có anti-cheat"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "fabric",
      "name": "Fabric Loader",
      "category": "gaming-entertainment",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Nền tảng chạy mod Minecraft siêu nhẹ, cập nhật ngay khi Minecraft ra phiên bản mới và chuyên cho tối ưu FPS.",
      "games_or_use": [
        "Minecraft Java",
        "Chạy mod Sodium/Iris tăng FPS",
        "Server Minecraft nhẹ"
      ],
      "url": "https://fabricmc.net/",
      "rating": 4.9,
      "downloads": 880000,
      "guide_steps": [
        "Tải Fabric Installer từ fabricmc.net và chọn đúng phiên bản Minecraft muốn chơi.",
        "Cài đặt để tạo profile Fabric trong Launcher.",
        "Tải thêm Fabric API cùng các mod tối ưu như Sodium bỏ vào thư mục mods."
      ],
      "pros": [
        "Khởi động game cực nhanh, nhẹ hơn Forge truyền thống",
        "Cập nhật rất nhanh theo mỗi bản Minecraft mới",
        "Tương thích hệ sinh thái mod tăng FPS tốt nhất"
      ],
      "cons": [
        "Không chạy chung trực tiếp được với mod viết riêng cho Forge/NeoForge"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "neoforge",
      "name": "NeoForge",
      "category": "gaming-entertainment",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Mod loader thế hệ mới kế thừa Forge cho Minecraft 1.20+, tối ưu hiệu năng cho các modpack lớn.",
      "games_or_use": [
        "Minecraft Java 1.20.4+",
        "Modpack kỹ thuật/phiêu lưu",
        "Server mod lớn"
      ],
      "url": "https://neoforged.net/",
      "rating": 4.8,
      "downloads": 350000,
      "guide_steps": [
        "Tải Installer phù hợp phiên bản Minecraft từ neoforged.net.",
        "Chạy file cài đặt vào thư mục .minecraft (hoặc dùng qua Prism Launcher/Modrinth App).",
        "Bỏ các file mod định dạng NeoForge (.jar) vào thư mục mods."
      ],
      "pros": [
        "Được phần lớn tác giả mod lớn chuyển sang từ 1.20.4+",
        "Tối ưu tốt hơn Forge cũ",
        "Mã nguồn mở hoàn toàn"
      ],
      "cons": [
        "Các mod Minecraft bản cũ 1.12/1.16 vẫn cần dùng Forge cũ"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "prismlauncher",
      "name": "Prism Launcher",
      "category": "gaming-entertainment",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Launcher Minecraft mã nguồn mở cực nhẹ: tách riêng từng bộ mod, tải trực tiếp từ Modrinth & CurseForge.",
      "games_or_use": [
        "Minecraft Java bản quyền",
        "Quản lý nhiều phiên bản modpack",
        "Steam Deck"
      ],
      "url": "https://prismlauncher.org/",
      "rating": 4.9,
      "downloads": 640000,
      "guide_steps": [
        "Cài Prism Launcher và đăng nhập tài khoản Microsoft đã mua Minecraft.",
        "Bấm Add Instance để tạo riêng từng thế giới (VD: 1 bản Vanilla tăng FPS, 1 bản Modpack).",
        "Bấm Edit > Mods > Download mods để tải thẳng mod từ Modrinth/CurseForge bên trong app."
      ],
      "pros": [
        "Không lo xung đột file giữa các phiên bản Minecraft",
        "Siêu nhẹ, không quảng cáo",
        "Tự tìm phiên bản Java phù hợp"
      ],
      "cons": [
        "Yêu cầu tài khoản Microsoft sở hữu Minecraft bản quyền"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "lunar-client",
      "name": "Lunar Client",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Client tối ưu sẵn cho Minecraft PvP và chơi cùng bạn bè miễn phí, tích hợp hàng loạt mod HUD tiện lợi.",
      "games_or_use": [
        "Minecraft PvP / BedWars",
        "Tăng FPS Minecraft nhanh",
        "Chơi co-op không cần mở port"
      ],
      "url": "https://www.lunarclient.com/",
      "rating": 4.7,
      "downloads": 950000,
      "guide_steps": [
        "Tải và cài Lunar Client từ lunarclient.com.",
        "Chọn phiên bản Minecraft (có hỗ trợ sẵn Fabric/OptiFine) và bấm Launch.",
        "Bấm Shift phải trong game để bật/tắt các mod như ToggleSprint, Keystrokes, Waypoints."
      ],
      "pros": [
        "Cài 1 lần có ngay bộ tăng FPS và mod tiện ích",
        "Có tính năng Hosted World chơi chung với bạn bè dễ dàng",
        "Giao diện đẹp"
      ],
      "cons": [
        "Các vật phẩm trang trí nhân vật (cosmetics) trong store phải mua riêng"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "gamebanana",
      "name": "GameBanana",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Kho mod skin, map, âm thanh và tùy biến giao diện cực lớn cho các game đối kháng, indie và bắn súng.",
      "games_or_use": [
        "Friday Night Funkin",
        "Smash Bros / Street Fighter",
        "Team Fortress 2",
        "Sonic / Indie Games"
      ],
      "url": "https://gamebanana.com/",
      "rating": 4.7,
      "downloads": 570000,
      "guide_steps": [
        "Chọn tựa game trên gamebanana.com.",
        "Lọc theo mục Skins, Maps hoặc UI Mods và đọc kỹ hướng dẫn cài trong bài đăng.",
        "Chỉ tải các bản mod có nhiều lượt đánh giá tích cực và bình luận kiểm chứng."
      ],
      "pros": [
        "Rất nhiều mod sáng tạo cho game indie và đối kháng",
        "Miễn phí tải không giới hạn tốc độ gắt",
        "Có cộng đồng tác giả hoạt động sôi nổi"
      ],
      "cons": [
        "Không nên dùng mod thay đổi file trong game online có anti-cheat"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "moddb",
      "name": "ModDB",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Kho lưu trữ lâu đời các bản mod đại tu (total conversion) huyền thoại cho game PC kinh điển.",
      "games_or_use": [
        "S.T.A.L.K.E.R. Anomaly",
        "Half-Life 2",
        "Mount & Blade",
        "Command & Conquer"
      ],
      "url": "https://www.moddb.com/",
      "rating": 4.8,
      "downloads": 660000,
      "guide_steps": [
        "Tìm tên game kinh điển trên moddb.com và vào tab Mods.",
        "Sắp xếp theo 'Popular Today' hoặc 'Top All Time' để chọn bản mod chất lượng.",
        "Đọc kỹ mục Installation trước khi giải nén vào thư mục game."
      ],
      "pros": [
        "Chứa nhiều bản mod độc lập miễn phí hay ngang game mới",
        "Không giới hạn dung lượng file lớn",
        "Uy tín hơn 20 năm trong giới modder"
      ],
      "cons": [
        "Giao diện web hơi nhiều thông tin, cần đọc kỹ phần hướng dẫn cài thủ công"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "itch-io",
      "name": "itch.io",
      "category": "gaming-entertainment",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Kho hàng trăm nghìn game indie miễn phí, công cụ làm game và tài nguyên pixel art/âm thanh cho creator.",
      "games_or_use": [
        "Chơi game indie miễn phí",
        "Tìm game kinh dị ngắn làm clip",
        "Tài nguyên làm game"
      ],
      "url": "https://itch.io/",
      "rating": 4.9,
      "downloads": 1100000,
      "guide_steps": [
        "Vào itch.io và lọc mục Games > Free (hoặc Browser games để chơi ngay trên web).",
        "Tìm các game từ các cuộc thi Game Jam (rất nhiều ý tưởng độc lạ để quay video YouTube/TikTok).",
        "Hoặc vào mục Game Assets > Free để tải sprite/font chữ cho dự án cá nhân."
      ],
      "pros": [
        "Nguồn nội dung vô tận cho YouTuber/Streamer game indie",
        "Nhiều game chơi thẳng trên trình duyệt không cần cài",
        "Cộng đồng cực sáng tạo"
      ],
      "cons": [
        "Chất lượng game không đồng đều, cần xem xếp hạng và bình luận trước"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "kenney-assets",
      "name": "Kenney Assets",
      "category": "design-media",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Hàng chục nghìn tài nguyên 2D, 3D, UI icon và âm thanh game chuẩn CC0 — dùng thương mại miễn phí hoàn toàn.",
      "games_or_use": [
        "Làm game indie",
        "Icon giao diện video/stream",
        "Tạo thumbnail game"
      ],
      "url": "https://kenney.nl/assets",
      "rating": 4.9,
      "downloads": 380000,
      "guide_steps": [
        "Truy cập kenney.nl/assets.",
        "Lọc theo loại 2D, 3D, Audio hoặc UI Pack (ví dụ Game Icons, Input Prompts phím bấm).",
        "Bấm Download trực tiếp — mọi gói miễn phí đều theo giấy phép CC0 không cần ghi nguồn vẫn hợp lệ."
      ],
      "pros": [
        "Giấy phép CC0 dùng tự do cho cả video kiếm tiền và game thương mại",
        "Gói Input Prompts có sẵn icon nút Xbox/PS/Bàn phím cực đẹp cho video hướng dẫn",
        "Không cần đăng ký tài khoản"
      ],
      "cons": [
        "Phong cách đồ họa đồng bộ theo kiểu clean/low-poly"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "freesound",
      "name": "Freesound",
      "category": "design-media",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Kho hiệu ứng âm thanh (SFX) khổng lồ: tiếng nổ, tiếng click, tiếng bước chân, tiếng meme để dựng video game.",
      "games_or_use": [
        "Dựng video TikTok/YouTube",
        "Âm thanh thông báo stream",
        "Làm game"
      ],
      "url": "https://freesound.org/",
      "rating": 4.8,
      "downloads": 510000,
      "guide_steps": [
        "Tạo tài khoản miễn phí trên freesound.org để tải file gốc WAV/MP3.",
        "Tìm từ khóa tiếng Anh (VD: 'whoosh', 'button click', 'sword slash') và lọc bên phải theo License > Creative Commons 0.",
        "Nghe thử trực tiếp trên web rồi tải về bỏ vào phần mềm dựng video."
      ],
      "pros": [
        "Kho SFX chân thực cực kỳ phong phú",
        "Lọc được bản quyền CC0 dùng thoải mái không lo gậy bản quyền",
        "Tải file chất lượng cao không bị nén"
      ],
      "cons": [
        "Cần đăng nhập tài khoản miễn phí mới bấm nút tải được"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "opengameart",
      "name": "OpenGameArt",
      "category": "design-media",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Thư viện nhạc nền, hiệu ứng âm thanh, texture và sprite mã nguồn mở cho làm game & edit video.",
      "games_or_use": [
        "Nhạc nền video retro",
        "Sprite làm game 2D",
        "Texture thiết kế"
      ],
      "url": "https://opengameart.org/",
      "rating": 4.6,
      "downloads": 240000,
      "guide_steps": [
        "Vào opengameart.org và chọn mục Browse > Music hoặc Sound Effects.",
        "Kiểm tra mục License của từng bài (chọn CC0 hoặc CC-BY 3.0/4.0).",
        "Tải về và ghi tên tác giả ở mô tả video nếu bài dùng giấy phép CC-BY."
      ],
      "pros": [
        "Nhiều nhạc 8-bit/RPG rất hợp làm nền video gaming",
        "Rõ ràng về mặt bản quyền",
        "Miễn phí 100%"
      ],
      "cons": [
        "Giao diện web cổ điển, cần tự nghe lọc để tìm bài ưng ý"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "blockbench",
      "name": "Blockbench",
      "category": "design-media",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Công cụ vẽ mô hình 3D khối vuông & tạo animation cực dễ cho mod Minecraft hoặc thumbnail YouTube.",
      "games_or_use": [
        "Làm model Minecraft",
        "Tạo thumbnail 3D Minecraft",
        "Làm game Low-poly"
      ],
      "url": "https://www.blockbench.net/",
      "rating": 4.9,
      "downloads": 430000,
      "guide_steps": [
        "Mở thẳng bản Web App tại web.blockbench.net hoặc tải bản cài đặt.",
        "Chọn định dạng Minecraft Skin, Bedrock Entity hoặc Generic Model.",
        "Vẽ texture trực tiếp lên khối 3D và xuất ra ảnh PNG hoặc file mô hình."
      ],
      "pros": [
        "Chạy ngay trên trình duyệt không cần máy mạnh",
        "Dễ học hơn Blender rất nhiều cho đồ họa khối vuông",
        "Hoàn toàn miễn phí"
      ],
      "cons": [
        "Chuyên cho phong cách khối vuông / low-poly, không hợp mô hình tả thực"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "minecraft-chunkbase",
      "name": "Chunk Base",
      "category": "gaming-entertainment",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Nhập mã Seed Minecraft để soi ngay vị trí làng, đền, Ancient City, slime chunk và pháo đài Nether.",
      "games_or_use": [
        "Minecraft Java & Bedrock",
        "Tìm Biome hiếm",
        "Chơi Sinh tồn đỡ lạc"
      ],
      "url": "https://www.chunkbase.com/",
      "rating": 4.8,
      "downloads": 780000,
      "guide_steps": [
        "Gõ lệnh /seed trong Minecraft để lấy dãy số hạt giống thế giới.",
        "Vào chunkbase.com/apps/seed-map, dán mã Seed và chọn đúng phiên bản (Java/Bedrock).",
        "Bật/tắt các biểu tượng công trình cần tìm và xem tọa độ X, Z."
      ],
      "pros": [
        "Cực kỳ hữu ích cho người chơi sinh tồn không muốn bay tìm vô vọng",
        "Hỗ trợ cả Java lẫn Bedrock/PE",
        "Chạy trực tiếp trên web"
      ],
      "cons": [
        "Dùng nhiều quá có thể làm giảm cảm giác tự khám phá của game"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "wabbajack",
      "name": "Wabbajack",
      "category": "gaming-entertainment",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Tự động tải và cài đặt trọn bộ hàng trăm mod game RPG đã được tinh chỉnh sẵn mà không xung đột.",
      "games_or_use": [
        "Skyrim Modlists",
        "Fallout 4",
        "Cyberpunk 2077"
      ],
      "url": "https://www.wabbajack.org/",
      "rating": 4.8,
      "downloads": 210000,
      "guide_steps": [
        "Tải Wabbajack từ wabbajack.org và cài đặt vào một thư mục riêng.",
        "Chọn bộ Modlist bạn thích trong Gallery (kiểm tra dung lượng ổ SSD trống yêu cầu).",
        "Đăng nhập Nexus Mods và để công cụ tự tải, giải nén và thiết lập toàn bộ."
      ],
      "pros": [
        "Không mất cả tuần tự cài và sửa lỗi xung đột hàng trăm mod",
        "Các bộ modlist đã được test độ ổn định kỹ",
        "Miễn phí"
      ],
      "cons": [
        "Nếu dùng tài khoản Nexus miễn phí bạn phải bấm xác nhận tải từng mod thủ công"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "streamlabs",
      "name": "Streamlabs Desktop",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Windows",
        "macOS"
      ],
      "tagline": "Phần mềm livestream tích hợp sẵn khung cảnh, khung chat và thông báo donate cho người mới.",
      "games_or_use": [
        "Livestream YouTube/Twitch/TikTok",
        "Cài nhanh cảnh chờ stream",
        "Tích hợp alert"
      ],
      "url": "https://streamlabs.com/",
      "rating": 4.5,
      "downloads": 840000,
      "guide_steps": [
        "Tải bản miễn phí từ streamlabs.com và đăng nhập kênh YouTube/Twitch.",
        "Chọn một bộ Theme miễn phí để có sẵn khung webcam và khung thông báo.",
        "Chạy Auto-Optimizer để chỉnh chất lượng phù hợp tốc độ mạng."
      ],
      "pros": [
        "Dễ tiếp cận hơn OBS với người mới nhờ tích hợp sẵn Widget",
        "Có kho theme miễn phí",
        "Cài đặt nhanh"
      ],
      "cons": [
        "Nặng RAM/CPU hơn OBS Studio thuần một chút"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "streamelements",
      "name": "StreamElements",
      "category": "design-media",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web",
        "Windows"
      ],
      "tagline": "Tạo overlay cảnh báo stream chạy trên mây (Browser Source) giúp OBS nhẹ máy hơn hẳn.",
      "games_or_use": [
        "Livestream cùng OBS Studio",
        "Hiển thị khung chat/donate",
        "Bot chat miễn phí"
      ],
      "url": "https://streamelements.com/",
      "rating": 4.8,
      "downloads": 560000,
      "guide_steps": [
        "Đăng nhập streamelements.com bằng tài khoản YouTube hoặc Twitch.",
        "Tạo Overlay mới trong Streaming Tools > Overlays Gallery.",
        "Copy đường link Overlay dán vào mục Browser Source trong OBS Studio."
      ],
      "pros": [
        "Chạy qua 1 link trình duyệt duy nhất nên nhẹ máy hơn nhiều so với app rời",
        "Miễn phí hầu hết tính năng",
        "Quản lý từ xa tiện lợi"
      ],
      "cons": [
        "Cần mạng ổn định để tải overlay từ cloud"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "restream",
      "name": "Restream",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Phát livestream 1 lần đồng thời lên nhiều nền tảng (YouTube, Twitch, Facebook) không tốn thêm băng thông máy.",
      "games_or_use": [
        "Stream đa nền tảng",
        "Gom khung chat nhiều kênh",
        "Tiết kiệm băng thông upload"
      ],
      "url": "https://restream.io/",
      "rating": 4.6,
      "downloads": 410000,
      "guide_steps": [
        "Tạo tài khoản miễn phí trên restream.io và kết nối các kênh muốn phát (gói Free hỗ trợ 2 kênh).",
        "Lấy Stream Key của Restream dán vào OBS Studio.",
        "Bấm Go Live ở OBS, server Restream sẽ tự nhân bản luồng phát sang các nền tảng."
      ],
      "pros": [
        "Không làm nặng máy hay gấp đôi băng thông upload tại nhà",
        "Gom chat từ nhiều nơi về 1 cửa sổ",
        "Có bản Free dùng ổn"
      ],
      "cons": [
        "Gói Free giới hạn tối đa 2 kênh song song và có logo nhỏ ở một số tính năng studio"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "nightbot",
      "name": "Nightbot",
      "category": "design-media",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Bot quản lý khung chat livestream miễn phí: tự trả lời lệnh !rank/!fb, chặn spam link và từ ngữ xấu.",
      "games_or_use": [
        "Quản lý chat YouTube/Twitch",
        "Tạo lệnh tự động (!donate, !gear)",
        "Lọc spam chat"
      ],
      "url": "https://nightbot.tv/",
      "rating": 4.8,
      "downloads": 530000,
      "guide_steps": [
        "Đăng nhập nightbot.tv bằng tài khoản kênh livestream.",
        "Cấp quyền Moderator cho Nightbot trong cài đặt kênh YouTube/Twitch.",
        "Vào mục Commands > Custom để thêm các lệnh như !cauhinh, !nhac, !discord."
      ],
      "pros": [
        "Chạy hoàn toàn trên mây không cần bật app trên PC",
        "Miễn phí 100% không giới hạn lệnh cơ bản",
        "Rất ổn định"
      ],
      "cons": [
        "Giao diện cấu hình tiếng Anh"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "streamer-bot",
      "name": "Streamer.bot",
      "category": "design-media",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Windows"
      ],
      "tagline": "Tự động hóa tương tác livestream nâng cao: người xem chat hoặc đổi điểm là tự bật hiệu ứng trên OBS.",
      "games_or_use": [
        "Tương tác OBS tự động",
        "Stream Twitch/YouTube chuyên sâu",
        "Phát âm thanh/meme theo lệnh"
      ],
      "url": "https://streamer.bot/",
      "rating": 4.9,
      "downloads": 190000,
      "guide_steps": [
        "Tải Streamer.bot và bật WebSocket Server trong OBS Studio (Tools > WebSocket Server Settings).",
        "Kết nối Streamer.bot với OBS và tài khoản kênh của bạn.",
        "Tạo Action đơn giản (VD: khi có người gõ lệnh -> bật hiệu ứng âm thanh hoặc chuyển cảnh OBS)."
      ],
      "pros": [
        "Sức mạnh tự động hóa cực lớn mà hoàn toàn miễn phí",
        "Chạy cục bộ độ trễ gần như bằng 0",
        "Cộng đồng chia sẻ nhiều kịch bản có sẵn"
      ],
      "cons": [
        "Cần thời gian tìm hiểu logic Trigger/Action nếu muốn làm hiệu ứng phức tạp"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "voicemeeter-banana",
      "name": "Voicemeeter Banana",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Windows"
      ],
      "tagline": "Bàn trộn âm thanh ảo cho streamer: tách riêng tiếng Game, Discord, Nhạc và chỉnh EQ mic chuyên sâu.",
      "games_or_use": [
        "Tách âm thanh khi stream",
        "Chỉnh giọng mic trầm ấm",
        "Phát nhạc vào game/Discord"
      ],
      "url": "https://vb-audio.com/Voicemeeter/banana.htm",
      "rating": 4.7,
      "downloads": 590000,
      "guide_steps": [
        "Cài Voicemeeter Banana và khởi động lại máy theo yêu cầu.",
        "Đặt Output mặc định của Windows là Voicemeeter Input, và của Discord là Voicemeeter Aux.",
        "Chỉnh thanh Gate/Compression cho micro để giọng đều và đỡ lọt tiếng nền."
      ],
      "pros": [
        "Kiểm soát âm lượng từng nguồn riêng biệt rất chuyên nghiệp",
        "Dùng miễn phí (donationware)",
        "Hoạt động với mọi micro"
      ],
      "cons": [
        "Cách đi dây ảo ban đầu hơi rối với người chưa quen về âm thanh"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "audacity",
      "name": "Audacity",
      "category": "design-media",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Phần mềm thu âm và xử lý giọng nói miễn phí kinh điển: lọc tạp âm, làm ấm giọng và cắt ghép SFX.",
      "games_or_use": [
        "Thu voice video game",
        "Xử lý tiếng ồn bản thu",
        "Cắt ghép nhạc/SFX"
      ],
      "url": "https://www.audacityteam.org/",
      "rating": 4.8,
      "downloads": 1120000,
      "guide_steps": [
        "Cài Audacity từ audacityteam.org.",
        "Thu thử 3 giây im lặng rồi quét đoạn đó vào Effect > Noise Removal > Get Noise Profile.",
        "Chọn toàn bộ đoạn thu và áp dụng Noise Reduction + Compressor để giọng rõ ràng."
      ],
      "pros": [
        "Nhẹ, chạy mượt trên mọi máy",
        "Xử lý audio chính xác",
        "Hoàn toàn miễn phí mã nguồn mở"
      ],
      "cons": [
        "Chỉ xử lý âm thanh, không chỉnh sửa video"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "davinci-resolve",
      "name": "DaVinci Resolve",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Phần mềm dựng video chuyên nghiệp hàng đầu thế giới với bản Free cực hào phóng, không watermark.",
      "games_or_use": [
        "Dựng video YouTube Gaming 1080p/4K",
        "Chỉnh màu montage",
        "Cắt ghép mượt 60fps"
      ],
      "url": "https://www.blackmagicdesign.com/products/davinciresolve",
      "rating": 4.9,
      "downloads": 1050000,
      "guide_steps": [
        "Tải bản DaVinci Resolve (Free) từ blackmagicdesign.com.",
        "Vào tab Cut hoặc Edit để kéo thả clip gameplay và nhạc nền.",
        "Chuyển sang tab Deliver chọn preset YouTube H.264/H.265 để xuất video sạch không dính logo."
      ],
      "pros": [
        "Không dính watermark, xuất được tới 4K 60fps miễn phí",
        "Công cụ chỉnh màu và âm thanh đẳng cấp Hollywood",
        "Cực kỳ ổn định"
      ],
      "cons": [
        "Đòi hỏi máy có RAM từ 16GB và card rời để dựng mượt"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "capcut",
      "name": "CapCut",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Mobile"
      ],
      "tagline": "Công cụ dựng video TikTok/Shorts quốc dân: nhiều hiệu ứng giật lag montage, phụ đề tự động và cực dễ học.",
      "games_or_use": [
        "Edit TikTok/Reels highlight",
        "Chèn hiệu ứng montage",
        "Tạo phụ đề tiếng Việt"
      ],
      "url": "https://www.capcut.com/",
      "rating": 4.7,
      "downloads": 1850000,
      "guide_steps": [
        "Dùng bản PC hoặc Web tại capcut.com, chọn tỉ lệ khung hình 9:16 cho video ngắn.",
        "Cắt gọn những đoạn chết, giữ lại đúng pha bắn/outplay và thêm hiệu ứng chuyển cảnh nhẹ.",
        "Dùng tính năng Text/Captions để thêm chữ nổi bật ở 3 giây đầu giữ chân người xem."
      ],
      "pros": [
        "Rất nhanh để ra một clip TikTok/Shorts hoàn chỉnh",
        "Nhiều hiệu ứng hợp trend Việt Nam",
        "Chạy tốt cả trên máy tầm trung"
      ],
      "cons": [
        "Nhiều hiệu ứng và tính năng Auto Captions dần chuyển sang gói Pro"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "shotcut",
      "name": "Shotcut",
      "category": "design-media",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Phần mềm dựng video mã nguồn mở nhẹ máy, không watermark, không giới hạn Pro như app thương mại.",
      "games_or_use": [
        "Edit video máy cấu hình yếu",
        "Cắt ghép YouTube cơ bản",
        "Không muốn bị khóa tính năng Pro"
      ],
      "url": "https://www.shotcut.org/",
      "rating": 4.6,
      "downloads": 470000,
      "guide_steps": [
        "Tải Shotcut (có cả bản Portable) từ shotcut.org.",
        "Kéo clip game vào Timeline, dùng phím S để cắt bỏ đoạn thừa.",
        "Vào Export chọn preset YouTube và bấm Export File."
      ],
      "pros": [
        "100% miễn phí không có gói trả phí ẩn",
        "Nhẹ hơn Premiere/DaVinci nhiều",
        "Hỗ trợ đa định dạng video thông qua FFmpeg"
      ],
      "cons": [
        "Hiệu ứng có sẵn ít bắt mắt hơn CapCut"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "kdenlive",
      "name": "Kdenlive",
      "category": "design-media",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Trình dựng video nhiều track mạnh mẽ, mã nguồn mở, hỗ trợ proxy giúp máy yếu edit mượt file 1080p/4K.",
      "games_or_use": [
        "Edit video dài trên máy tầm trung",
        "Làm video review game",
        "Dùng nhiều lớp chữ/ảnh"
      ],
      "url": "https://kdenlive.org/",
      "rating": 4.7,
      "downloads": 430000,
      "guide_steps": [
        "Tải Kdenlive từ kdenlive.org.",
        "Bật Proxy Clips trong Project Settings nếu thấy giật khi tua clip 60fps.",
        "Cắt ghép đa lớp rồi bấm Render chọn MP4-H264."
      ],
      "pros": [
        "Đầy đủ tính năng dựng nâng cao nhưng miễn phí hoàn toàn",
        "Tính năng Proxy giúp máy yếu vẫn kéo timeline mượt",
        "Không quảng cáo, không watermark"
      ],
      "cons": [
        "Giao diện mặc định có nhiều cửa sổ nhỏ hơi cần làm quen"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "handbrake",
      "name": "HandBrake",
      "category": "design-media",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Nén dung lượng clip quay game nặng hàng GB xuống còn vài chục MB để gửi Discord hoặc lưu ổ cứng.",
      "games_or_use": [
        "Nén clip gửi Discord",
        "Giảm dung lượng video OBS",
        "Chuyển đổi MKV sang MP4"
      ],
      "url": "https://handbrake.fr/",
      "rating": 4.9,
      "downloads": 890000,
      "guide_steps": [
        "Mở HandBrake và kéo file video quay từ OBS/ShadowPlay vào.",
        "Chọn Preset sẵn có (ví dụ 'Discord Small' hoặc 'Fast 1080p30').",
        "Bấm Start Encode để nén nhỏ file mà vẫn giữ hình ảnh sắc nét."
      ],
      "pros": [
        "Có sẵn preset cho Discord và Web cực tiện",
        "Tiết kiệm hàng chục GB ổ cứng",
        "Miễn phí mã nguồn mở nhanh nhẹ"
      ],
      "cons": [
        "Tốc độ nén phụ thuộc sức mạnh CPU/GPU"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "losslesscut",
      "name": "LosslessCut",
      "category": "design-media",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Cắt lấy đoạn highlight từ video quay dài 2 tiếng chỉ trong 2 giây mà không cần render lại.",
      "games_or_use": [
        "Cắt nhanh clip từ VOD livestream",
        "Tách pha hay từ video quay dài",
        "Giữ nguyên 100% chất lượng gốc"
      ],
      "url": "https://mifi.no/losslesscut/",
      "rating": 4.9,
      "downloads": 520000,
      "guide_steps": [
        "Tải bản miễn phí từ GitHub Releases được dẫn trên mifi.no/losslesscut.",
        "Kéo file quay trận game vào, bấm I (điểm đầu) và O (điểm cuối) quanh pha highlight.",
        "Bấm Export — file cắt xong gần như tức thì vì không render lại video."
      ],
      "pros": [
        "Cắt video dài vài GB chỉ mất vài giây",
        "Không bị giảm chất lượng hình ảnh",
        "Cực kỳ hữu ích cho streamer lọc lại highlight"
      ],
      "cons": [
        "Chỉ dùng để cắt/nối không mất chất lượng, không chèn hiệu ứng phức tạp"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "sharex",
      "name": "ShareX",
      "category": "dev-tech",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Chụp ảnh màn hình, quay GIF/clip ngắn cực nhẹ bằng 1 phím tắt, có sẵn công cụ vẽ mũi tên hướng dẫn.",
      "games_or_use": [
        "Chụp ảnh khoe đồ/rank",
        "Tạo ảnh GIF pha hài",
        "Quay clip lỗi báo admin"
      ],
      "url": "https://getsharex.com/",
      "rating": 4.9,
      "downloads": 910000,
      "guide_steps": [
        "Cài ShareX từ getsharex.com.",
        "Đặt phím tắt trong Hotkey Settings (chụp vùng, quay MP4 hoặc quay GIF).",
        "Chụp xong có thể vẽ khoanh tròn/chú thích ngay lập tức rồi copy dán thẳng vào Discord."
      ],
      "pros": [
        "Nhẹ, không quảng cáo, cực kỳ nhiều tính năng hữu ích",
        "Copy ảnh/GIF dán vào Discord trong 1 giây",
        "Mã nguồn mở uy tín"
      ],
      "cons": [
        "Nhiều menu tùy chọn, người mới chỉ cần dùng 2–3 phím tắt chính là đủ"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "vdo-ninja",
      "name": "VDO.Ninja",
      "category": "design-media",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Web"
      ],
      "tagline": "Biến camera điện thoại thành webcam HD không dây cho OBS hoặc đưa cam bạn bè vào stream miễn phí.",
      "games_or_use": [
        "Dùng điện thoại làm webcam",
        "Stream podcast/co-op nhiều cam",
        "Không mất tiền mua webcam"
      ],
      "url": "https://vdo.ninja/",
      "rating": 4.9,
      "downloads": 360000,
      "guide_steps": [
        "Mở vdo.ninja trên PC chọn 'Create Reusable Invite' hoặc trên điện thoại chọn 'Add your Camera to OBS'.",
        "Cấp quyền camera cho trình duyệt điện thoại và copy đường link xanh lá hiện ra.",
        "Dán link đó vào Browser Source trong OBS Studio — hình ảnh truyền thẳng ngang mạng LAN/P2P siêu nét."
      ],
      "pros": [
        "Không dính logo watermark như các app biến điện thoại thành webcam khác",
        "Miễn phí 100%, không cần cài app lên điện thoại",
        "Độ trễ rất thấp"
      ],
      "cons": [
        "Cần mạng Wi-Fi ổn định hoặc cắm dây mạng cho PC"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "vtube-studio",
      "name": "VTube Studio",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Windows",
        "macOS",
        "Mobile"
      ],
      "tagline": "Biến nhân vật anime 2D (Live2D) thành avatar cử động theo khuôn mặt bạn để stream không cần lộ mặt.",
      "games_or_use": [
        "VTuber Gaming",
        "Stream không lộ mặt",
        "Làm video nhân vật ảo"
      ],
      "url": "https://denchisoft.com/",
      "rating": 4.8,
      "downloads": 620000,
      "guide_steps": [
        "Tải miễn phí VTube Studio trên Steam (Windows/macOS) hoặc App Store/CH Play.",
        "Chọn một nhân vật Live2D mẫu có sẵn (hoặc nạp model riêng) và bật webcam tracking.",
        "Bật nền xanh lá hoặc nền trong suốt rồi thêm vào OBS bằng Game Capture."
      ],
      "pros": [
        "Bắt chuyển động khuôn mặt và miệng rất mượt",
        "Có sẵn model mẫu dùng thử miễn phí",
        "Chuẩn mực phổ biến nhất cho VTuber 2D"
      ],
      "cons": [
        "Bản miễn phí có chú nhỏ góc màn hình (gỡ bằng gói DLC mua 1 lần trên Steam)"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "udio",
      "name": "Udio",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Tạo nhạc nền, intro kênh gaming hoặc bài hát chế vui nhộn theo chủ đề game với chất âm chi tiết.",
      "games_or_use": [
        "Nhạc intro kênh",
        "Nhạc chế meme game",
        "Nhạc nền stream"
      ],
      "url": "https://www.udio.com/",
      "rating": 4.7,
      "downloads": 310000,
      "guide_steps": [
        "Đăng nhập udio.com để nhận lượt tạo nhạc miễn phí.",
        "Nhập mô tả thể loại nhạc (chọn Instrumental nếu chỉ cần nhạc nền không lời).",
        "Mở rộng thêm đoạn nhạc (Extend) và tải file âm thanh về."
      ],
      "pros": [
        "Chất lượng phối khí chi tiết, ít bị vỡ tiếng",
        "Ghép từng đoạn 32 giây linh hoạt",
        "Có hạn mức miễn phí để thử"
      ],
      "cons": [
        "Bản miễn phí bị giới hạn quyền dùng thương mại"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "descript",
      "name": "Descript",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS"
      ],
      "tagline": "Dựng video bằng cách sửa chữ văn bản, tự xóa đoạn ngập ngừng 'ờm, à' và làm sạch tiếng Studio Sound.",
      "games_or_use": [
        "Edit video review/bình luận game",
        "Làm sạch giọng thu âm",
        "Cắt khoảng lặng tự động"
      ],
      "url": "https://www.descript.com/",
      "rating": 4.7,
      "downloads": 380000,
      "guide_steps": [
        "Đăng ký tài khoản miễn phí và tải video bình luận game lên Descript.",
        "Bật tính năng Studio Sound để AI làm giọng nói trong trẻo như thu ở phòng thu.",
        "Xóa các câu nói vấp trực tiếp trên bản ghi chữ, video sẽ tự động cắt theo."
      ],
      "pros": [
        "Studio Sound cứu được cả file thu từ mic tai nghe rẻ tiền",
        "Tiết kiệm rất nhiều thời gian cắt khoảng lặng",
        "Dùng trực tiếp trên web hoặc app"
      ],
      "cons": [
        "Bản Free giới hạn số giờ xử lý mỗi tháng và xuất video tối đa 720p"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "opus-clip",
      "name": "OpusClip",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Dán link video YouTube dài hoặc VOD stream để AI tự cắt thành hàng loạt clip dọc TikTok/Shorts.",
      "games_or_use": [
        "Tái sử dụng VOD livestream",
        "Cắt video YouTube sang Shorts",
        "Tự căn khung mặt dọc 9:16"
      ],
      "url": "https://www.opus.pro/",
      "rating": 4.6,
      "downloads": 420000,
      "guide_steps": [
        "Đăng nhập opus.pro (có credit miễn phí hàng tháng cho người dùng mới/free).",
        "Dán link video livestream YouTube hoặc tải file quay lên.",
        "Chờ AI chấm điểm các đoạn hấp dẫn nhất, chọn khung 9:16 rồi tải clip về đăng."
      ],
      "pros": [
        "Tự nhận diện đoạn cao trào và tự crop dọc theo khuôn mặt",
        "Tiết kiệm rất nhiều công ngồi tua lại stream 3 tiếng",
        "Chạy trên mây không làm nóng máy"
      ],
      "cons": [
        "Phụ đề tự động tiếng Việt chưa chuẩn bằng tiếng Anh, nên tự kiểm tra lại chữ"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "krisp",
      "name": "Krisp",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Windows",
        "macOS"
      ],
      "tagline": "Khử tiếng ồn hai chiều bằng AI (cả mic của bạn lẫn tiếng ồn từ đồng đội) cho mọi phần mềm PC.",
      "games_or_use": [
        "Call team Discord/Voice in-game",
        "Máy không có card RTX",
        "Chống ồn quán net/phòng trọ"
      ],
      "url": "https://krisp.ai/",
      "rating": 4.7,
      "downloads": 580000,
      "guide_steps": [
        "Cài Krisp và đăng nhập gói Free (cho phép lọc ồn miễn phí giới hạn phút mỗi ngày).",
        "Chọn Krisp Microphone và Krisp Speaker trong cài đặt âm thanh của game hoặc Discord.",
        "Bật nút Noise Cancellation để triệt tiêu tiếng quạt, tiếng xe cộ và tiếng gõ phím."
      ],
      "pros": [
        "Chạy trên mọi CPU, không đòi hỏi card NVIDIA RTX",
        "Lọc được cả âm thanh chiều nghe từ mic đồng đội rè",
        "Cài đặt cực đơn giản"
      ],
      "cons": [
        "Bản Free giới hạn khoảng 60 phút khử ồn mỗi ngày"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "upscayl",
      "name": "Upscayl",
      "category": "design-media",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Phóng to và làm nét ảnh chụp game, ảnh nhân vật anime hoặc thumbnail mờ lên 4K hoàn toàn offline bằng AI.",
      "games_or_use": [
        "Làm nét ảnh làm wallpaper/thumbnail",
        "Phóng to texture game cũ",
        "Nâng độ phân giải ảnh chụp màn hình"
      ],
      "url": "https://upscayl.org/",
      "rating": 4.9,
      "downloads": 510000,
      "guide_steps": [
        "Tải miễn phí Upscayl từ upscayl.org (hỗ trợ cả GPU Vulkan thông thường).",
        "Chọn ảnh bị mờ/vỡ hạt cần làm nét và chọn model phù hợp (VD: Digital Art cho ảnh anime/game).",
        "Bấm Upscayl để xuất ra ảnh sắc nét gấp 4 lần ngay trên máy."
      ],
      "pros": [
        "Chạy offline 100%, không giới hạn số ảnh, không mất phí",
        "Làm nét ảnh anime và game cực kỳ đẹp",
        "Không cần gửi ảnh lên server lạ"
      ],
      "cons": [
        "Máy cần GPU hỗ trợ Vulkan (đa số card rời/tích hợp đời mới đều có)"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "remove-bg",
      "name": "remove.bg",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS"
      ],
      "tagline": "Tách nền nhân vật, tướng game hoặc ảnh mặt streamer trong 3 giây để ghép vào thumbnail YouTube/TikTok.",
      "games_or_use": [
        "Làm thumbnail gaming",
        "Tách nền nhân vật/skin",
        "Tạo sticker Discord"
      ],
      "url": "https://www.remove.bg/",
      "rating": 4.8,
      "downloads": 920000,
      "guide_steps": [
        "Truy cập remove.bg trên trình duyệt (không cần đăng nhập vẫn dùng được).",
        "Kéo thả ảnh nhân vật hoặc ảnh chụp của bạn vào trang.",
        "Tải bản PNG tách nền chuẩn về bỏ vào Canva/Photopea ghép thumbnail."
      ],
      "pros": [
        "Tách tóc và viền nhân vật cực gọn chỉ trong vài giây",
        "Dùng ngay không cần tạo tài khoản",
        "Rất tiện cho thumbnail"
      ],
      "cons": [
        "Bản tải miễn phí giới hạn độ phân giải xem trước (đủ dùng cho thumbnail nhỏ/sticker)"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "photopea",
      "name": "Photopea",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Photoshop chạy thẳng trên trình duyệt miễn phí: mở được file .PSD, ghép thumbnail gaming không cần cài đặt.",
      "games_or_use": [
        "Thiết kế thumbnail YouTube",
        "Sửa file PSD mẫu",
        "Làm banner kênh/Discord"
      ],
      "url": "https://www.photopea.com/",
      "rating": 4.9,
      "downloads": 1150000,
      "guide_steps": [
        "Mở photopea.com trên trình duyệt (không cần cài phần mềm, không lo virus crack).",
        "Kéo thả ảnh nền, nhân vật đã tách nền hoặc file mẫu .PSD vào khung làm việc.",
        "Chèn chữ to nổi bật rồi chọn File > Export as > PNG/JPG."
      ],
      "pros": [
        "Thay thế hoàn hảo Photoshop bản lậu cho nhu cầu làm thumbnail",
        "Hỗ trợ đầy đủ Layer, Mask, PSD, Blend Mode",
        "Miễn phí 100% (chỉ có banner quảng cáo nhỏ bên phải)"
      ],
      "cons": [
        "Khi làm file quá nhiều layer nặng trên trình duyệt có thể hơi tốn RAM"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "canva",
      "name": "Canva",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Mobile"
      ],
      "tagline": "Thiết kế thumbnail YouTube Gaming, avatar, banner kênh và màn hình chờ stream theo hàng nghìn mẫu sẵn.",
      "games_or_use": [
        "Thumbnail YouTube/TikTok",
        "Khung chờ 'Stream Starting Soon'",
        "Banner Facebook/Discord"
      ],
      "url": "https://www.canva.com/",
      "rating": 4.8,
      "downloads": 1950000,
      "guide_steps": [
        "Đăng nhập canva.com và gõ 'Gaming YouTube Thumbnail' hoặc 'Twitch Overlay' vào ô tìm mẫu.",
        "Chọn các mẫu không có biểu tượng vương miện Pro để dùng miễn phí.",
        "Thay ảnh nhân vật game của bạn, chỉnh lại chữ tiếng Việt rồi tải PNG về."
      ],
      "pros": [
        "Cực nhanh cho người không rành thiết kế",
        "Hỗ trợ font tiếng Việt phong phú",
        "Đồng bộ tốt giữa máy tính và điện thoại"
      ],
      "cons": [
        "Các tính năng AI như tách nền 1 click và nhiều mẫu đẹp nằm ở gói Pro"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "clipchamp",
      "name": "Microsoft Clipchamp",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows"
      ],
      "tagline": "Trình dựng video tích hợp sẵn trên Windows 11 của Microsoft: xuất 1080p không watermark, có lồng tiếng AI tiếng Việt.",
      "games_or_use": [
        "Tạo giọng đọc AI tiếng Việt miễn phí",
        "Cắt ghép clip nhanh trên Windows",
        "Xuất 1080p không dính logo"
      ],
      "url": "https://clipchamp.com/",
      "rating": 4.5,
      "downloads": 720000,
      "guide_steps": [
        "Mở app Clipchamp có sẵn trên Windows 11 hoặc vào clipchamp.com.",
        "Vào mục Record & Create > Text to Speech, chọn ngôn ngữ Vietnamese (HoaiMy / NamMinh).",
        "Dán kịch bản ngắn để tạo file giọng đọc AI tự nhiên hoàn toàn miễn phí."
      ],
      "pros": [
        "Xuất video 1080p miễn phí không watermark",
        "Giọng đọc AI tiếng Việt (Azure Neural) rất tự nhiên và miễn phí",
        "Không cần cài thêm nếu dùng Windows 11"
      ],
      "cons": [
        "Một số hiệu ứng chuyển cảnh cao cấp yêu cầu gói Microsoft 365"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "ideogram",
      "name": "Ideogram",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Tạo ảnh AI vẽ chữ cực chuẩn để làm logo team Esports, avatar gaming và hình minh họa thumbnail.",
      "games_or_use": [
        "Logo clan/team game",
        "Ảnh minh họa video lore",
        "Avatar gaming ngầu"
      ],
      "url": "https://ideogram.ai/",
      "rating": 4.8,
      "downloads": 440000,
      "guide_steps": [
        "Đăng nhập ideogram.ai (được tặng lượt tạo miễn phí hàng tuần).",
        "Nhập mô tả kèm chữ muốn in lên ảnh trong dấu ngoặc kép (VD: esports team logo dragon with text 'VN PRO').",
        "Chọn tỉ lệ 1:1 cho avatar hoặc 16:9 cho thumbnail rồi tải ảnh về."
      ],
      "pros": [
        "Hiển thị chữ cái trong ảnh AI chính xác hàng đầu",
        "Rất hợp làm logo đội tuyển và huy hiệu Discord",
        "Chạy trên web miễn phí"
      ],
      "cons": [
        "Bản miễn phí ảnh tạo ra sẽ hiển thị công khai trên cộng đồng và chờ hàng đợi chậm hơn"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "leonardo-ai",
      "name": "Leonardo.Ai",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Mobile"
      ],
      "tagline": "Tạo hình nền nhân vật fantasy, bối cảnh sci-fi và asset minh họa game với 150 token miễn phí mỗi ngày.",
      "games_or_use": [
        "Ảnh minh họa cốt truyện game",
        "Tạo avatar nhân vật RPG",
        "Ảnh nền kênh"
      ],
      "url": "https://leonardo.ai/",
      "rating": 4.7,
      "downloads": 610000,
      "guide_steps": [
        "Đăng nhập leonardo.ai để nhận 150 Fast Tokens miễn phí reset mỗi ngày.",
        "Chọn model chuyên cho game/anime như Anime XL hoặc Phoenix.",
        "Nhập prompt mô tả nhân vật/khung cảnh và xuất ảnh chất lượng cao."
      ],
      "pros": [
        "Có token miễn phí mỗi ngày nên dùng đều được",
        "Rất nhiều phong cách vẽ hợp game RPG/Anime",
        "Nhiều công cụ chỉnh sửa đi kèm"
      ],
      "cons": [
        "Cần thử nghiệm prompt tiếng Anh để ra đúng ý nhất"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "google-ai-studio",
      "name": "Google AI Studio",
      "category": "ai-assistant",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Chạy trực tiếp các mô hình Gemini mới nhất với cửa sổ ngữ cảnh lớn: phân tích video gameplay, viết kịch bản, dịch mod.",
      "games_or_use": [
        "Tải video gameplay lên nhờ AI soi lỗi",
        "Viết kịch bản TikTok",
        "Dịch file text/mod game"
      ],
      "url": "https://aistudio.google.com/",
      "rating": 4.9,
      "downloads": 890000,
      "guide_steps": [
        "Đăng nhập aistudio.google.com bằng tài khoản Google.",
        "Chọn mô hình Gemini mới nhất ở cột bên phải.",
        "Tải thẳng video gameplay ngắn hoặc file ngôn ngữ của game lên để AI phân tích hoặc dịch thuật."
      ],
      "pros": [
        "Đọc hiểu trực tiếp cả file video và âm thanh",
        "Hạn mức sử dụng trên giao diện web rất rộng rãi",
        "Xử lý được văn bản rất dài"
      ],
      "cons": [
        "Giao diện thiên về thử nghiệm kỹ thuật hơn app chat thông thường"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "notebooklm",
      "name": "NotebookLM",
      "category": "ai-assistant",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Gom hàng chục bài wiki, patch notes bản cập nhật game vào 1 chỗ để hỏi đáp chuẩn xác không bị bịa.",
      "games_or_use": [
        "Tóm tắt Patch Notes dài",
        "Học cốt truyện/lore game",
        "Chuẩn bị nội dung video phân tích"
      ],
      "url": "https://notebooklm.google.com/",
      "rating": 4.9,
      "downloads": 740000,
      "guide_steps": [
        "Vào notebooklm.google.com và tạo một Notebook mới (VD: 'Valorant Patch Notes').",
        "Dán link trang cập nhật, wiki hoặc tải file PDF hướng dẫn vào làm nguồn.",
        "Đặt câu hỏi bằng tiếng Việt để AI trả lời kèm trích dẫn chính xác từ nguồn bạn đưa."
      ],
      "pros": [
        "Trả lời bám sát nguồn, hạn chế tối đa việc AI tự bịa thông số game",
        "Hoàn toàn miễn phí",
        "Hỗ trợ tạo Audio Overview tóm tắt nội dung"
      ],
      "cons": [
        "Chỉ dựa trên tài liệu bạn nạp vào chứ không tự tra cứu bên ngoài"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "perplexity",
      "name": "Perplexity AI",
      "category": "ai-assistant",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Mobile"
      ],
      "tagline": "Công cụ tìm kiếm AI kèm nguồn trích dẫn: tra nhanh cách làm nhiệm vụ game, so sánh linh kiện PC mới nhất.",
      "games_or_use": [
        "Tra cứu mẹo qua màn/nhiệm vụ",
        "So sánh CPU/VGA build PC",
        "Tìm tin game mới kèm nguồn"
      ],
      "url": "https://www.perplexity.ai/",
      "rating": 4.8,
      "downloads": 980000,
      "guide_steps": [
        "Vào perplexity.ai và gõ câu hỏi (VD: 'So sánh RX 7600 và RTX 4060 chơi game 1080p').",
        "Bấm vào các số trích dẫn để kiểm tra nguồn gốc bài test từ Reddit/Tom's Hardware.",
        "Dùng chế độ Focus nếu muốn lọc tìm kiếm chuyên sâu hơn."
      ],
      "pros": [
        "Tìm kiếm thông tin mới nhất kèm link nguồn kiểm chứng",
        "Rất nhanh khi tra lỗi game hoặc chọn linh kiện PC",
        "Bản Free dùng thoải mái cho nhu cầu hàng ngày"
      ],
      "cons": [
        "Lượt tìm kiếm sâu (Pro Search) bị giới hạn theo ngày ở tài khoản miễn phí"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "deepl",
      "name": "DeepL Translator",
      "category": "ai-assistant",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Mobile"
      ],
      "tagline": "Dịch cốt truyện game, hội thoại RPG và bài hướng dẫn từ tiếng Anh/Nhật tự nhiên, sát ngữ cảnh hơn.",
      "games_or_use": [
        "Chơi game cốt truyện tiếng Anh/Nhật",
        "Dịch lore & patch notes",
        "Dịch hướng dẫn mod"
      ],
      "url": "https://www.deepl.com/",
      "rating": 4.8,
      "downloads": 860000,
      "guide_steps": [
        "Mở deepl.com hoặc cài app DeepL trên Windows để dùng phím tắt Ctrl+C+C dịch nhanh.",
        "Bôi đen đoạn hội thoại hoặc bài hướng dẫn game và bấm Ctrl+C hai lần.",
        "Đọc bản dịch mượt tự nhiên ngay trên cửa sổ nổi."
      ],
      "pros": [
        "Dịch ngữ cảnh văn học/cốt truyện rất mượt",
        "Phím tắt Ctrl+C+C trên Windows cực kỳ tiện khi đọc wiki",
        "Miễn phí cho nhu cầu dịch đoạn ngắn"
      ],
      "cons": [
        "Đôi khi vẫn cần kiểm tra lại thuật ngữ riêng của từng game"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "openai-whisper",
      "name": "OpenAI Whisper",
      "category": "ai-assistant",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Mô hình AI chuyển giọng nói thành phụ đề (.SRT) đa ngôn ngữ chính xác cao, chạy offline miễn phí.",
      "games_or_use": [
        "Tạo phụ đề tự động miễn phí",
        "Chép lời video game nước ngoài",
        "Dịch sub video dài"
      ],
      "url": "https://github.com/openai/whisper",
      "rating": 4.9,
      "downloads": 770000,
      "guide_steps": [
        "Cài đặt Python + FFmpeg hoặc dùng các app đóng gói giao diện sẵn dựa trên Whisper (như Vibe).",
        "Chạy lệnh whisper video.mp4 --language Vietnamese --model medium.",
        "Nhận file phụ đề .srt chuẩn thời gian để nạp thẳng vào CapCut/DaVinci Resolve."
      ],
      "pros": [
        "Miễn phí hoàn toàn không giới hạn phút video",
        "Chạy cục bộ trên GPU không cần trả tiền thuê bao",
        "Độ chính xác tiếng Anh và tiếng Việt tốt"
      ],
      "cons": [
        "Bản gốc chạy bằng dòng lệnh và cần card đồ họa để xử lý nhanh"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "vibe-transcribe",
      "name": "Vibe",
      "category": "ai-assistant",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Ứng dụng giao diện trực quan chạy Whisper offline: kéo thả video để xuất phụ đề .SRT tiếng Việt trong 1 click.",
      "games_or_use": [
        "Tạo phụ đề TikTok/YouTube miễn phí",
        "Chép lời cuộc họp/stream",
        "Không cần biết gõ lệnh"
      ],
      "url": "https://thewh1teagle.github.io/vibe/",
      "rating": 4.9,
      "downloads": 290000,
      "guide_steps": [
        "Tải bộ cài Vibe phù hợp với Windows/macOS từ trang chủ dự án.",
        "Mở app và tải model Whisper kích thước Medium hoặc Large (chỉ tải 1 lần đầu).",
        "Kéo file video/audio vào, chọn ngôn ngữ Vietnamese rồi xuất thẳng ra file .SRT."
      ],
      "pros": [
        "Có giao diện bấm chuột dễ dùng cho mọi người",
        "Không tốn phí theo phút như các web tạo sub online",
        "Hỗ trợ tăng tốc bằng GPU NVIDIA/AMD/Apple Silicon"
      ],
      "cons": [
        "Lần đầu tải model AI về máy tốn khoảng 1.5–3GB dung lượng"
      ],
      "affiliate_url": "",
      "featured": false,
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "chatgpt",
      "name": "ChatGPT",
      "category": "ai-assistant",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Mobile"
      ],
      "tagline": "Trợ lý AI đa năng hỗ trợ viết lách, tóm tắt tài liệu, giải thích kiến thức và lên ý tưởng.",
      "games_or_use": [
        "Học tập & Nghiên cứu",
        "Viết email/báo cáo",
        "Lập trình & Giải thích code"
      ],
      "url": "https://chatgpt.com/",
      "rating": 4.9,
      "downloads": 2500000,
      "featured": true,
      "guide_steps": [
        "Truy cập chatgpt.com và đăng nhập tài khoản miễn phí.",
        "Nêu rõ vai trò, ngữ cảnh và đầu ra mong muốn bằng tiếng Việt.",
        "Có thể tải ảnh hoặc file tài liệu lên để AI đọc và tóm tắt nhanh."
      ],
      "pros": [
        "Dễ dùng cho mọi lứa tuổi và ngành nghề",
        "Bản miễn phí đã dùng được model thông minh",
        "Có app trên cả điện thoại lẫn máy tính"
      ],
      "cons": [
        "Bản Free giới hạn số lượt tải file và dùng model cao cấp theo khung giờ"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "claude",
      "name": "Claude",
      "category": "ai-assistant",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Mobile"
      ],
      "tagline": "AI nổi bật với văn phong tự nhiên, phân tích tài liệu dài và viết code sạch sẽ.",
      "games_or_use": [
        "Viết nội dung tự nhiên",
        "Đọc hiểu PDF dài",
        "Hỗ trợ lập trình"
      ],
      "url": "https://claude.ai/",
      "rating": 4.9,
      "downloads": 1650000,
      "featured": false,
      "guide_steps": [
        "Đăng nhập claude.ai bằng tài khoản Google.",
        "Đính kèm file văn bản/PDF hoặc dán đoạn code cần rà soát.",
        "Dùng tính năng Artifacts để xem trước bảng biểu, sơ đồ hoặc trang web mẫu ngay cạnh khung chat."
      ],
      "pros": [
        "Giọng văn ít sáo rỗng, đọc rất tự nhiên",
        "Artifacts hiển thị trực quan code và sơ đồ",
        "Phân tích tài liệu logic tốt"
      ],
      "cons": [
        "Gói miễn phí giới hạn số tin nhắn khi hội thoại quá dài"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "gemini-web",
      "name": "Google Gemini",
      "category": "ai-assistant",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Mobile"
      ],
      "tagline": "Trợ lý AI của Google kết nối tìm kiếm thời gian thực, hỗ trợ tiếng Việt mượt và đồng bộ Workspace.",
      "games_or_use": [
        "Tra cứu thông tin mới",
        "Viết & Dịch tiếng Việt",
        "Học tập đa môn"
      ],
      "url": "https://gemini.google.com/",
      "rating": 4.8,
      "downloads": 2200000,
      "featured": false,
      "guide_steps": [
        "Mở gemini.google.com và đăng nhập bằng Gmail có sẵn.",
        "Đặt câu hỏi hoặc bấm biểu tượng micro/ảnh để hỏi bằng hình ảnh.",
        "Xuất trực tiếp kết quả bảng tính hoặc văn bản sang Google Docs/Sheets chỉ bằng 1 click."
      ],
      "pros": [
        "Dùng ngay bằng Gmail không cần đăng ký rườm rà",
        "Cập nhật thông tin web mới",
        "Xuất thẳng sang Google Docs tiện cho dân văn phòng"
      ],
      "cons": [
        "Một số tính năng phân tích sâu và hạn mức cao nằm ở gói Google AI Pro"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "gamma",
      "name": "Gamma",
      "category": "ai-assistant",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Nhập chủ đề hoặc dán dàn ý để AI tự thiết kế bộ slide thuyết trình đẹp mắt trong 1 phút.",
      "games_or_use": [
        "Làm slide thuyết trình",
        "Bài tập nhóm sinh viên",
        "Pitch deck kinh doanh"
      ],
      "url": "https://gamma.app/",
      "rating": 4.8,
      "downloads": 890000,
      "featured": true,
      "guide_steps": [
        "Đăng nhập gamma.app (được tặng sẵn credit tạo slide miễn phí).",
        "Chọn 'Create new AI' > Generate, gõ chủ đề bài thuyết trình bằng tiếng Việt.",
        "Chỉnh sửa chữ, hình ảnh trên từng thẻ rồi xuất ra file PowerPoint (.pptx) hoặc PDF."
      ],
      "pros": [
        "Tiết kiệm hàng giờ căn lề PowerPoint thủ công",
        "Bố cục hiện đại, hỗ trợ tiếng Việt tốt",
        "Xuất được sang PPTX để sửa tiếp"
      ],
      "cons": [
        "Bản Free gắn logo nhỏ của Gamma ở góc slide khi xuất PDF/PPTX"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "napkin-ai",
      "name": "Napkin AI",
      "category": "ai-assistant",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Biến đoạn văn bản khô khan thành sơ đồ tư duy, biểu đồ quy trình và infographic chuyên nghiệp.",
      "games_or_use": [
        "Vẽ sơ đồ báo cáo",
        "Minh họa bài viết/slide",
        "Tóm tắt quy trình làm việc"
      ],
      "url": "https://napkin.ai/",
      "rating": 4.8,
      "downloads": 420000,
      "featured": false,
      "guide_steps": [
        "Đăng nhập napkin.ai và dán đoạn nội dung báo cáo hoặc quy trình bạn đã viết.",
        "Bấm biểu tượng tia sét bên cạnh đoạn văn để AI gợi ý hàng loạt kiểu sơ đồ.",
        "Chọn mẫu ưng ý, đổi màu chữ và xuất ra PNG/SVG/PDF chèn vào slide."
      ],
      "pros": [
        "Không cần biết thiết kế vẫn vẽ được infographic rất đẹp",
        "Nhận diện tốt nội dung tiếng Việt",
        "Xuất file SVG sắc nét"
      ],
      "cons": [
        "Gói miễn phí giới hạn số lượng sơ đồ tạo mới mỗi tuần"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "grammarly",
      "name": "Grammarly",
      "category": "ai-assistant",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Mobile"
      ],
      "tagline": "Kiểm tra ngữ pháp, chính tả và gợi ý diễn đạt tiếng Anh tự nhiên khi viết email, luận văn.",
      "games_or_use": [
        "Viết email tiếng Anh",
        "Sửa bài luận IELTS/Đại học",
        "Làm việc với khách quốc tế"
      ],
      "url": "https://www.grammarly.com/",
      "rating": 4.7,
      "downloads": 1500000,
      "featured": false,
      "guide_steps": [
        "Cài tiện ích mở rộng Grammarly trên Chrome/Edge hoặc dùng trình soạn thảo web.",
        "Gõ văn bản tiếng Anh như bình thường trên Gmail, Google Docs hoặc Notion.",
        "Bấm vào các từ gạch chân đỏ/vàng để sửa lỗi ngữ pháp ngay lập tức."
      ],
      "pros": [
        "Sửa lỗi chính tả và chia thì rất nhạy",
        "Tích hợp trực tiếp vào trình duyệt và Word",
        "Bản Free đủ dùng cho sửa lỗi cơ bản"
      ],
      "cons": [
        "Tính năng viết lại câu chuyên sâu và kiểm tra đạo văn cần bản Pro"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "notion",
      "name": "Notion",
      "category": "office-study",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Mobile"
      ],
      "tagline": "Không gian làm việc tất-cả-trong-một: ghi chú môn học, quản lý dự án cá nhân, bảng chi tiêu và wiki nhóm.",
      "games_or_use": [
        "Ghi chú đại học",
        "Quản lý công việc/habit",
        "Lưu tài liệu cá nhân"
      ],
      "url": "https://www.notion.so/",
      "rating": 4.9,
      "downloads": 1900000,
      "featured": true,
      "guide_steps": [
        "Tạo tài khoản miễn phí tại notion.so (gói Free cá nhân không giới hạn số trang).",
        "Chọn một Template có sẵn (Class Notes, Habit Tracker, Task Board) để dùng ngay.",
        "Gõ dấu '/' ở dòng trống để chèn bảng, checklist, lịch hoặc khối code."
      ],
      "pros": [
        "Cực kỳ linh hoạt, tùy biến mọi thứ từ ghi chú đến quản lý dự án",
        "Đồng bộ mượt giữa PC và điện thoại",
        "Kho mẫu cộng đồng miễn phí khổng lồ"
      ],
      "cons": [
        "Cần có mạng internet để tải trang mượt nhất"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "obsidian",
      "name": "Obsidian",
      "category": "office-study",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Windows",
        "macOS",
        "Linux",
        "Mobile"
      ],
      "tagline": "Ứng dụng ghi chú Markdown lưu trữ 100% trên máy bạn, liên kết kiến thức thành mạng lưới não thứ hai.",
      "games_or_use": [
        "Xây kho kiến thức cá nhân",
        "Ghi chú nghiên cứu/lập trình",
        "Làm việc offline hoàn toàn"
      ],
      "url": "https://obsidian.md/",
      "rating": 4.9,
      "downloads": 980000,
      "featured": false,
      "guide_steps": [
        "Tải Obsidian từ obsidian.md và tạo một thư mục Vault ngay trên máy.",
        "Viết ghi chú bằng Markdown và dùng dấu [[Tên ghi chú]] để liên kết các ý tưởng với nhau.",
        "Mở Graph View để xem toàn bộ bản đồ kiến thức của bạn."
      ],
      "pros": [
        "Dữ liệu là file .md thuần thuộc hoàn toàn về bạn, không sợ khóa tài khoản",
        "Chạy offline siêu nhanh",
        "Hơn 1.000 plugin cộng đồng miễn phí"
      ],
      "cons": [
        "Đồng bộ qua Obsidian Sync của hãng mất phí (nhưng có thể tự đồng bộ qua Git/Google Drive/iCloud miễn phí)"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "pdf24-tools",
      "name": "PDF24 Tools",
      "category": "office-study",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web",
        "Windows"
      ],
      "tagline": "Hơn 30 công cụ xử lý PDF hoàn toàn miễn phí không giới hạn lượt: gộp, tách, nén, xoay và chuyển Word/ảnh.",
      "games_or_use": [
        "Nén PDF gửi email",
        "Ghép bài tập/hợp đồng PDF",
        "Chuyển ảnh sang PDF"
      ],
      "url": "https://tools.pdf24.org/",
      "rating": 4.9,
      "downloads": 1320000,
      "featured": true,
      "guide_steps": [
        "Mở tools.pdf24.org trên web (hoặc tải PDF24 Creator về Windows để xử lý offline bảo mật tuyệt đối).",
        "Chọn tính năng cần dùng như Merge PDF, Compress PDF hoặc PDF to Word.",
        "Kéo thả file vào và tải kết quả về máy — không dính watermark, không giới hạn số file/ngày."
      ],
      "pros": [
        "Miễn phí 100% không bắt nâng cấp Pro giữa chừng",
        "Có bản cài offline trên Windows xử lý tài liệu nhạy cảm cực an toàn",
        "Không giới hạn dung lượng khắt khe"
      ],
      "cons": [
        "Giao diện nhiều ô vuông hơi cổ điển nhưng cực kỳ thực dụng"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "ilovepdf",
      "name": "iLovePDF",
      "category": "office-study",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Mobile"
      ],
      "tagline": "Xử lý PDF nhanh gọn trên trình duyệt với giao diện trực quan: nén, tách trang, đóng dấu và ký số cơ bản.",
      "games_or_use": [
        "Nén PDF nộp hồ sơ",
        "Chuyển Word/PowerPoint sang PDF",
        "Đánh số trang PDF"
      ],
      "url": "https://www.ilovepdf.com/",
      "rating": 4.8,
      "downloads": 1750000,
      "featured": false,
      "guide_steps": [
        "Vào ilovepdf.com và chọn công cụ cần dùng.",
        "Tải file từ máy tính hoặc Google Drive/Dropbox lên.",
        "Tùy chỉnh mức nén hoặc trang cần tách rồi bấm tải file về."
      ],
      "pros": [
        "Giao diện cực kỳ dễ dùng với mọi người",
        "Tốc độ xử lý nhanh",
        "Hỗ trợ tiếng Việt đầy đủ"
      ],
      "cons": [
        "Nếu xử lý nhiều file lớn liên tục sẽ bị giới hạn lượt ở gói miễn phí"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "stirling-pdf",
      "name": "Stirling PDF",
      "category": "office-study",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Web",
        "Windows",
        "Linux",
        "macOS"
      ],
      "tagline": "Bộ công cụ PDF mã nguồn mở tự cài trên máy/server nội bộ: xử lý mọi tác vụ PDF bảo mật tuyệt đối cho công ty.",
      "games_or_use": [
        "Xử lý tài liệu bảo mật công ty",
        "OCR nhận diện chữ PDF",
        "Gộp/tách/ký PDF offline"
      ],
      "url": "https://www.stirlingpdf.com/",
      "rating": 4.9,
      "downloads": 460000,
      "featured": false,
      "guide_steps": [
        "Tải bản Desktop hoặc chạy qua Docker từ stirlingpdf.com.",
        "Mở giao diện web chạy cục bộ trên chính máy tính của bạn.",
        "Thực hiện nén, OCR, bôi đen thông tin nhạy cảm mà file không bao giờ rời khỏi máy."
      ],
      "pros": [
        "An toàn tuyệt đối cho hợp đồng, giấy tờ cá nhân",
        "Không giới hạn số lượng file",
        "Mã nguồn mở cực kỳ nhiều tính năng"
      ],
      "cons": [
        "Phù hợp nhất khi cài bản Desktop hoặc tự host cho văn phòng"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "libreoffice",
      "name": "LibreOffice",
      "category": "office-study",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Bộ soạn thảo văn bản, bảng tính và trình chiếu miễn phí 100% thay thế Microsoft Office sạch sẽ.",
      "games_or_use": [
        "Soạn Word/Excel/PowerPoint miễn phí",
        "Mở file văn phòng không cần mua bản quyền",
        "Xuất thẳng sang PDF"
      ],
      "url": "https://www.libreoffice.org/",
      "rating": 4.7,
      "downloads": 1400000,
      "featured": false,
      "guide_steps": [
        "Tải LibreOffice từ libreoffice.org và cài đặt như phần mềm bình thường.",
        "Dùng Writer (thay Word), Calc (thay Excel) và Impress (thay PowerPoint).",
        "Nếu gửi file cho người dùng MS Office, nhớ chọn Save As định dạng .docx / .xlsx."
      ],
      "pros": [
        "Hoàn toàn miễn phí, không bao giờ hết hạn dùng thử hay đòi key",
        "Xuất PDF trực tiếp rất chuẩn",
        "Hỗ trợ đa hệ điều hành"
      ],
      "cons": [
        "Một số file Excel có macro phức tạp hoặc PowerPoint nhiều hiệu ứng có thể hơi lệch nhẹ bố cục"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "anki",
      "name": "Anki",
      "category": "office-study",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux",
        "Mobile"
      ],
      "tagline": "Phần mềm thẻ nhớ (Flashcard) lặp lại ngắt quãng số 1 thế giới để học từ vựng ngoại ngữ, Y dược và ôn thi.",
      "games_or_use": [
        "Học từ vựng IELTS/TOEIC/JLPT",
        "Ôn thi Y khoa/Luật",
        "Ghi nhớ kiến thức lâu dài"
      ],
      "url": "https://apps.ankiweb.net/",
      "rating": 4.9,
      "downloads": 1120000,
      "featured": false,
      "guide_steps": [
        "Cài Anki trên PC/Android (bản PC, Web và AnkiDroid đều miễn phí 100%).",
        "Tạo bộ thẻ mới hoặc tải hàng nghìn bộ thẻ chia sẻ sẵn trên AnkiWeb.",
        "Dành 15 phút mỗi ngày ôn theo lịch nhắc thông minh của thuật toán."
      ],
      "pros": [
        "Khoa học và hiệu quả vượt trội để nhớ lâu hàng nghìn từ vựng",
        "Đồng bộ miễn phí qua AnkiWeb",
        "Cộng đồng chia sẻ sẵn rất nhiều bộ thẻ chất lượng"
      ],
      "cons": [
        "Bản iOS (AnkiMobile) có tính phí mua 1 lần để ủng hộ tác giả (có thể dùng bản web Safari thay thế miễn phí)"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "zotero",
      "name": "Zotero",
      "category": "office-study",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux",
        "Web"
      ],
      "tagline": "Lưu trữ bài báo khoa học và tự động tạo danh mục tài liệu tham khảo (IEEE, APA) cho khóa luận, đồ án.",
      "games_or_use": [
        "Làm khóa luận tốt nghiệp",
        "Nghiên cứu khoa học",
        "Quản lý file PDF học thuật"
      ],
      "url": "https://www.zotero.org/",
      "rating": 4.9,
      "downloads": 680000,
      "featured": false,
      "guide_steps": [
        "Cài Zotero Desktop và tiện ích Zotero Connector trên trình duyệt.",
        "Khi đọc bài báo/sách trên Google Scholar hoặc IEEE, bấm 1 nút Connector để lưu vào thư viện.",
        "Trong Word hoặc Google Docs, dùng plugin Zotero để chèn trích dẫn tự động đúng chuẩn APA/IEEE."
      ],
      "pros": [
        "Tiết kiệm hàng ngày trời gõ tay tài liệu tham khảo cho sinh viên",
        "Miễn phí mã nguồn mở",
        "Tự nhận diện metadata từ file PDF"
      ],
      "cons": [
        "Dung lượng lưu trữ file PDF trên mây miễn phí giới hạn 300MB (nội dung văn bản không giới hạn)"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "excalidraw",
      "name": "Excalidraw",
      "category": "office-study",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Web"
      ],
      "tagline": "Bảng trắng vẽ sơ đồ, lưu đồ quy trình và kiến trúc hệ thống kiểu nét vẽ tay cực đẹp ngay trên web.",
      "games_or_use": [
        "Vẽ flowchart/sơ đồ tư duy",
        "Thảo luận nhóm trực tuyến",
        "Minh họa bài giảng/blog"
      ],
      "url": "https://excalidraw.com/",
      "rating": 4.9,
      "downloads": 760000,
      "featured": false,
      "guide_steps": [
        "Mở excalidraw.com (không cần đăng nhập vẫn vẽ và xuất ảnh ngay được).",
        "Dùng các công cụ hình khối, mũi tên và kho thư viện icon có sẵn.",
        "Bấm Live Collaboration để gửi link cho đồng đội vào vẽ chung thời gian thực."
      ],
      "pros": [
        "Mở lên là vẽ ngay, cực nhanh và mượt",
        "Nét vẽ tay nhìn thân thiện, dễ đọc",
        "Miễn phí 100%, hỗ trợ xuất PNG/SVG"
      ],
      "cons": [
        "Lưu trực tiếp trong trình duyệt nên nhớ xuất file .excalidraw nếu đổi máy"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "draw-io",
      "name": "draw.io (diagrams.net)",
      "category": "office-study",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Vẽ mọi loại sơ đồ kỹ thuật (UML, ERD, mạng, sơ đồ tổ chức) miễn phí hoàn toàn, lưu thẳng vào Google Drive.",
      "games_or_use": [
        "Đồ án CNTT (UML/ERD)",
        "Sơ đồ quy trình công ty",
        "Thiết kế sơ đồ mạng"
      ],
      "url": "https://app.diagrams.net/",
      "rating": 4.9,
      "downloads": 1180000,
      "featured": false,
      "guide_steps": [
        "Mở app.diagrams.net và chọn nơi lưu file (Google Drive, OneDrive hoặc máy tính).",
        "Chọn mẫu sơ đồ cần vẽ (Flowchart, UML, AWS/Network, Org Chart).",
        "Kéo thả khối, nối dây và xuất ra PNG/PDF/SVG độ nét cao."
      ],
      "pros": [
        "Hoàn toàn miễn phí không giới hạn tính năng",
        "Tích hợp mượt với Google Drive và VS Code",
        "Hỗ trợ hàng trăm bộ ký hiệu chuẩn kỹ thuật"
      ],
      "cons": [
        "Giao diện nhiều nút công cụ hơn Excalidraw"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "trello",
      "name": "Trello",
      "category": "office-study",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Mobile"
      ],
      "tagline": "Quản lý tiến độ công việc cá nhân và team nhỏ theo bảng thẻ Kanban kéo-thả cực kỳ trực quan.",
      "games_or_use": [
        "Chia việc bài tập nhóm",
        "Theo dõi lịch đăng content",
        "Quản lý dự án nhỏ"
      ],
      "url": "https://trello.com/",
      "rating": 4.7,
      "downloads": 1450000,
      "featured": false,
      "guide_steps": [
        "Đăng nhập trello.com và tạo 1 bảng mới với 3 cột: Cần làm — Đang làm — Đã xong.",
        "Tạo thẻ cho từng đầu việc, gắn hạn chót (Due date) và người phụ trách.",
        "Kéo thẻ qua lại giữa các cột để cả nhóm nắm tiến độ ngay lập tức."
      ],
      "pros": [
        "Cực dễ làm quen trong 5 phút",
        "Gói Free cho phép tạo không giới hạn thẻ và tới 10 bảng mỗi workspace",
        "App điện thoại thông báo nhắc việc tiện lợi"
      ],
      "cons": [
        "Quản lý dự án quy mô rất lớn nhiều phụ thuộc chéo sẽ không sâu bằng Jira/ClickUp"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "figma",
      "name": "Figma",
      "category": "design-media",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS"
      ],
      "tagline": "Công cụ thiết kế giao diện web/app, banner mạng xã hội và làm việc nhóm trực tuyến số 1 hiện nay.",
      "games_or_use": [
        "Thiết kế UI/UX Web & App",
        "Thiết kế banner/poster sắc nét",
        "Làm slide/prototype tương tác"
      ],
      "url": "https://www.figma.com/",
      "rating": 4.9,
      "downloads": 1820000,
      "featured": true,
      "guide_steps": [
        "Đăng ký tài khoản miễn phí tại figma.com (bản Starter Free dùng rất rộng rãi cho cá nhân).",
        "Tạo Frame theo kích thước cần thiết hoặc tìm UI Kit miễn phí trên Figma Community.",
        "Dùng Auto Layout để căn chỉnh khoảng cách đều tăm tắp và xuất ảnh PNG/SVG/PDF."
      ],
      "pros": [
        "Chạy mượt ngay trên trình duyệt, đa người cùng sửa 1 file",
        "Hệ sinh thái plugin và UI Kit cộng đồng khổng lồ",
        "Chuẩn công nghiệp của ngành thiết kế sản phẩm"
      ],
      "cons": [
        "Cần làm quen khái niệm Frame, Component và Auto Layout"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "vs-code",
      "name": "Visual Studio Code",
      "category": "dev-tech",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Windows",
        "macOS",
        "Linux",
        "Web"
      ],
      "tagline": "Trình soạn thảo code phổ biến nhất thế giới: nhẹ, hỗ trợ mọi ngôn ngữ lập trình và hàng nghìn extension.",
      "games_or_use": [
        "Lập trình Web/Python/JS",
        "Sửa file cấu hình/JSON",
        "Dùng Git trực quan"
      ],
      "url": "https://code.visualstudio.com/",
      "rating": 4.9,
      "downloads": 2400000,
      "featured": true,
      "guide_steps": [
        "Tải và cài đặt VS Code từ code.visualstudio.com.",
        "Mở mục Extensions (Ctrl+Shift+X) để cài gói ngôn ngữ bạn dùng (Python, ESLint, Prettier).",
        "Mở thư mục dự án và dùng Terminal tích hợp (Ctrl+`) để chạy lệnh ngay trong editor."
      ],
      "pros": [
        "Miễn phí 100%, hệ sinh thái tiện ích lớn nhất",
        "Tích hợp sẵn Git, Debug và Terminal",
        "Có cả bản chạy trên web tại vscode.dev"
      ],
      "cons": [
        "Cài quá nhiều extension cùng lúc có thể làm tăng mức ngốn RAM"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "github",
      "name": "GitHub",
      "category": "dev-tech",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Mobile"
      ],
      "tagline": "Lưu trữ mã nguồn không giới hạn repo riêng tư/công khai, cộng tác nhóm và chạy web tĩnh GitHub Pages miễn phí.",
      "games_or_use": [
        "Lưu trữ code an toàn",
        "Host web tĩnh miễn phí (GitHub Pages)",
        "Tự động hóa CI/CD"
      ],
      "url": "https://github.com/",
      "rating": 4.9,
      "downloads": 2300000,
      "featured": false,
      "guide_steps": [
        "Tạo tài khoản miễn phí trên github.com.",
        "Tạo Repository mới (Public hoặc Private) để đẩy code từ máy tính lên lưu trữ an toàn.",
        "Với web HTML/CSS/JS tĩnh, bật Settings > Pages để đưa web lên mạng miễn phí."
      ],
      "pros": [
        "Miễn phí gần như toàn bộ tính năng cho cá nhân và nhóm nhỏ",
        "Tích hợp GitHub Pages + Actions cực kỳ tiện",
        "Chuẩn mực hồ sơ năng lực của lập trình viên"
      ],
      "cons": [
        "GitHub Pages miễn phí chỉ dành cho web tĩnh, không chạy backend server"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "cloudflare-pages",
      "name": "Cloudflare Pages",
      "category": "dev-tech",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Đưa web tĩnh lên mạng miễn phí với băng thông không giới hạn, SSL tự động và tốc độ CDN toàn cầu cực nhanh.",
      "games_or_use": [
        "Deploy Landing Page / Blog",
        "Host React/Vue/HTML tĩnh 0đ",
        "Kết hợp tên miền riêng"
      ],
      "url": "https://pages.cloudflare.com/",
      "rating": 4.9,
      "downloads": 840000,
      "featured": false,
      "guide_steps": [
        "Đăng nhập Cloudflare Dashboard và chọn Workers & Pages > Create.",
        "Kết nối thẳng với repo GitHub của bạn (hoặc kéo thả thư mục web tĩnh).",
        "Mỗi lần bạn push code mới lên GitHub, web tự động cập nhật trong ~30 giây."
      ],
      "pros": [
        "Băng thông miễn phí không giới hạn (khác với nhiều nền tảng giới hạn 100GB)",
        "Tốc độ tải tại Việt Nam rất nhanh nhờ CDN Cloudflare",
        "Cho phép dùng cho cả dự án thương mại"
      ],
      "cons": [
        "Chỉ phù hợp web tĩnh hoặc kết hợp Cloudflare Workers serverless"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "n8n",
      "name": "n8n",
      "category": "dev-tech",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Tự động hóa quy trình kéo-thả (kết nối Telegram, Gmail, Google Sheets, AI) có thể tự cài miễn phí không giới hạn.",
      "games_or_use": [
        "Tự động hóa công việc lặp lại",
        "Bot thông báo Telegram/Slack",
        "Kết nối AI với Google Sheets"
      ],
      "url": "https://n8n.io/",
      "rating": 4.9,
      "downloads": 690000,
      "featured": true,
      "guide_steps": [
        "Chạy n8n cục bộ bằng Docker hoặc Node.js (`npx n8n`) hoàn toàn miễn phí.",
        "Kéo thả Trigger (Lịch chạy / Webhook) nối với các node Gmail, Sheets hoặc HTTP Request.",
        "Kích hoạt workflow để hệ thống tự chạy nền giúp bạn."
      ],
      "pros": [
        "Không bị giới hạn số bước/lượt chạy đắt đỏ như Zapier nếu tự host",
        "Hỗ trợ hàng trăm tích hợp và viết thêm code JS/Python",
        "Có sẵn node AI Agent"
      ],
      "cons": [
        "Bản Cloud của hãng tính phí sau thời gian dùng thử; để 0đ cần tự chạy trên máy hoặc VPS"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "hoppscotch",
      "name": "Hoppscotch",
      "category": "dev-tech",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Công cụ test API siêu nhẹ chạy thẳng trên trình duyệt, mã nguồn mở thay thế Postman không cần đăng nhập ép buộc.",
      "games_or_use": [
        "Test REST / GraphQL / WebSocket API",
        "Thay thế Postman nhẹ máy",
        "Chia sẻ request nhanh"
      ],
      "url": "https://hoppscotch.io/",
      "rating": 4.8,
      "downloads": 520000,
      "featured": false,
      "guide_steps": [
        "Mở hoppscotch.io trên trình duyệt (hoặc cài bản Desktop app).",
        "Chọn phương thức GET/POST, dán URL API và header cần gửi.",
        "Nếu test API localhost trên máy, cài thêm Hoppscotch Browser Extension hoặc dùng bản Desktop."
      ],
      "pros": [
        "Mở lên trong 1 giây, cực nhẹ",
        "Không ép đăng nhập cloud như Postman mới",
        "Mã nguồn mở hoàn toàn"
      ],
      "cons": [
        "Test API nội bộ trên trình duyệt cần cài thêm extension để vượt CORS"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "supabase",
      "name": "Supabase",
      "category": "dev-tech",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Backend mã nguồn mở cho làm web/app cực nhanh: có sẵn Database PostgreSQL, đăng nhập người dùng và lưu trữ file.",
      "games_or_use": [
        "Làm MVP Micro-SaaS",
        "Database PostgreSQL miễn phí",
        "Xác thực đăng nhập Google/Email"
      ],
      "url": "https://supabase.com/",
      "rating": 4.9,
      "downloads": 910000,
      "featured": false,
      "guide_steps": [
        "Đăng nhập supabase.com bằng GitHub và tạo Project mới (gói Free cho 2 project đang chạy).",
        "Tạo bảng dữ liệu trực quan giống Excel trong Table Editor.",
        "Copy URL và Anon Key vào ứng dụng Frontend/Backend để đọc ghi dữ liệu ngay."
      ],
      "pros": [
        "Thay thế Firebase nhưng dùng PostgreSQL chuẩn mực",
        "Tích hợp sẵn Auth, Storage và API tự động",
        "Gói Free đủ cho dự án nhỏ thử nghiệm"
      ],
      "cons": [
        "Project gói Free sẽ tự tạm ngủ nếu 7 ngày không có truy cập"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "vercel",
      "name": "Vercel",
      "category": "dev-tech",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web"
      ],
      "tagline": "Triển khai website Next.js, React, Astro hoặc web tĩnh từ GitHub lên mạng chỉ trong vài cú click.",
      "games_or_use": [
        "Deploy Next.js / React",
        "Preview tự động mỗi Pull Request",
        "Làm portfolio lập trình viên"
      ],
      "url": "https://vercel.com/",
      "rating": 4.8,
      "downloads": 1350000,
      "featured": false,
      "guide_steps": [
        "Đăng nhập vercel.com bằng tài khoản GitHub.",
        "Chọn Add New > Project và chọn repo muốn đưa lên mạng.",
        "Bấm Deploy — mỗi lần sửa code push lên là có link preview riêng để kiểm tra."
      ],
      "pros": [
        "Trải nghiệm deploy mượt nhất cho dự án Frontend/Next.js",
        "Tự động tạo link preview cho từng nhánh Git",
        "SSL và CDN tự động"
      ],
      "cons": [
        "Gói Hobby miễn phí chỉ dành cho dự án cá nhân phi thương mại"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "tabler-icons",
      "name": "Tabler Icons",
      "category": "dev-tech",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Web"
      ],
      "tagline": "Hơn 5.000 icon SVG sắc nét miễn phí chuẩn MIT cho làm web, thiết kế slide, app và Figma.",
      "games_or_use": [
        "Icon làm web/dashboard",
        "Chèn SVG vào Canva/Figma/Slide",
        "Dùng cho dự án React/HTML"
      ],
      "url": "https://tabler.io/icons",
      "rating": 4.9,
      "downloads": 470000,
      "featured": false,
      "guide_steps": [
        "Truy cập tabler.io/icons và tìm tên biểu tượng bằng tiếng Anh.",
        "Chỉnh độ dày nét (Stroke) và kích thước trực tiếp ở thanh công cụ bên trên.",
        "Bấm 1 click để copy mã SVG hoặc tải file SVG/PNG về dùng."
      ],
      "pros": [
        "Nét đồng bộ cực đẹp, số lượng icon rất lớn",
        "Giấy phép MIT dùng tự do cho mọi dự án kể cả thương mại",
        "Không cần đăng nhập"
      ],
      "cons": [
        "Tìm kiếm bằng từ khóa tiếng Anh"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "tailwind-css",
      "name": "Tailwind CSS",
      "category": "dev-tech",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Web"
      ],
      "tagline": "Framework CSS tiện ích giúp xây dựng giao diện web hiện đại, chuẩn responsive nhanh gấp nhiều lần.",
      "games_or_use": [
        "Làm giao diện web nhanh",
        "Dựng Landing Page",
        "Tạo hệ thống Design System"
      ],
      "url": "https://tailwindcss.com/",
      "rating": 4.9,
      "downloads": 1600000,
      "featured": false,
      "guide_steps": [
        "Cài qua npm cho dự án React/Next/Vite hoặc nhúng nhanh Play CDN để thử nghiệm.",
        "Dùng trực tiếp các class như flex, grid, p-4, rounded-xl ngay trong HTML/JSX.",
        "Tham khảo tài liệu tra cứu màu sắc và breakpoint có sẵn trên tailwindcss.com."
      ],
      "pros": [
        "Tốc độ dựng UI rất nhanh, không phải đặt tên class CSS tràn lan",
        "Tài liệu tra cứu trực quan cực tốt",
        "File CSS xuất ra rất gọn nhẹ"
      ],
      "cons": [
        "Mã HTML/JSX ban đầu trông khá dài class nếu chưa quen"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "localsend",
      "name": "LocalSend",
      "category": "pc-utilities",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux",
        "Mobile"
      ],
      "tagline": "Gửi ảnh, video, file dung lượng lớn giữa iPhone, Android, Windows và MacBook qua Wi-Fi như AirDrop miễn phí.",
      "games_or_use": [
        "Gửi ảnh/video từ điện thoại sang PC",
        "Không giảm chất lượng ảnh như Zalo",
        "Truyền file không cần dây cáp"
      ],
      "url": "https://localsend.org/",
      "rating": 4.9,
      "downloads": 920000,
      "featured": true,
      "guide_steps": [
        "Cài LocalSend trên cả điện thoại và máy tính (kết nối chung 1 mạng Wi-Fi).",
        "Mở app ở cả 2 máy, chọn file cần gửi và bấm vào tên thiết bị nhận hiện ra.",
        "Bấm Chấp nhận ở máy nhận — file truyền tốc độ cao ngang mạng nội bộ, giữ nguyên 100% chất lượng."
      ],
      "pros": [
        "Thay thế hoàn hảo AirDrop đa nền tảng",
        "Không giới hạn dung lượng, không nén mờ ảnh/video",
        "Miễn phí mã nguồn mở, không quảng cáo"
      ],
      "cons": [
        "Hai thiết bị cần nằm trong cùng mạng Wi-Fi / mạng LAN"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "everything-search",
      "name": "Everything",
      "category": "pc-utilities",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Windows"
      ],
      "tagline": "Tìm bất kỳ file hay thư mục nào trong hàng triệu file trên Windows chỉ trong 0.1 giây (nhanh gấp trăm lần Windows Search).",
      "games_or_use": [
        "Tìm file thất lạc trên PC",
        "Lọc file dung lượng lớn",
        "Dùng hàng ngày cho dân văn phòng"
      ],
      "url": "https://www.voidtools.com/",
      "rating": 4.9,
      "downloads": 1350000,
      "featured": true,
      "guide_steps": [
        "Tải bản cài đặt từ voidtools.com.",
        "Mở app lần đầu (chỉ mất vài giây để lập chỉ mục toàn bộ ổ cứng NTFS).",
        "Gõ tên file hoặc phần mở rộng (VD: *.pdf hoặc size:>1gb) để thấy kết quả tức thì."
      ],
      "pros": [
        "Tìm kiếm tức thì gần như không có độ trễ",
        "Siêu nhẹ, chỉ tốn vài MB RAM",
        "Hoàn toàn miễn phí"
      ],
      "cons": [
        "Chỉ tìm theo tên/kích thước/ngày sửa file (không tìm nội dung bên trong văn bản)"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "7-zip",
      "name": "7-Zip",
      "category": "pc-utilities",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Nén và giải nén mọi định dạng (.zip, .rar, .7z, .tar) siêu nhẹ, không bao giờ hiện popup đòi mua bản quyền.",
      "games_or_use": [
        "Giải nén file tải về",
        "Nén file dung lượng nhỏ hơn ZIP",
        "Đặt mật khẩu file nén an toàn"
      ],
      "url": "https://www.7-zip.org/",
      "rating": 4.9,
      "downloads": 2100000,
      "featured": false,
      "guide_steps": [
        "Tải bản 64-bit x64 từ 7-zip.org.",
        "Chuột phải vào file .rar hoặc .zip bất kỳ > 7-Zip > Extract Here / Extract to.",
        "Khi nén file quan trọng, chọn định dạng .7z và đặt mật khẩu mã hóa AES-256."
      ],
      "pros": [
        "Thay thế WinRAR sạch sẽ, không hiện bảng nhắc mua bản quyền",
        "Tỉ lệ nén định dạng .7z rất cao",
        "Nhẹ, mã nguồn mở uy tín"
      ],
      "cons": [
        "Icon giao diện đơn giản cổ điển"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "windirstat",
      "name": "WinDirStat",
      "category": "pc-utilities",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows"
      ],
      "tagline": "Quét ổ cứng xem thư mục hay file rác nào đang ngốn hàng chục GB dung lượng bằng bản đồ khối trực quan.",
      "games_or_use": [
        "Giải phóng ổ C bị đầy đỏ",
        "Tìm file quay video/cache game quên xóa",
        "Dọn dẹp ổ SSD"
      ],
      "url": "https://windirstat.net/",
      "rating": 4.8,
      "downloads": 870000,
      "featured": false,
      "guide_steps": [
        "Tải và mở WinDirStat từ windirstat.net.",
        "Chọn ổ đĩa cần kiểm tra (thường là ổ C) và chờ khoảng 30–60 giây để quét.",
        "Xem các ô màu lớn nhất ở nửa dưới màn hình — bấm vào để biết chính xác file gì đang chiếm chỗ."
      ],
      "pros": [
        "Nhìn phát biết ngay file nặng nằm ở thư mục nào",
        "Miễn phí mã nguồn mở",
        "An toàn, không tự ý xóa nhầm file hệ thống"
      ],
      "cons": [
        "Quét chậm hơn một chút trên ổ cứng HDD dung lượng lớn"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "bleachbit",
      "name": "BleachBit",
      "category": "pc-utilities",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "Linux"
      ],
      "tagline": "Dọn sạch file tạm, bộ nhớ đệm trình duyệt và rác hệ thống mã nguồn mở, thay thế CCleaner không quảng cáo.",
      "games_or_use": [
        "Dọn rác Windows sạch sẽ",
        "Xóa cache trình duyệt/app",
        "Thay thế CCleaner"
      ],
      "url": "https://www.bleachbit.org/",
      "rating": 4.7,
      "downloads": 540000,
      "featured": false,
      "guide_steps": [
        "Tải BleachBit (có cả bản Portable) từ bleachbit.org.",
        "Tick chọn các mục an toàn như Temporary files, Cache trình duyệt (tránh tick mục mật khẩu đã lưu).",
        "Bấm Preview để xem dung lượng sẽ giải phóng trước rồi mới bấm Clean."
      ],
      "pros": [
        "Không cài kèm phần mềm rác hay pop-up hù dọa mua bản Pro",
        "Mã nguồn mở minh bạch",
        "Có chế độ Preview kiểm tra trước"
      ],
      "cons": [
        "Nên đọc kỹ các mục trước khi tick xóa lịch sử/cookies trình duyệt"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "bitwarden",
      "name": "Bitwarden",
      "category": "pc-utilities",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Linux",
        "Mobile"
      ],
      "tagline": "Trình quản lý mật khẩu mã nguồn mở bảo mật cao: tự tạo mật khẩu mạnh, tự điền và đồng bộ miễn phí mọi thiết bị.",
      "games_or_use": [
        "Quản lý hàng trăm tài khoản an toàn",
        "Tự điền mật khẩu trên điện thoại & PC",
        "Chống lộ mật khẩu dùng chung"
      ],
      "url": "https://bitwarden.com/",
      "rating": 4.9,
      "downloads": 1250000,
      "featured": true,
      "guide_steps": [
        "Đăng ký tài khoản miễn phí trên bitwarden.com và đặt một Mật khẩu Chính (Master Password) thật mạnh dễ nhớ.",
        "Cài extension Bitwarden lên trình duyệt và app trên điện thoại.",
        "Lưu các tài khoản vào két sắt — gói Free hỗ trợ đồng bộ không giới hạn thiết bị."
      ],
      "pros": [
        "Không giới hạn số thiết bị đồng bộ ở bản Free",
        "Mã nguồn mở được kiểm toán bảo mật độc lập",
        "Tự điền nhanh trên cả iOS/Android/Chrome"
      ],
      "cons": [
        "Nếu quên Master Password sẽ không thể khôi phục dữ liệu (nên ghi ra giấy cất kỹ)"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "keepassxc",
      "name": "KeePassXC",
      "category": "pc-utilities",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Két sắt lưu mật khẩu hoàn toàn offline trên máy bạn — không cần tạo tài khoản online, mã hóa cực mạnh.",
      "games_or_use": [
        "Lưu mật khẩu quan trọng offline",
        "Quản lý mã 2FA (TOTP)",
        "Bảo mật tối đa không qua cloud"
      ],
      "url": "https://keepassxc.org/",
      "rating": 4.9,
      "downloads": 610000,
      "featured": false,
      "guide_steps": [
        "Tải KeePassXC từ keepassxc.org.",
        "Tạo file cơ sở dữ liệu `.kdbx` lưu trên máy (hoặc đặt vào Google Drive/OneDrive cá nhân để đồng bộ).",
        "Thêm các mật khẩu, key phần mềm hoặc mã 2FA vào quản lý tập trung."
      ],
      "pros": [
        "Dữ liệu nằm 100% trong 1 file mã hóa của riêng bạn",
        "Hoàn toàn miễn phí, không bao giờ thu phí thuê bao",
        "Hỗ trợ tự tạo mã 2FA"
      ],
      "cons": [
        "Muốn dùng trên nhiều máy phải tự đồng bộ file `.kdbx` qua USB hoặc cloud cá nhân"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "proton-vpn",
      "name": "Proton VPN",
      "category": "pc-utilities",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Windows",
        "macOS",
        "Linux",
        "Mobile"
      ],
      "tagline": "VPN uy tín từ Thụy Sĩ có gói Free không giới hạn dung lượng data, không bán dữ liệu người dùng và không quảng cáo.",
      "games_or_use": [
        "Bảo mật khi dùng Wi-Fi công cộng",
        "Truy cập trang web bị chặn/đứt cáp",
        "VPN miễn phí không giới hạn GB"
      ],
      "url": "https://protonvpn.com/",
      "rating": 4.8,
      "downloads": 1420000,
      "featured": false,
      "guide_steps": [
        "Tạo tài khoản miễn phí tại protonvpn.com và tải app cho PC hoặc điện thoại.",
        "Đăng nhập và bấm Quick Connect để tự chọn máy chủ miễn phí nhanh nhất.",
        "Dùng thoải mái không bị cắt băng thông giữa chừng vì hết 10GB như nhiều VPN free khác."
      ],
      "pros": [
        "Bản Free KHÔNG giới hạn dung lượng data hàng tháng",
        "Chính sách không lưu nhật ký (No-logs) rõ ràng, mã nguồn mở",
        "Không chèn quảng cáo rác"
      ],
      "cons": [
        "Bản Free không cho tự chọn chính xác quốc gia và không tối ưu cho tải torrent"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "geogebra",
      "name": "GeoGebra",
      "category": "office-study",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web",
        "Windows",
        "macOS",
        "Mobile"
      ],
      "tagline": "Vẽ đồ thị hàm số, hình học không gian 3D và giải phương trình trực quan miễn phí cho học sinh & giáo viên.",
      "games_or_use": [
        "Học sinh giải Toán",
        "Giáo viên minh họa bài giảng",
        "Hình học 2D/3D"
      ],
      "url": "https://www.geogebra.org/",
      "rating": 4.9,
      "downloads": 1600000,
      "featured": false,
      "guide_steps": [
        "Mở geogebra.org/calculator (chạy ngay trên web hoặc app điện thoại).",
        "Nhập phương trình hàm số (VD: y = x^2 - 4x + 3) hoặc chọn công cụ dựng hình.",
        "Xuất ảnh đồ thị sắc nét chèn vào bài giảng PowerPoint hoặc bài tập."
      ],
      "pros": [
        "Miễn phí hoàn toàn không quảng cáo",
        "Trực quan hóa hình học không gian và đồ thị rất dễ hiểu",
        "Có kho bài giảng mẫu cộng đồng"
      ],
      "cons": [
        "Phần dựng hình 3D nâng cao cần làm quen thanh công cụ khoảng 10 phút"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "wolframalpha",
      "name": "Wolfram|Alpha",
      "category": "office-study",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Mobile"
      ],
      "tagline": "Động cơ tính toán tri thức giúp giải phương trình, tích phân, hóa học và kiểm tra kết quả bài tập chính xác.",
      "games_or_use": [
        "Giải Toán cao cấp/THPT",
        "Tính toán Vật lý/Hóa học",
        "Kiểm tra đáp án"
      ],
      "url": "https://www.wolframalpha.com/",
      "rating": 4.8,
      "downloads": 1300000,
      "featured": false,
      "guide_steps": [
        "Truy cập wolframalpha.com.",
        "Nhập biểu thức toán học cần giải (VD: solve x^2 - 5x + 6 = 0 hoặc integrate sin(x) dx).",
        "Xem kết quả chính xác, đồ thị và các dạng biến đổi tương đương bên dưới."
      ],
      "pros": [
        "Tính toán toán học chính xác tuyệt đối, không bịa số như chatbot thường",
        "Giải được từ đại số đến vi tích phân, ma trận",
        "Dùng ngay trên trình duyệt"
      ],
      "cons": [
        "Xem chi tiết toàn bộ từng bước giải (Step-by-step) dài yêu cầu gói Pro"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "phet",
      "name": "PhET Simulations",
      "category": "office-study",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web"
      ],
      "tagline": "Kho thí nghiệm ảo tương tác môn Vật lý, Hóa học, Toán và Sinh học miễn phí của Đại học Colorado.",
      "games_or_use": [
        "Giáo viên minh họa thí nghiệm",
        "Học sinh tự thực hành Lý/Hóa",
        "Học trực quan STEM"
      ],
      "url": "https://phet.colorado.edu/",
      "rating": 4.9,
      "downloads": 1150000,
      "featured": false,
      "guide_steps": [
        "Vào phet.colorado.edu và đổi ngôn ngữ sang Tiếng Việt ở cuối trang (hỗ trợ rất nhiều bài).",
        "Chọn môn học (Vật lý, Hóa học, Toán học, Khoa học Trái đất) và cấp học.",
        "Bấm chạy mô phỏng trực tiếp trên trình duyệt — kéo thả mạch điện, con lắc hoặc phản ứng hóa học ngay trên lớp."
      ],
      "pros": [
        "Miễn phí 100%, không cần cài đặt",
        "Đã dịch sang tiếng Việt nhiều bài thí nghiệm",
        "Giúp học sinh hiểu bản chất hiện tượng rất nhanh"
      ],
      "cons": [
        "Chủ yếu phục vụ các môn khoa học tự nhiên & toán"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "quizizz",
      "name": "Quizizz",
      "category": "office-study",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Mobile"
      ],
      "tagline": "Giáo viên tạo bài tập trắc nghiệm, tự chấm điểm và có AI hỗ trợ sinh câu hỏi từ file PDF/chủ đề.",
      "games_or_use": [
        "Giáo viên ra bài tập tự động",
        "Kiểm tra nhanh đầu giờ",
        "Học sinh tự luyện trắc nghiệm"
      ],
      "url": "https://quizizz.com/",
      "rating": 4.8,
      "downloads": 1480000,
      "featured": false,
      "guide_steps": [
        "Đăng nhập quizizz.com với vai trò Teacher (Giáo viên).",
        "Bấm Create > Quiz rồi tải lên file tài liệu/PDF hoặc nhập chủ đề để AI gợi ý bộ câu hỏi trắc nghiệm.",
        "Chia sẻ mã phòng để học sinh làm trên điện thoại/máy tính — hệ thống tự chấm điểm và xuất bảng Excel."
      ],
      "pros": [
        "Tiết kiệm rất nhiều thời gian ra đề và chấm bài",
        "Có kho câu hỏi tiếng Việt phong phú do giáo viên chia sẻ",
        "Học sinh làm bài rất hào hứng"
      ],
      "cons": [
        "Một số dạng câu hỏi nâng cao và báo cáo dài hạn thuộc gói School/Super"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "kahoot",
      "name": "Kahoot!",
      "category": "office-study",
      "pricing": "freemium",
      "pricing_label": "Có bản Free",
      "platforms": [
        "Web",
        "Mobile"
      ],
      "tagline": "Tổ chức trò chơi đố vui trắc nghiệm trực tiếp trên màn chiếu lớp học giúp ôn bài sôi nổi.",
      "games_or_use": [
        "Hoạt động ôn bài trên lớp",
        "Giáo viên tạo mini-game",
        "Sinh hoạt câu lạc bộ"
      ],
      "url": "https://kahoot.com/",
      "rating": 4.7,
      "downloads": 1680000,
      "featured": false,
      "guide_steps": [
        "Tạo tài khoản miễn phí trên kahoot.com.",
        "Tạo bộ câu hỏi trắc nghiệm ngắn (10–15 câu) kèm hình ảnh minh họa.",
        "Chiếu mã PIN lên màn hình lớp học để học sinh tham gia trả lời tính điểm theo tốc độ."
      ],
      "pros": [
        "Không khí lớp học cực kỳ sôi động",
        "Học sinh không cần tạo tài khoản vẫn nhập mã PIN chơi được",
        "Xuất bảng xếp hạng tự động"
      ],
      "cons": [
        "Gói Free giới hạn số người chơi đồng thời trong một phòng (khoảng 10–40 tùy loại tài khoản giáo dục)"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "google-classroom",
      "name": "Google Classroom",
      "category": "office-study",
      "pricing": "free",
      "pricing_label": "Free 100%",
      "platforms": [
        "Web",
        "Mobile"
      ],
      "tagline": "Quản lý lớp học, giao bài tập về nhà, thu bài, nhắc hạn nộp và chấm điểm miễn phí bằng tài khoản Google.",
      "games_or_use": [
        "Giáo viên giao & chấm bài",
        "Lưu trữ tài liệu môn học",
        "Quản lý lớp học online"
      ],
      "url": "https://classroom.google.com/",
      "rating": 4.8,
      "downloads": 2100000,
      "featured": false,
      "guide_steps": [
        "Mở classroom.google.com và bấm dấu '+' chọn Tạo lớp học.",
        "Gửi mã lớp cho học sinh tham gia và đăng bài giảng vào mục Bài tập trên lớp.",
        "Đặt hạn nộp (Deadline) và dùng Google Forms gắn kèm nếu muốn trắc nghiệm tự chấm điểm."
      ],
      "pros": [
        "Miễn phí hoàn toàn bằng Gmail, không giới hạn số bài",
        "Tự động sắp xếp file nộp của học sinh vào Google Drive gọn gàng",
        "Học sinh nhận thông báo hạn nộp trên điện thoại"
      ],
      "cons": [
        "Cần học sinh có tài khoản Google để vào lớp"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    },
    {
      "id": "fet-timetable",
      "name": "FET Timetabling",
      "category": "office-study",
      "pricing": "open-source",
      "pricing_label": "Mã nguồn mở",
      "platforms": [
        "Windows",
        "macOS",
        "Linux"
      ],
      "tagline": "Phần mềm mã nguồn mở chuyên xếp thời khóa biểu tự động cho trường học, giáo viên — tránh trùng tiết và tối ưu phòng học.",
      "games_or_use": [
        "Xếp thời khóa biểu trường học",
        "Phân lịch giảng dạy giáo viên",
        "Tránh trùng tiết/phòng học"
      ],
      "url": "https://lalescu.ro/liviu/fet/",
      "rating": 4.8,
      "downloads": 290000,
      "featured": false,
      "guide_steps": [
        "Tải miễn phí FET từ lalescu.ro/liviu/fet/ (hỗ trợ giao diện Tiếng Việt).",
        "Nhập danh sách giáo viên, lớp học, môn học, số tiết/tuần và các ràng buộc (VD: giáo viên A nghỉ sáng thứ 2).",
        "Bấm Generate — thuật toán tự động tính toán và xuất thời khóa biểu hoàn chỉnh ra HTML/Excel."
      ],
      "pros": [
        "Hoàn toàn miễn phí mã nguồn mở, không giới hạn số lớp/giáo viên",
        "Có sẵn ngôn ngữ Tiếng Việt",
        "Xử lý được hàng trăm ràng buộc trùng giờ phức tạp chỉ trong vài giây"
      ],
      "cons": [
        "Giao diện nhiều bảng nhập liệu, người dùng mới cần xem qua ví dụ mẫu lần đầu"
      ],
      "affiliate_url": "",
      "verified_clean": true,
      "added_at": "2026-11-29"
    }
  ],
  "problem_domains": [
    {
      "id": "school-education",
      "name": "Trường học & Học tập",
      "audience": "Học sinh, Sinh viên & Giáo viên",
      "description": "Giải bài tập, luyện viết văn/ngoại ngữ, ra đề tự động và xếp thời khóa biểu.",
      "problems": [
        {
          "id": "student-math-science",
          "title": "Học sinh: Giải Toán, vẽ đồ thị & làm thí nghiệm Lý/Hóa trực quan",
          "description": "Cần kiểm tra đáp án từng bước, vẽ hình học 3D hoặc mô phỏng thí nghiệm khi không có phòng lab.",
          "tool_ids": [
            "geogebra",
            "wolframalpha",
            "phet",
            "chatgpt",
            "gemini-web"
          ]
        },
        {
          "id": "student-essay-study",
          "title": "Học sinh / Sinh viên: Viết văn, sửa ngữ pháp, học từ vựng & làm khóa luận",
          "description": "Thiếu công cụ gợi ý dàn ý viết văn tự nhiên, nhớ từ vựng lâu và tự trích dẫn tài liệu.",
          "tool_ids": [
            "claude",
            "notebooklm",
            "anki",
            "grammarly",
            "deepl",
            "zotero"
          ]
        },
        {
          "id": "teacher-auto-quiz",
          "title": "Giáo viên: Ra đề trắc nghiệm, giao bài tập & chấm điểm tự động",
          "description": "Tốn nhiều giờ soạn câu hỏi, chấm bài thủ công và muốn lớp học tương tác hào hứng hơn.",
          "tool_ids": [
            "quizizz",
            "kahoot",
            "google-classroom",
            "chatgpt",
            "gemini-web"
          ]
        },
        {
          "id": "teacher-schedule-slides",
          "title": "Giáo viên: Xếp thời khóa biểu tự động, làm slide & vẽ sơ đồ bài giảng",
          "description": "Xếp lịch dạy bằng tay dễ trùng tiết hoặc mất cả buổi tối để căn chỉnh PowerPoint.",
          "tool_ids": [
            "fet-timetable",
            "gamma",
            "napkin-ai",
            "canva",
            "excalidraw"
          ]
        }
      ]
    },
    {
      "id": "office-work",
      "name": "Văn phòng & Kinh doanh",
      "audience": "Nhân viên văn phòng, Kế toán, Nhân sự & Quản lý",
      "description": "Xử lý PDF, soạn báo cáo/slide nhanh, ghi biên bản họp và dịch tài liệu.",
      "problems": [
        {
          "id": "office-pdf",
          "title": "Xử lý PDF: Gộp, tách, nén nhẹ gửi email & chuyển sang Word miễn phí",
          "description": "Nhiều web bắt nâng cấp Pro hoặc gắn watermark khi đang cần nộp hồ sơ gấp.",
          "tool_ids": [
            "pdf24-tools",
            "ilovepdf",
            "stirling-pdf"
          ]
        },
        {
          "id": "office-docs-slides",
          "title": "Soạn Word/Excel miễn phí, làm slide báo cáo & sơ đồ quy trình",
          "description": "Không muốn cài bộ Office lậu hoặc cần tạo slide/sơ đồ đẹp trong vài phút.",
          "tool_ids": [
            "libreoffice",
            "gamma",
            "napkin-ai",
            "draw-io",
            "notion"
          ]
        },
        {
          "id": "office-meeting-notes",
          "title": "Họp hành: Chép lời thành văn bản, lưu ghi chú & chia việc cho team",
          "description": "Cần tóm tắt cuộc họp dài, theo dõi deadline nhóm và lưu tài liệu không thất lạc.",
          "tool_ids": [
            "vibe-transcribe",
            "openai-whisper",
            "descript",
            "trello",
            "obsidian"
          ]
        },
        {
          "id": "office-email-research",
          "title": "Viết email tiếng Anh, dịch hợp đồng & tra cứu số liệu có nguồn",
          "description": "Cần câu chữ tự nhiên, đúng ngữ pháp và kiểm chứng được nguồn thông tin.",
          "tool_ids": [
            "deepl",
            "grammarly",
            "perplexity",
            "claude",
            "chatgpt"
          ]
        }
      ]
    },
    {
      "id": "design-creator",
      "name": "Thiết kế, Ảnh & Sáng tạo nội dung",
      "audience": "Designer, TikToker, YouTuber & Người bán hàng online",
      "description": "Làm thumbnail, tách nền ảnh, dựng video không logo, lọc ồn mic và tạo giọng AI.",
      "problems": [
        {
          "id": "creator-image-thumb",
          "title": "Tách nền sản phẩm/nhân vật, làm nét ảnh mờ & thiết kế thumbnail/banner",
          "description": "Cần ảnh đẹp đăng bài/thumbnail mà không muốn cài phần mềm nặng hay bẻ khóa.",
          "tool_ids": [
            "canva",
            "photopea",
            "remove-bg",
            "upscayl",
            "figma"
          ]
        },
        {
          "id": "creator-video-shorts",
          "title": "Dựng video không watermark, cắt clip dọc TikTok/Shorts & tạo phụ đề",
          "description": "Edit video dài trên máy yếu hoặc cắt nhanh highlight thành clip dọc.",
          "tool_ids": [
            "capcut",
            "davinci-resolve",
            "opus-clip",
            "losslesscut",
            "shotcut",
            "kdenlive"
          ]
        },
        {
          "id": "creator-stream-audio",
          "title": "Quay màn hình, dùng điện thoại làm webcam & lọc sạch tiếng ồn micro",
          "description": "Mic bị lọt tiếng quạt/xe cộ hoặc thiếu webcam khi dạy học, họp và livestream.",
          "tool_ids": [
            "obs-studio",
            "vdo-ninja",
            "nvidia-broadcast",
            "krisp",
            "discord-krisp-guide",
            "steelseries-gg-sonar"
          ]
        },
        {
          "id": "creator-voice-music",
          "title": "Tạo giọng lồng tiếng AI tiếng Việt, nhạc nền không bản quyền & SFX",
          "description": "Muốn làm video không cần tự thu âm hay lo bị đánh gậy bản quyền âm thanh.",
          "tool_ids": [
            "clipchamp",
            "elevenlabs",
            "suno",
            "udio",
            "freesound",
            "ideogram",
            "leonardo-ai"
          ]
        }
      ]
    },
    {
      "id": "dev-automation",
      "name": "Lập trình, Web & Tự động hóa",
      "audience": "Lập trình viên, Sinh viên IT & Người làm Automation",
      "description": "Soạn code, test API, đưa web lên mạng 0đ và tự động hóa quy trình.",
      "problems": [
        {
          "id": "dev-coding-api",
          "title": "Viết code mượt, lưu trữ Git & test API nhẹ máy không cần đăng nhập ép buộc",
          "description": "Cần bộ công cụ dev chuẩn mực, nhẹ và tiện thao tác hàng ngày.",
          "tool_ids": [
            "vs-code",
            "github",
            "hoppscotch",
            "microsoft-powertoys"
          ]
        },
        {
          "id": "dev-free-hosting",
          "title": "Đưa website lên mạng miễn phí 0đ & dựng Backend/UI nhanh",
          "description": "Làm đồ án, portfolio hoặc landing page kiếm tiền mà không tốn tiền thuê server.",
          "tool_ids": [
            "cloudflare-pages",
            "vercel",
            "supabase",
            "tailwind-css",
            "tabler-icons"
          ]
        },
        {
          "id": "dev-workflow-ai",
          "title": "Tự động hóa công việc lặp lại & tích hợp AI vào quy trình",
          "description": "Muốn nối Telegram, Gmail, Google Sheets, AI chạy tự động mà không tốn phí Zapier.",
          "tool_ids": [
            "n8n",
            "google-ai-studio",
            "sharex"
          ]
        }
      ]
    },
    {
      "id": "pc-security",
      "name": "Máy tính, Tốc độ & Bảo mật",
      "audience": "Mọi người dùng Windows, macOS, Laptop & Điện thoại",
      "description": "Gửi file không dây, dọn ổ C đầy, kiểm tra phần cứng và bảo vệ mật khẩu.",
      "problems": [
        {
          "id": "pc-transfer-search",
          "title": "Gửi ảnh/video nét nguyên bản từ điện thoại sang PC & tìm file thất lạc",
          "description": "Gửi qua app chat hay bị nén mờ hoặc tìm file trên Windows quá chậm.",
          "tool_ids": [
            "localsend",
            "everything-search",
            "7-zip"
          ]
        },
        {
          "id": "pc-cleanup-health",
          "title": "Ổ C báo đỏ đầy dung lượng, máy chậm & cần kiểm tra sức khỏe SSD",
          "description": "Không biết thư mục nào đang chiếm hàng chục GB rác hoặc SSD sắp hỏng.",
          "tool_ids": [
            "windirstat",
            "bleachbit",
            "crystaldiskinfo",
            "ddu",
            "process-lasso"
          ]
        },
        {
          "id": "pc-hardware-temp",
          "title": "Kiểm tra máy cũ khi mua, đo nhiệt độ nóng & chỉnh tốc độ quạt êm hơn",
          "description": "Laptop/PC kêu to, nóng ran hoặc cần soi thông số CPU/VGA thật trước khi mua.",
          "tool_ids": [
            "hwinfo64",
            "cpu-z",
            "gpu-z",
            "fan-control",
            "latencymon",
            "openrgb"
          ]
        },
        {
          "id": "pc-privacy-remote",
          "title": "Hay quên mật khẩu, sợ lộ tài khoản & cần điều khiển PC từ xa",
          "description": "Dùng chung 1 mật khẩu cho mọi web rất nguy hiểm hoặc muốn truy cập máy nhà từ xa.",
          "tool_ids": [
            "bitwarden",
            "keepassxc",
            "proton-vpn",
            "sunshine",
            "moonlight",
            "parsec"
          ]
        }
      ]
    },
    {
      "id": "gaming-hub",
      "name": "Game thủ, Mod & Giải trí",
      "audience": "Game thủ PC, Mobile & Cộng đồng Modder",
      "description": "Soi stats leo rank, săn deal game bản quyền, tối ưu FPS và tải mod sạch.",
      "problems": [
        {
          "id": "game-rank-meta",
          "title": "Soi lịch sử đấu, cập nhật meta bản vá mới & phân tích lỗi để leo rank",
          "description": "Muốn biết tướng/đội hình nào đang mạnh ở server VN và soi điểm yếu bản thân.",
          "tool_ids": [
            "op-gg",
            "u-gg",
            "porofessor",
            "tracker-gg",
            "metatft",
            "tactics-tools",
            "leetify",
            "liquipedia"
          ]
        },
        {
          "id": "game-deals-fixes",
          "title": "Săn game bản quyền miễn phí/giảm sâu & sửa lỗi game cũ trên Win 11",
          "description": "Tránh mua hớ giá game trên Steam hoặc game mua về bị lỗi crash/không chạy.",
          "tool_ids": [
            "steamdb",
            "gg-deals",
            "isthereanydeal",
            "howlongtobeat",
            "pcgamingwiki",
            "protondb"
          ]
        },
        {
          "id": "game-fps-library",
          "title": "Gom nhiều launcher vào 1 chỗ, đo FPS & cắt nhanh pha highlight đẹp",
          "description": "Quay cả trận bị nặng máy hoặc phải mở 4–5 launcher Steam/Epic cùng lúc.",
          "tool_ids": [
            "playnite",
            "heroic-games-launcher",
            "msi-afterburner",
            "borderless-gaming",
            "capframex",
            "medal-tv"
          ]
        },
        {
          "id": "game-mods-indie",
          "title": "Cài mod Minecraft/RPG sạch không virus & tìm game indie miễn phí hay",
          "description": "Sợ tải nhầm file mod dính mã độc hoặc muốn tìm game nhẹ giải trí cùng bạn.",
          "tool_ids": [
            "modrinth",
            "curseforge",
            "nexus-mods",
            "mod-organizer-2",
            "thunderstore",
            "prismlauncher",
            "reshade",
            "itch-io"
          ]
        }
      ]
    }
  ]
};
