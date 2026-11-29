// Auto-generated from data/tools.json by agent/merge_tools.py
window.GAMERHUB_DATA = {
  "site_name": "GamerHub VN",
  "updated_at": "2026-11-29",
  "categories": [
    {
      "id": "fps-system",
      "name": "Tối ưu FPS & Hệ thống",
      "description": "Đo thông số, giảm nhiệt, gom thư viện game và tối ưu hiệu năng máy."
    },
    {
      "id": "stats-tracker",
      "name": "Check Stats & Tracker",
      "description": "Soi lịch sử đấu, meta, build đồ và theo dõi tiến trình leo rank."
    },
    {
      "id": "mod-resources",
      "name": "Mod & Tài nguyên Game",
      "description": "Kho mod sạch, shader, texture và artwork tùy biến thư viện game."
    },
    {
      "id": "stream-highlight",
      "name": "Quay, Stream & Âm thanh",
      "description": "Quay highlight nhẹ máy, livestream và tinh chỉnh mic/âm thanh gaming."
    },
    {
      "id": "ai-gamer",
      "name": "AI cho Gamer & Creator",
      "description": "Lọc ồn AI, lồng tiếng, tạo nhạc nền và công cụ AI hỗ trợ làm content."
    }
  ],
  "tools": [
    {
      "id": "obs-studio",
      "name": "OBS Studio",
      "category": "stream-highlight",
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
      "category": "stream-highlight",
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
      "featured": true,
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
      "category": "stream-highlight",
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
      "category": "fps-system",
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
      "featured": true,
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
      "category": "fps-system",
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
      "category": "fps-system",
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
      "category": "stats-tracker",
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
      "category": "stats-tracker",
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
      "category": "stats-tracker",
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
      "category": "mod-resources",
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
      "category": "mod-resources",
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
      "category": "mod-resources",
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
      "category": "ai-gamer",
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
      "featured": true,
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
      "category": "ai-gamer",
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
      "category": "ai-gamer",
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
      "category": "stream-highlight",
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
      "category": "fps-system",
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
    }
  ]
};
