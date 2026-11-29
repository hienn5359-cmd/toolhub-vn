(function () {
  "use strict";

  const STORAGE_KEY = "gamerhub_vn_saved_tools_v1";
  const PAGE_SIZE = 24;
  const MAX_COMPARE = 4;

  const CATEGORY_PROBLEMS = {
    "ai-assistant": [
      {
        id: "ai-study-writing",
        label: "Học sinh / SV: Giải bài, viết văn & dịch thuật",
        description: "Gợi ý dàn ý viết văn tự nhiên, sửa ngữ pháp tiếng Anh, học tài liệu dài.",
        toolIds: ["chatgpt", "claude", "gemini-web", "notebooklm", "grammarly", "deepl"],
      },
      {
        id: "ai-slides-research",
        label: "Làm slide thuyết trình, vẽ sơ đồ & tra cứu",
        description: "Tạo slide PowerPoint, infographic quy trình và tìm thông tin có nguồn.",
        toolIds: ["gamma", "napkin-ai", "perplexity", "google-ai-studio"],
      },
      {
        id: "ai-transcribe",
        label: "Chép lời cuộc họp & tạo phụ đề tự động",
        description: "Chuyển giọng nói thành văn bản hoặc file .SRT chạy offline miễn phí.",
        toolIds: ["vibe-transcribe", "openai-whisper"],
      },
    ],
    "office-study": [
      {
        id: "office-pdf",
        label: "Xử lý PDF: Nén, ghép, tách & chuyển Word",
        description: "Nén PDF gửi email hoặc gộp/tách trang không dính watermark.",
        toolIds: ["pdf24-tools", "ilovepdf", "stirling-pdf"],
      },
      {
        id: "student-math-lab",
        label: "Học sinh: Giải Toán, vẽ đồ thị & thí nghiệm Lý/Hóa",
        description: "Kiểm tra kết quả Toán-Lý-Hóa, vẽ hình 3D và mô phỏng thí nghiệm ảo.",
        toolIds: ["geogebra", "wolframalpha", "phet", "anki"],
      },
      {
        id: "teacher-classroom",
        label: "Giáo viên: Ra đề, chấm bài & xếp thời khóa biểu",
        description: "Tạo trắc nghiệm tự chấm điểm, giao bài và xếp lịch dạy tránh trùng tiết.",
        toolIds: ["quizizz", "kahoot", "google-classroom", "fet-timetable"],
      },
      {
        id: "office-docs-notes",
        label: "Soạn thảo, ghi chú, vẽ sơ đồ & chia việc nhóm",
        description: "Thay thế MS Office miễn phí, lưu ghi chú môn học và theo dõi tiến độ.",
        toolIds: ["libreoffice", "notion", "obsidian", "zotero", "excalidraw", "draw-io", "trello"],
      },
    ],
    "design-media": [
      {
        id: "design-thumb",
        label: "Làm thumbnail, tách nền & làm nét ảnh",
        description: "Tạo ảnh bìa, xóa phông sản phẩm và phóng to ảnh mờ không cần cài app nặng.",
        toolIds: ["canva", "photopea", "figma", "remove-bg", "upscayl", "ideogram", "leonardo-ai"],
      },
      {
        id: "design-video",
        label: "Dựng video, cắt clip dọc TikTok & nén file",
        description: "Edit video không logo, cắt nhanh VOD và giảm dung lượng gửi qua mạng.",
        toolIds: ["capcut", "davinci-resolve", "shotcut", "kdenlive", "losslesscut", "handbrake", "opus-clip", "clipchamp"],
      },
      {
        id: "design-audio-stream",
        label: "Quay màn hình, lọc ồn mic & giọng AI/nhạc nền",
        description: "Thu âm sạch tiếng ồn, biến điện thoại thành webcam và tạo nhạc nền.",
        toolIds: ["obs-studio", "vdo-ninja", "nvidia-broadcast", "krisp", "discord-krisp-guide", "steelseries-gg-sonar", "elevenlabs", "suno", "udio", "audacity", "freesound"],
      },
    ],
    "dev-tech": [
      {
        id: "dev-code-api",
        label: "Soạn code, quản lý Git & test API nhẹ máy",
        description: "Bộ công cụ lập trình hàng ngày nhẹ, sạch và tiện thao tác.",
        toolIds: ["vs-code", "github", "hoppscotch", "microsoft-powertoys", "sharex"],
      },
      {
        id: "dev-hosting-db",
        label: "Host web 0đ, dựng UI & tạo Backend nhanh",
        description: "Đưa trang web tĩnh/app lên mạng miễn phí không tốn tiền server.",
        toolIds: ["cloudflare-pages", "vercel", "supabase", "tailwind-css", "tabler-icons"],
      },
      {
        id: "dev-automation",
        label: "Tự động hóa quy trình làm việc",
        description: "Nối Telegram, Gmail, Sheets và AI chạy tự động không mất phí Zapier.",
        toolIds: ["n8n"],
      },
    ],
    "pc-utilities": [
      {
        id: "pc-transfer-find",
        label: "Gửi file không dây, tìm file nhanh & giải nén",
        description: "Chuyển ảnh/video nét nguyên bản từ điện thoại sang PC qua Wi-Fi.",
        toolIds: ["localsend", "everything-search", "7-zip"],
      },
      {
        id: "pc-clean-hardware",
        label: "Dọn ổ C đầy, đo nhiệt độ & chỉnh tốc độ quạt",
        description: "Tìm file chiếm dung lượng, check sức khỏe SSD và giảm nóng máy.",
        toolIds: ["windirstat", "bleachbit", "crystaldiskinfo", "hwinfo64", "cpu-z", "gpu-z", "fan-control", "ddu", "process-lasso"],
      },
      {
        id: "pc-security-remote",
        label: "Lưu mật khẩu, VPN miễn phí & điều khiển PC từ xa",
        description: "Bảo vệ tài khoản an toàn và stream/remote máy tính độ trễ thấp.",
        toolIds: ["bitwarden", "keepassxc", "proton-vpn", "sunshine", "moonlight", "parsec"],
      },
    ],
    "gaming-entertainment": [
      {
        id: "game-stats-rank",
        label: "Soi lịch sử đấu, đội hình meta & leo rank",
        description: "Tra cứu tướng mạnh, tỷ lệ thắng và phân tích điểm yếu trận đấu.",
        toolIds: ["op-gg", "u-gg", "porofessor", "tracker-gg", "metatft", "tactics-tools", "leetify", "liquipedia", "vlr-gg", "dotabuff", "opendota", "faceit"],
      },
      {
        id: "game-deals-fix",
        label: "Săn deal game bản quyền & sửa lỗi game cũ",
        description: "Canh giá sale chạm đáy, săn game free và sửa lỗi crash trên Win 11.",
        toolIds: ["steamdb", "gg-deals", "isthereanydeal", "howlongtobeat", "pcgamingwiki", "protondb"],
      },
      {
        id: "game-fps-mod",
        label: "Gom launcher, đo FPS, cắt highlight & tải mod sạch",
        description: "Quản lý game tập trung, tối ưu hiệu năng và tải mod không virus.",
        toolIds: ["playnite", "heroic-games-launcher", "msi-afterburner", "borderless-gaming", "capframex", "medal-tv", "modrinth", "curseforge", "nexus-mods", "prismlauncher", "itch-io"],
      },
    ],
  };

  const COMPARE_PRESETS = [
    { id: "ai-chat", category: "ai-assistant", label: "Trợ lý AI đa năng", toolIds: ["chatgpt", "claude", "gemini-web", "perplexity"] },
    { id: "ai-slide", category: "ai-assistant", label: "Tạo Slide & Sơ đồ AI", toolIds: ["gamma", "napkin-ai", "notebooklm"] },
    { id: "ai-trans", category: "ai-assistant", label: "Dịch & Chép lời", toolIds: ["deepl", "grammarly", "vibe-transcribe", "openai-whisper"] },
    { id: "pdf", category: "office-study", label: "Xử lý PDF", toolIds: ["pdf24-tools", "ilovepdf", "stirling-pdf"] },
    { id: "notes", category: "office-study", label: "Ghi chú & Ôn thi", toolIds: ["notion", "obsidian", "anki", "zotero"] },
    { id: "school", category: "office-study", label: "Dạy học & Lớp học", toolIds: ["quizizz", "kahoot", "google-classroom", "fet-timetable"] },
    { id: "design", category: "design-media", label: "Ảnh & Thiết kế", toolIds: ["canva", "photopea", "figma"] },
    { id: "video", category: "design-media", label: "Edit & Cắt Video", toolIds: ["capcut", "davinci-resolve", "shotcut", "losslesscut"] },
    { id: "audio", category: "design-media", label: "Lọc ồn & Âm thanh", toolIds: ["nvidia-broadcast", "krisp", "discord-krisp-guide", "steelseries-gg-sonar"] },
    { id: "hosting", category: "dev-tech", label: "Host Web 0đ", toolIds: ["github", "cloudflare-pages", "vercel"] },
    { id: "dev-stack", category: "dev-tech", label: "Code, API & Backend", toolIds: ["vs-code", "hoppscotch", "supabase", "n8n"] },
    { id: "pc", category: "pc-utilities", label: "Kiểm tra & Dọn PC", toolIds: ["hwinfo64", "windirstat", "everything-search", "bleachbit"] },
    { id: "password", category: "pc-utilities", label: "Lưu mật khẩu", toolIds: ["bitwarden", "keepassxc"] },
    { id: "remote", category: "pc-utilities", label: "Điều khiển PC từ xa", toolIds: ["sunshine", "moonlight", "parsec"] },
    { id: "gaming-mod", category: "gaming-entertainment", label: "Mod & Launcher Minecraft", toolIds: ["modrinth", "curseforge", "prismlauncher", "lunar-client"] },
    { id: "gaming-stats", category: "gaming-entertainment", label: "Soi Stats Game", toolIds: ["op-gg", "u-gg", "porofessor", "tracker-gg"] },
    { id: "gaming-deal", category: "gaming-entertainment", label: "Săn Deal Game", toolIds: ["steamdb", "gg-deals", "isthereanydeal"] },
  ];

  const state = {
    data: null,
    category: "all",
    pricing: "all",
    platform: "all",
    sort: "featured",
    query: "",
    onlySaved: false,
    visibleLimit: PAGE_SIZE,
    savedIds: new Set(loadSavedIds()),
    compareIds: [],
    activePresetId: COMPARE_PRESETS[0].id,
    problem: "all",
    activeToolId: null,
  };

  const els = {
    searchInput: document.getElementById("searchInput"),
    statTotalTools: document.getElementById("statTotalTools"),
    statFreeRatio: document.getElementById("statFreeRatio"),
    statUpdatedAt: document.getElementById("statUpdatedAt"),
    problemFilterBar: document.getElementById("problemFilterBar"),
    problemPills: document.getElementById("problemPills"),
    problemBanner: document.getElementById("problemBanner"),
    problemBannerTitle: document.getElementById("problemBannerTitle"),
    problemBannerDesc: document.getElementById("problemBannerDesc"),
    problemCompareBtn: document.getElementById("problemCompareBtn"),
    problemClearBtn: document.getElementById("problemClearBtn"),
    featuredGrid: document.getElementById("featuredGrid"),
    categoryTabs: document.getElementById("categoryTabs"),
    platformSelect: document.getElementById("platformSelect"),
    sortSelect: document.getElementById("sortSelect"),
    toolsGrid: document.getElementById("toolsGrid"),
    paginationBar: document.getElementById("paginationBar"),
    loadMoreBtn: document.getElementById("loadMoreBtn"),
    showAllBtn: document.getElementById("showAllBtn"),
    emptyState: document.getElementById("emptyState"),
    resultSummary: document.getElementById("resultSummary"),
    savedCount: document.getElementById("savedCount"),
    bookmarkFilterBtn: document.getElementById("bookmarkFilterBtn"),
    resetFiltersBtn: document.getElementById("resetFiltersBtn"),
    compareSection: document.getElementById("compare"),
    compareSectionTitle: document.getElementById("compareSectionTitle"),
    comparePresets: document.getElementById("comparePresets"),
    compareTableWrap: document.getElementById("compareTableWrap"),
    compareTray: document.getElementById("compareTray"),
    compareTrayChips: document.getElementById("compareTrayChips"),
    openCompareModalBtn: document.getElementById("openCompareModalBtn"),
    clearCompareBtn: document.getElementById("clearCompareBtn"),
    compareModal: document.getElementById("compareModal"),
    compareModalBody: document.getElementById("compareModalBody"),
    closeCompareModalBtn: document.getElementById("closeCompareModalBtn"),
    toolModal: document.getElementById("toolModal"),
    modalTitle: document.getElementById("modalTitle"),
    modalTagline: document.getElementById("modalTagline"),
    modalBadges: document.getElementById("modalBadges"),
    modalTags: document.getElementById("modalTags"),
    modalGuideSteps: document.getElementById("modalGuideSteps"),
    modalPros: document.getElementById("modalPros"),
    modalCons: document.getElementById("modalCons"),
    modalVisitLink: document.getElementById("modalVisitLink"),
    copyShareBtn: document.getElementById("copyShareBtn"),
    closeToolModalBtn: document.getElementById("closeToolModalBtn"),
    openSuggestBtn: document.getElementById("openSuggestBtn"),
    suggestModal: document.getElementById("suggestModal"),
    closeSuggestModalBtn: document.getElementById("closeSuggestModalBtn"),
    suggestForm: document.getElementById("suggestForm"),
    suggestFeedback: document.getElementById("suggestFeedback"),
    toast: document.getElementById("toast"),
  };

  function loadSavedIds() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function persistSavedIds() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(state.savedIds)));
    } catch {
      // Ignore storage quota / private mode failures gracefully
    }
  }

  function showToast(message) {
    if (!els.toast) return;
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2600);
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    if (typeof url !== "string") return "#";
    const trimmed = url.trim();
    if (trimmed.startsWith("https://") || trimmed.startsWith("http://")) {
      return trimmed;
    }
    return "#";
  }

  function getCategoryName(categoryId) {
    const found = (state.data?.categories || []).find((c) => c.id === categoryId);
    return found ? found.name : categoryId;
  }

  function getOutboundUrl(tool) {
    return safeUrl(tool.affiliate_url || tool.url);
  }

  function formatDownloads(count) {
    const num = Number(count || 0);
    if (num >= 1000000) {
      const m = (num / 1000000).toFixed(1).replace(/\.0$/, "");
      return `${m}M+`;
    }
    if (num >= 1000) {
      const k = (num / 1000).toFixed(num >= 10000 ? 0 : 1).replace(/\.0$/, "");
      return `${k}K+`;
    }
    return String(num);
  }

  async function loadData() {
    if (window.location.protocol !== "file:") {
      try {
        const res = await fetch("data/tools.json", { cache: "no-cache" });
        if (res.ok) {
          return await res.json();
        }
      } catch {
        // Fall through to embedded window.GAMERHUB_DATA
      }
    }
    if (window.GAMERHUB_DATA) {
      return window.GAMERHUB_DATA;
    }
    throw new Error("Không tìm thấy dữ liệu tools.");
  }

  function updateHeaderStats() {
    const tools = state.data.tools || [];
    const freeCount = tools.filter((t) => t.pricing === "free" || t.pricing === "open-source").length;
    const freePct = tools.length ? Math.round((freeCount / tools.length) * 100) : 100;

    els.statTotalTools.textContent = String(tools.length);
    els.statFreeRatio.textContent = `${freePct}% miễn phí`;
    els.statUpdatedAt.textContent = state.data.updated_at || "Hàng tuần";
    els.savedCount.textContent = String(state.savedIds.size);
  }

  function renderCategoryTabs() {
    const tools = state.data.tools || [];
    const counts = { all: tools.length };
    for (const tool of tools) {
      counts[tool.category] = (counts[tool.category] || 0) + 1;
    }

    const tabs = [
      { id: "all", name: "Tất cả" },
      ...(state.data.categories || []),
    ];

    els.categoryTabs.innerHTML = tabs
      .map((cat) => {
        const activeClass = state.category === cat.id ? "is-active" : "";
        const selected = state.category === cat.id ? "true" : "false";
        return `
          <button
            type="button"
            class="cat-tab ${activeClass}"
            role="tab"
            aria-selected="${selected}"
            data-category="${escapeHtml(cat.id)}"
          >
            <span>${escapeHtml(cat.name)}</span>
            <span class="cat-count">${counts[cat.id] || 0}</span>
          </button>
        `;
      })
      .join("");
  }

  function createToolCardHtml(tool, isFeaturedSection) {
    const isSaved = state.savedIds.has(tool.id);
    const isCompared = state.compareIds.includes(tool.id);
    const pricingClass = `badge-${escapeHtml(tool.pricing || "free")}`;
    const catName = getCategoryName(tool.category);
    const outUrl = getOutboundUrl(tool);
    const tags = (tool.games_or_use || []).slice(0, 3);

    return `
      <article class="tool-card ${isFeaturedSection || tool.featured ? "tool-card-featured" : ""}">
        <div>
          <div class="card-top">
            <div class="badge-row">
              <span class="badge badge-cat">${escapeHtml(catName)}</span>
              <span class="badge ${pricingClass}">${escapeHtml(tool.pricing_label || "Free")}</span>
              ${tool.verified_clean ? '<span class="badge badge-clean">Link sạch</span>' : ""}
            </div>
            <div class="card-top-actions">
              <button
                type="button"
                class="compare-toggle-btn ${isCompared ? "is-selected" : ""}"
                data-compare-id="${escapeHtml(tool.id)}"
                aria-pressed="${isCompared ? "true" : "false"}"
                title="Chọn để so sánh ngang hàng"
              >
                ${isCompared ? "Đã chọn" : "+ So sánh"}
              </button>
              <button
                type="button"
                class="bookmark-btn ${isSaved ? "is-saved" : ""}"
                data-bookmark-id="${escapeHtml(tool.id)}"
                aria-label="${isSaved ? "Bỏ lưu công cụ" : "Lưu công cụ"}"
                aria-pressed="${isSaved ? "true" : "false"}"
                title="${isSaved ? "Đã lưu" : "Lưu để xem sau"}"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
              </button>
            </div>
          </div>

          <div class="card-title-row">
            <h3 class="card-title">${escapeHtml(tool.name)}</h3>
            <div class="card-metrics">
              <span class="rating-pill" title="Đánh giá cộng đồng">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                <span>${Number(tool.rating || 4.5).toFixed(1)}</span>
              </span>
              <span class="downloads-pill" title="Lượt tải / truy cập ước tính">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="7 10 12 15 17 10"></polyline>
                  <line x1="12" x2="12" y1="15" y2="3"></line>
                </svg>
                <span>${escapeHtml(formatDownloads(tool.downloads))}</span>
              </span>
            </div>
          </div>

          <p class="card-tagline">${escapeHtml(tool.tagline)}</p>

          <div class="use-tags">
            ${tags.map((tag) => `<span class="use-tag">${escapeHtml(tag)}</span>`).join("")}
          </div>

          <div class="platform-line">
            <span>Hỗ trợ: ${escapeHtml((tool.platforms || []).join(", "))}</span>
          </div>
        </div>

        <div class="card-actions">
          <button type="button" class="btn btn-ghost" data-detail-id="${escapeHtml(tool.id)}">
            Hướng dẫn
          </button>
          <a class="btn btn-primary" href="${escapeHtml(outUrl)}" target="_blank" rel="noopener noreferrer">
            Truy cập ngay
          </a>
        </div>
      </article>
    `;
  }

  function renderFeatured() {
    const featured = (state.data.tools || []).filter((t) => t.featured).slice(0, 6);
    els.featuredGrid.innerHTML = featured.map((t) => createToolCardHtml(t, true)).join("");
  }

  function getActiveProblemObj() {
    if (state.category === "all" || state.problem === "all") return null;
    const list = CATEGORY_PROBLEMS[state.category] || [];
    return list.find((p) => p.id === state.problem) || null;
  }

  function getFilteredTools() {
    const q = state.query.trim().toLowerCase();
    const activeProb = getActiveProblemObj();
    const probIds = activeProb ? new Set(activeProb.toolIds || []) : null;
    const list = (state.data.tools || []).filter((tool) => {
      if (probIds) {
        if (!probIds.has(tool.id)) return false;
      } else if (state.category !== "all" && tool.category !== state.category) {
        return false;
      }
      if (state.onlySaved && !state.savedIds.has(tool.id)) return false;
      if (state.pricing !== "all" && tool.pricing !== state.pricing) return false;
      if (state.platform !== "all" && !(tool.platforms || []).includes(state.platform)) return false;

      if (q) {
        const haystack = [
          tool.name,
          tool.tagline,
          getCategoryName(tool.category),
          ...(tool.games_or_use || []),
          ...(tool.platforms || []),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = list.slice();
    sorted.sort((a, b) => {
      if (state.sort === "downloads") return (b.downloads || 0) - (a.downloads || 0);
      if (state.sort === "rating") return (b.rating || 0) - (a.rating || 0);
      if (state.sort === "newest") return String(b.added_at || "").localeCompare(String(a.added_at || ""));
      if (state.sort === "name") return String(a.name || "").localeCompare(String(b.name || ""), "vi");
      if (Boolean(b.featured) !== Boolean(a.featured)) return b.featured ? 1 : -1;
      return (b.rating || 0) - (a.rating || 0);
    });

    return sorted;
  }

  function renderDirectory() {
    const filtered = getFilteredTools();
    const total = (state.data.tools || []).length;
    const savedLabel = state.onlySaved ? " (đang lọc mục đã lưu)" : "";
    const visibleItems = filtered.slice(0, state.visibleLimit);
    els.resultSummary.textContent = `Hiển thị ${visibleItems.length} / ${filtered.length} công cụ khớp (tổng kho ${total})${savedLabel}`;

    if (filtered.length === 0) {
      els.toolsGrid.innerHTML = "";
      els.emptyState.hidden = false;
      els.paginationBar.hidden = true;
    } else {
      els.emptyState.hidden = true;
      els.toolsGrid.innerHTML = visibleItems.map((t) => createToolCardHtml(t, false)).join("");
      const remaining = filtered.length - visibleItems.length;
      if (remaining > 0) {
        els.paginationBar.hidden = false;
        els.loadMoreBtn.textContent = `Xem thêm ${Math.min(PAGE_SIZE, remaining)} công cụ (còn ${remaining})`;
      } else {
        els.paginationBar.hidden = true;
      }
    }
  }

  function openToolModal(toolId) {
    const tool = (state.data.tools || []).find((t) => t.id === toolId);
    if (!tool) return;
    state.activeToolId = toolId;

    els.modalTitle.textContent = tool.name;
    els.modalTagline.textContent = tool.tagline;
    els.modalBadges.innerHTML = `
      <span class="badge badge-cat">${escapeHtml(getCategoryName(tool.category))}</span>
      <span class="badge badge-${escapeHtml(tool.pricing || "free")}">${escapeHtml(tool.pricing_label || "Free")}</span>
      <span class="badge badge-clean">${escapeHtml((tool.platforms || []).join(" • "))}</span>
      <span class="badge badge-clean">${escapeHtml(formatDownloads(tool.downloads))} lượt tải</span>
    `;
    els.modalTags.innerHTML = (tool.games_or_use || [])
      .map((tag) => `<span class="use-tag">${escapeHtml(tag)}</span>`)
      .join("");
    els.modalGuideSteps.innerHTML = (tool.guide_steps || [])
      .map((step) => `<li>${escapeHtml(step)}</li>`)
      .join("");
    els.modalPros.innerHTML = (tool.pros || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
    els.modalCons.innerHTML = (tool.cons || [])
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

    els.modalVisitLink.href = getOutboundUrl(tool);
    els.toolModal.hidden = false;
    els.closeToolModalBtn.focus();
  }

  function closeToolModal() {
    els.toolModal.hidden = true;
    state.activeToolId = null;
  }

  function openSuggestModal() {
    els.suggestFeedback.textContent = "";
    els.suggestModal.hidden = false;
    document.getElementById("suggestName")?.focus();
  }

  function closeSuggestModal() {
    els.suggestModal.hidden = true;
  }

  function toggleBookmark(toolId) {
    if (state.savedIds.has(toolId)) {
      state.savedIds.delete(toolId);
      showToast("Đã bỏ khỏi danh sách lưu");
    } else {
      state.savedIds.add(toolId);
      showToast("Đã lưu công cụ vào trình duyệt");
    }
    persistSavedIds();
    updateHeaderStats();
    renderFeatured();
    renderDirectory();
  }

  function resetAllFilters() {
    state.category = "all";
    state.pricing = "all";
    state.platform = "all";
    state.problem = "all";
    state.query = "";
    state.onlySaved = false;
    state.visibleLimit = PAGE_SIZE;
    els.searchInput.value = "";
    els.platformSelect.value = "all";
    els.bookmarkFilterBtn.setAttribute("aria-pressed", "false");
    document.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.pricing === "all");
    });
    renderCategoryTabs();
    renderProblemFilterBar();
    renderDirectory();
    renderCompareSection();
  }

  function bindEvents() {
    els.searchInput.addEventListener("input", (e) => {
      state.query = e.target.value;
      state.visibleLimit = PAGE_SIZE;
      renderDirectory();
    });

    document.querySelectorAll(".chip-tag").forEach((chip) => {
      chip.addEventListener("click", () => {
        const q = chip.dataset.query || "";
        els.searchInput.value = q;
        state.query = q;
        state.visibleLimit = PAGE_SIZE;
        renderDirectory();
        document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
      });
    });

    els.categoryTabs.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.category = btn.dataset.category || "all";
      state.problem = "all";
      state.visibleLimit = PAGE_SIZE;
      renderCategoryTabs();
      renderProblemFilterBar();
      renderDirectory();
      renderCompareSection();
    });

    document.querySelectorAll(".filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.pricing = pill.dataset.pricing || "all";
        state.visibleLimit = PAGE_SIZE;
        document.querySelectorAll(".filter-pill").forEach((el) => {
          el.classList.toggle("is-active", el === pill);
        });
        renderDirectory();
      });
    });

    els.platformSelect.addEventListener("change", (e) => {
      state.platform = e.target.value;
      state.visibleLimit = PAGE_SIZE;
      renderDirectory();
    });

    els.sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderDirectory();
    });

    els.bookmarkFilterBtn.addEventListener("click", () => {
      state.onlySaved = !state.onlySaved;
      state.visibleLimit = PAGE_SIZE;
      els.bookmarkFilterBtn.setAttribute("aria-pressed", String(state.onlySaved));
      renderDirectory();
      document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
    });

    els.loadMoreBtn.addEventListener("click", () => {
      state.visibleLimit += PAGE_SIZE;
      renderDirectory();
    });

    els.showAllBtn.addEventListener("click", () => {
      state.visibleLimit = Number.MAX_SAFE_INTEGER;
      renderDirectory();
    });

    els.resetFiltersBtn.addEventListener("click", resetAllFilters);

    document.addEventListener("click", (e) => {
      const detailBtn = e.target.closest("[data-detail-id]");
      if (detailBtn) {
        openToolModal(detailBtn.dataset.detailId);
        return;
      }
      const bookmarkBtn = e.target.closest("[data-bookmark-id]");
      if (bookmarkBtn) {
        toggleBookmark(bookmarkBtn.dataset.bookmarkId);
        return;
      }
      const compareBtn = e.target.closest("[data-compare-id]");
      if (compareBtn) {
        toggleCompare(compareBtn.dataset.compareId);
        return;
      }
      const removeCompareBtn = e.target.closest("[data-remove-compare]");
      if (removeCompareBtn) {
        toggleCompare(removeCompareBtn.dataset.removeCompare);
      }
    });

    els.problemPills?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-problem-id]");
      if (!btn) return;
      state.problem = btn.dataset.problemId || "all";
      state.visibleLimit = PAGE_SIZE;
      renderProblemFilterBar();
      renderDirectory();
    });

    els.problemCompareBtn?.addEventListener("click", () => {
      const prob = getActiveProblemObj();
      if (prob && (prob.toolIds || []).length >= 2) {
        openCompareModal(prob.toolIds.slice(0, MAX_COMPARE));
      }
    });

    els.problemClearBtn?.addEventListener("click", () => {
      state.problem = "all";
      state.visibleLimit = PAGE_SIZE;
      renderProblemFilterBar();
      renderDirectory();
    });

    els.comparePresets?.addEventListener("click", (e) => {
      const presetBtn = e.target.closest("[data-preset-id]");
      if (!presetBtn) return;
      state.activePresetId = presetBtn.dataset.presetId || COMPARE_PRESETS[0].id;
      renderCompareSection();
    });

    els.openCompareModalBtn?.addEventListener("click", () => {
      if (state.compareIds.length < 2) {
        showToast("Hãy chọn ít nhất 2 công cụ để so sánh.");
        return;
      }
      openCompareModal(state.compareIds);
    });

    els.clearCompareBtn?.addEventListener("click", () => {
      state.compareIds = [];
      renderCompareTray();
      renderFeatured();
      renderDirectory();
    });

    els.closeCompareModalBtn?.addEventListener("click", closeCompareModal);
    els.compareModal?.addEventListener("click", (e) => {
      if (e.target === els.compareModal) closeCompareModal();
    });

    els.closeToolModalBtn.addEventListener("click", closeToolModal);
    els.toolModal.addEventListener("click", (e) => {
      if (e.target === els.toolModal) closeToolModal();
    });

    els.copyShareBtn.addEventListener("click", async () => {
      if (!state.activeToolId) return;
      const url = new URL(window.location.href);
      url.searchParams.set("tool", state.activeToolId);
      try {
        await navigator.clipboard.writeText(url.toString());
        showToast("Đã sao chép link chia sẻ công cụ!");
      } catch {
        showToast("Hãy copy đường dẫn trên thanh địa chỉ nhé.");
      }
    });

    els.openSuggestBtn.addEventListener("click", openSuggestModal);
    els.closeSuggestModalBtn.addEventListener("click", closeSuggestModal);
    els.suggestModal.addEventListener("click", (e) => {
      if (e.target === els.suggestModal) closeSuggestModal();
    });

    els.suggestForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("suggestName").value.trim();
      const url = document.getElementById("suggestUrl").value.trim();
      const note = document.getElementById("suggestNote").value.trim();
      const payload = JSON.stringify({ name, url, note }, null, 2);

      try {
        await navigator.clipboard.writeText(payload);
        els.suggestFeedback.textContent = "Đã sao chép mẫu đề xuất! Bạn có thể dán vào GitHub Issues hoặc gửi cho admin.";
      } catch {
        els.suggestFeedback.textContent = `Mẫu đề xuất đã tạo: ${name} (${url})`;
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!els.toolModal.hidden) closeToolModal();
        if (!els.suggestModal.hidden) closeSuggestModal();
        if (els.compareModal && !els.compareModal.hidden) closeCompareModal();
      } else if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        els.searchInput.focus();
      }
    });
  }

  function getToolsByIds(ids) {
    const byId = new Map((state.data?.tools || []).map((t) => [t.id, t]));
    return (ids || []).map((id) => byId.get(id)).filter(Boolean);
  }

  function buildComparisonTableHtml(tools) {
    if (!tools || tools.length === 0) {
      return '<p class="empty-state">Chưa có công cụ nào để so sánh.</p>';
    }

    const headCols = tools
      .map(
        (t) => `
        <th>
          <div>${escapeHtml(t.name)}</div>
          <small style="font-family: var(--font-body); font-weight: 500; color: var(--color-fg-muted);">
            ${escapeHtml(getCategoryName(t.category))}
          </small>
        </th>`
      )
      .join("");

    const rows = [
      {
        label: "Mức giá",
        render: (t) => `<span class="badge badge-${escapeHtml(t.pricing || "free")}">${escapeHtml(t.pricing_label || "Free")}</span>`,
      },
      {
        label: "Đánh giá & Tải",
        render: (t) => `★ ${Number(t.rating || 4.5).toFixed(1)} • ${escapeHtml(formatDownloads(t.downloads))} lượt tải`,
      },
      {
        label: "Nền tảng",
        render: (t) => escapeHtml((t.platforms || []).join(", ")),
      },
      {
        label: "Phù hợp nhất cho",
        render: (t) => `<ul class="compare-list">${(t.games_or_use || []).map((u) => `<li>${escapeHtml(u)}</li>`).join("")}</ul>`,
      },
      {
        label: "Điểm mạnh",
        render: (t) => `<ul class="compare-list">${(t.pros || []).map((p) => `<li>${escapeHtml(p)}</li>`).join("")}</ul>`,
      },
      {
        label: "Lưu ý / Hạn chế",
        render: (t) => `<ul class="compare-list">${(t.cons || []).map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ul>`,
      },
      {
        label: "Thao tác",
        render: (t) => `
          <div class="compare-cell-actions">
            <button type="button" class="chat-mini-btn" data-detail-id="${escapeHtml(t.id)}">Hướng dẫn</button>
            <a class="chat-mini-btn chat-mini-btn-primary" href="${escapeHtml(getOutboundUrl(t))}" target="_blank" rel="noopener noreferrer">Mở trang</a>
          </div>
        `,
      },
    ];

    const bodyHtml = rows
      .map(
        (row) => `
        <tr>
          <th scope="row" class="compare-row-label">${escapeHtml(row.label)}</th>
          ${tools.map((t) => `<td>${row.render(t)}</td>`).join("")}
        </tr>`
      )
      .join("");

    return `
      <table class="compare-table">
        <thead>
          <tr>
            <th class="compare-row-label">Tiêu chí</th>
            ${headCols}
          </tr>
        </thead>
        <tbody>${bodyHtml}</tbody>
      </table>
    `;
  }

  function renderCompareSection() {
    if (!els.compareSection || !els.comparePresets || !els.compareTableWrap) return;
    if (state.category === "all") {
      els.compareSection.hidden = true;
      return;
    }

    const catPresets = COMPARE_PRESETS.filter((p) => p.category === state.category);
    if (catPresets.length === 0) {
      els.compareSection.hidden = true;
      return;
    }

    els.compareSection.hidden = false;
    if (els.compareSectionTitle) {
      els.compareSectionTitle.textContent = `So Sánh Nhanh: ${getCategoryName(state.category)}`;
    }
    if (!catPresets.some((p) => p.id === state.activePresetId)) {
      state.activePresetId = catPresets[0].id;
    }

    els.comparePresets.innerHTML = catPresets
      .map((preset) => {
        const active = preset.id === state.activePresetId;
        return `
          <button
            type="button"
            class="compare-preset-btn ${active ? "is-active" : ""}"
            role="tab"
            aria-selected="${active ? "true" : "false"}"
            data-preset-id="${escapeHtml(preset.id)}"
          >
            ${escapeHtml(preset.label)}
          </button>
        `;
      })
      .join("");

    const activePreset = catPresets.find((p) => p.id === state.activePresetId) || catPresets[0];
    const tools = getToolsByIds(activePreset.toolIds);
    els.compareTableWrap.innerHTML = buildComparisonTableHtml(tools);
  }

  function renderCompareTray() {
    if (!els.compareTray || !els.compareTrayChips) return;
    const tools = getToolsByIds(state.compareIds);
    if (tools.length === 0) {
      els.compareTray.hidden = true;
      return;
    }

    els.compareTray.hidden = false;
    els.compareTrayChips.innerHTML = tools
      .map(
        (t) => `
        <span class="compare-chip">
          <span>${escapeHtml(t.name)}</span>
          <button type="button" data-remove-compare="${escapeHtml(t.id)}" aria-label="Bỏ ${escapeHtml(t.name)}">&times;</button>
        </span>
      `
      )
      .join("");
    els.openCompareModalBtn.textContent = `So sánh ngay (${tools.length}/${MAX_COMPARE})`;
  }

  function toggleCompare(toolId) {
    const idx = state.compareIds.indexOf(toolId);
    if (idx >= 0) {
      state.compareIds.splice(idx, 1);
    } else {
      if (state.compareIds.length >= MAX_COMPARE) {
        showToast(`Chỉ so sánh tối đa ${MAX_COMPARE} công cụ cùng lúc.`);
        return;
      }
      state.compareIds.push(toolId);
    }
    renderCompareTray();
    renderFeatured();
    renderDirectory();
  }

  function openCompareModal(toolIds) {
    if (!els.compareModal || !els.compareModalBody) return;
    const tools = getToolsByIds(toolIds);
    if (tools.length < 2) {
      showToast("Cần ít nhất 2 công cụ để mở bảng so sánh.");
      return;
    }
    els.compareModalBody.innerHTML = `<div class="compare-table-wrap">${buildComparisonTableHtml(tools)}</div>`;
    els.compareModal.hidden = false;
    els.closeCompareModalBtn.focus();
  }

  function closeCompareModal() {
    if (els.compareModal) els.compareModal.hidden = true;
  }

  function applySearch(queryText, categoryId) {
    state.query = queryText || "";
    if (categoryId) {
      state.category = categoryId;
      state.problem = "all";
      renderCategoryTabs();
      renderProblemFilterBar();
      renderCompareSection();
    }
    state.visibleLimit = PAGE_SIZE;
    els.searchInput.value = state.query;
    renderDirectory();
    document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
  }

  function renderProblemFilterBar() {
    if (!els.problemFilterBar || !els.problemPills) return;
    if (state.category === "all") {
      els.problemFilterBar.hidden = true;
      if (els.problemBanner) els.problemBanner.hidden = true;
      return;
    }

    const problems = CATEGORY_PROBLEMS[state.category] || [];
    if (problems.length === 0) {
      els.problemFilterBar.hidden = true;
      if (els.problemBanner) els.problemBanner.hidden = true;
      return;
    }

    els.problemFilterBar.hidden = false;
    const pills = [{ id: "all", label: "Tất cả trong mục này" }, ...problems];
    els.problemPills.innerHTML = pills
      .map((p) => {
        const active = state.problem === p.id;
        return `
          <button
            type="button"
            class="problem-pill ${active ? "is-active" : ""}"
            aria-pressed="${active ? "true" : "false"}"
            data-problem-id="${escapeHtml(p.id)}"
          >
            ${escapeHtml(p.label)}
          </button>
        `;
      })
      .join("");

    if (els.problemBanner) {
      const prob = getActiveProblemObj();
      if (prob) {
        els.problemBanner.hidden = false;
        els.problemBannerTitle.textContent = `${getCategoryName(state.category)} — ${prob.label}`;
        els.problemBannerDesc.textContent = prob.description || "";
        if (els.problemCompareBtn) {
          els.problemCompareBtn.hidden = (prob.toolIds || []).length < 2;
        }
      } else {
        els.problemBanner.hidden = true;
      }
    }
  }

  async function init() {
    try {
      state.data = await loadData();
      updateHeaderStats();
      renderCategoryTabs();
      renderProblemFilterBar();
      renderFeatured();
      renderDirectory();
      renderCompareSection();
      renderCompareTray();
      bindEvents();

      window.ToolHubApp = {
        openToolModal,
        openCompareModal,
        applySearch,
        getData: () => state.data,
        formatDownloads,
        getOutboundUrl,
        getCategoryName,
      };

      const params = new URLSearchParams(window.location.search);
      const initialTool = params.get("tool");
      if (initialTool) {
        openToolModal(initialTool);
      }
    } catch (err) {
      els.resultSummary.textContent = err.message || "Không thể tải dữ liệu.";
    }
  }

  init();
})();
