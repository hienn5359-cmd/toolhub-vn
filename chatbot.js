(function () {
  "use strict";

  // Optional external LLM proxy URL (Cloudflare Worker / backend) if added later
  const REMOTE_CHAT_ENDPOINT = window.TOOLHUB_CHAT_ENDPOINT || "";

  const INTENT_SYNONYMS = [
    {
      triggers: ["giao vien", "thoi khoa bieu", "tkb", "ra de", "bai tap", "lop hoc", "cham diem", "giang day"],
      keywords: ["fet", "quizizz", "kahoot", "classroom", "gamma", "napkin", "canva", "geogebra", "phet"],
      category: "office-study",
    },
    {
      triggers: ["hoc sinh", "giai toan", "giai bai", "viet van", "hinh hoc", "thi nghiem", "vat ly", "hoa hoc"],
      keywords: ["geogebra", "wolframalpha", "phet", "claude", "chatgpt", "notebooklm", "anki", "grammarly"],
      category: "office-study",
    },
    {
      triggers: ["pdf", "nen file", "ghep file", "tach file", "chuyen word", "doc pdf", "hop dong"],
      keywords: ["pdf", "pdf24", "ilovepdf", "stirling", "ocr", "ghep", "nen"],
      category: "office-study",
    },
    {
      triggers: ["slide", "powerpoint", "pptx", "thuyet trinh", "so do", "flowchart", "infographic", "mindmap"],
      keywords: ["slide", "thuyet trinh", "gamma", "napkin", "canva", "excalidraw", "draw.io", "so do", "uml"],
      category: "ai-assistant",
    },
    {
      triggers: ["ghi chu", "note", "hoc tap", "on thi", "tu vung", "flashcard", "khoa luan", "do an", "tai lieu", "dich"],
      keywords: ["ghi chu", "notion", "obsidian", "anki", "zotero", "notebooklm", "deepl", "grammarly", "hoc"],
      category: "office-study",
    },
    {
      triggers: ["anh", "hinh", "tach nen", "xoa phong", "thumbnail", "photoshop", "banner", "logo", "poster", "thiet ke", "lam net"],
      keywords: ["photopea", "remove.bg", "canva", "figma", "upscayl", "ideogram", "leonardo", "tach nen", "thumbnail"],
      category: "design-media",
    },
    {
      triggers: ["video", "edit", "cat ghep", "tiktok", "shorts", "youtube", "phu de", "sub", "srt", "quay man hinh", "livestream", "stream"],
      keywords: ["capcut", "davinci", "obs", "losslesscut", "shotcut", "kdenlive", "handbrake", "vibe", "whisper", "opusclip", "clipchamp"],
      category: "design-media",
    },
    {
      triggers: ["am thanh", "mic", "loc on", "tieng on", "nhac", "giong doc", "tts", "long tieng", "sfx"],
      keywords: ["nvidia broadcast", "krisp", "sonar", "rnnoise", "audacity", "elevenlabs", "suno", "udio", "freesound", "voicemeeter"],
      category: "design-media",
    },
    {
      triggers: ["code", "lap trinh", "web", "deploy", "host", "api", "tu dong hoa", "automation", "icon", "css", "database"],
      keywords: ["vs code", "github", "cloudflare", "vercel", "n8n", "hoppscotch", "supabase", "tabler", "tailwind", "powertoys"],
      category: "dev-tech",
    },
    {
      triggers: ["gui file", "chuyen file", "dien thoai", "airdrop", "mat khau", "password", "vpn", "bao mat", "giai nen", "zip", "rar"],
      keywords: ["localsend", "bitwarden", "keepassxc", "proton vpn", "7-zip", "everything"],
      category: "pc-utilities",
    },
    {
      triggers: ["o cung", "day o c", "don rac", "nhiet do", "kiem tra may", "cau hinh", "lag", "giat", "quat", "driver", "vga", "ssd"],
      keywords: ["windirstat", "bleachbit", "everything", "hwinfo64", "cpu-z", "gpu-z", "crystaldiskinfo", "ddu", "fancontrol", "process lasso", "latencymon"],
      category: "pc-utilities",
    },
    {
      triggers: ["game", "fps", "mod", "minecraft", "valorant", "lmht", "dtcl", "cs2", "dota", "steam", "deal", "rank", "stats"],
      keywords: ["playnite", "afterburner", "tracker.gg", "op.gg", "modrinth", "nexus", "curseforge", "steamdb", "gg.deals", "protondb", "metatft", "liquipedia"],
      category: "gaming-entertainment",
    },
  ];

  const els = {
    launcher: document.getElementById("chatLauncherBtn"),
    heroBtn: document.getElementById("heroOpenChatBtn"),
    widget: document.getElementById("chatWidget"),
    closeBtn: document.getElementById("closeChatBtn"),
    messages: document.getElementById("chatMessages"),
    suggestions: document.getElementById("chatSuggestions"),
    form: document.getElementById("chatForm"),
    input: document.getElementById("chatInput"),
  };

  let greeted = false;

  function normalizeText(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9.\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const STOP_WORDS = new Set([
    "so", "sanh", "va", "voi", "hay", "hoac", "vs", "giua", "cac", "tool", "cong", "cu",
    "nen", "chon", "cai", "nao", "khac", "nhau", "toi", "muon", "minh", "can", "tim",
    "giup", "cho", "de", "lam", "bang", "tren", "nhanh", "nhat", "duoc", "khong",
  ]);

  function isComparisonIntent(qNorm) {
    return (
      qNorm.includes("so sanh") ||
      qNorm.includes(" vs ") ||
      qNorm.includes("khac nhau") ||
      qNorm.includes("chon cai nao") ||
      qNorm.includes("hay la") ||
      /\bhay\b/.test(qNorm)
    );
  }

  function scoreToolsForQuery(rawQuery, tools) {
    const qNorm = normalizeText(rawQuery);
    if (!qNorm) return { matches: [], matchedCategories: [], wantsCompare: false };

    const wantsCompare = isComparisonIntent(qNorm);
    const words = qNorm.split(" ").filter((w) => w.length >= 2 && !STOP_WORDS.has(w));
    const expandedKeywords = new Set(words);
    const boostedCategories = new Set();

    for (const rule of INTENT_SYNONYMS) {
      if (rule.triggers.some((t) => qNorm.includes(t))) {
        boostedCategories.add(rule.category);
        for (const kw of rule.keywords) {
          expandedKeywords.add(kw);
        }
      }
    }

    const wantsFreeOnly =
      qNorm.includes("free 100") || qNorm.includes("mien phi hoan toan") || qNorm.includes("khong mat tien");
    const wantsOpenSource = qNorm.includes("ma nguon mo") || qNorm.includes("open source");
    const wantsWeb = qNorm.includes("tren web") || qNorm.includes("khong can cai") || qNorm.includes("online");

    const scored = [];
    for (const tool of tools) {
      let score = 0;
      const nameNorm = normalizeText(tool.name);
      const idNorm = normalizeText(tool.id.replace(/-/g, " "));
      const taglineNorm = normalizeText(tool.tagline);
      const tagsNorm = normalizeText((tool.games_or_use || []).join(" "));
      const platformsNorm = normalizeText((tool.platforms || []).join(" "));

      if (nameNorm === qNorm || (nameNorm.length >= 3 && qNorm.includes(nameNorm))) score += 30;
      if (idNorm.length >= 3 && qNorm.includes(idNorm)) score += 24;
      if (taglineNorm.includes(qNorm)) score += 14;
      if (tagsNorm.includes(qNorm)) score += 14;

      for (const kw of expandedKeywords) {
        if (nameNorm.includes(kw)) score += 12;
        if (tagsNorm.includes(kw)) score += 7;
        if (taglineNorm.includes(kw)) score += 5;
      }

      if (boostedCategories.has(tool.category) && score > 0) {
        score += 4;
      }

      if (wantsFreeOnly && (tool.pricing === "free" || tool.pricing === "open-source")) {
        score += 5;
      }
      if (wantsOpenSource && tool.pricing === "open-source") {
        score += 7;
      }
      if (wantsWeb && platformsNorm.includes("web")) {
        score += 6;
      }

      if (score > 0) {
        score += Number(tool.rating || 4.5) * 0.4;
        scored.push({ tool, score });
      }
    }

    scored.sort((a, b) => b.score - a.score || (b.tool.downloads || 0) - (a.tool.downloads || 0));
    return {
      matches: scored.slice(0, 4).map((item) => item.tool),
      totalMatched: scored.length,
      matchedCategories: Array.from(boostedCategories),
      wantsCompare,
    };
  }

  function appendUserMessage(text) {
    const wrapper = document.createElement("div");
    wrapper.className = "chat-msg chat-msg-user";
    wrapper.innerHTML = `<div class="chat-bubble">${escapeHtml(text)}</div>`;
    els.messages.appendChild(wrapper);
    els.messages.scrollTop = els.messages.scrollHeight;
  }

  function appendBotResponse(introText, tools, extraSearchQuery, showCompareBtn) {
    const api = window.ToolHubApp;
    const wrapper = document.createElement("div");
    wrapper.className = "chat-msg chat-msg-bot";

    let cardsHtml = "";
    if (tools && tools.length > 0 && api) {
      cardsHtml = `
        <div class="chat-tool-list">
          ${tools
            .map((t) => {
              const outUrl = api.getOutboundUrl(t);
              const dl = api.formatDownloads(t.downloads);
              return `
                <div class="chat-tool-card">
                  <div class="chat-tool-head">
                    <strong>${escapeHtml(t.name)}</strong>
                    <span class="badge badge-${escapeHtml(t.pricing || "free")}">${escapeHtml(t.pricing_label || "Free")}</span>
                  </div>
                  <p class="chat-tool-desc">${escapeHtml(t.tagline)}</p>
                  <div class="chat-tool-actions">
                    <button type="button" class="chat-mini-btn" data-chat-detail="${escapeHtml(t.id)}">Hướng dẫn</button>
                    <a class="chat-mini-btn chat-mini-btn-primary" href="${escapeHtml(outUrl)}" target="_blank" rel="noopener noreferrer">Mở ngay (${escapeHtml(dl)})</a>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      `;
    }

    const compareIds = (tools || []).map((t) => t.id).join(",");
    const compareActionHtml =
      showCompareBtn && tools && tools.length >= 2
        ? `<button type="button" class="chat-mini-btn chat-mini-btn-primary" data-chat-compare="${escapeHtml(compareIds)}">Mở bảng so sánh (${tools.length} tool)</button>`
        : "";

    const filterActionHtml =
      extraSearchQuery && tools && tools.length > 0
        ? `<button type="button" class="chat-mini-btn" data-chat-filter="${escapeHtml(extraSearchQuery)}">Xem thêm kết quả trên trang</button>`
        : "";

    const actionRow = compareActionHtml || filterActionHtml
      ? `<div class="chat-tool-actions">${compareActionHtml}${filterActionHtml}</div>`
      : "";

    wrapper.innerHTML = `
      <div class="chat-bubble">${escapeHtml(introText)}</div>
      ${cardsHtml}
      ${actionRow}
    `;
    els.messages.appendChild(wrapper);
    els.messages.scrollTop = els.messages.scrollHeight;
  }

  async function handleUserQuery(rawText) {
    const query = rawText.trim();
    if (!query) return;
    appendUserMessage(query);

    const api = window.ToolHubApp;
    const data = api?.getData();
    if (!data || !Array.isArray(data.tools)) {
      appendBotResponse("Dữ liệu công cụ đang tải, bạn thử lại sau 1 giây nhé.", []);
      return;
    }

    if (REMOTE_CHAT_ENDPOINT) {
      try {
        const res = await fetch(REMOTE_CHAT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query }),
        });
        if (res.ok) {
          const remote = await res.json();
          const byId = new Map(data.tools.map((t) => [t.id, t]));
          const picked = (remote.tool_ids || []).map((id) => byId.get(id)).filter(Boolean);
          appendBotResponse(remote.reply || "Đây là các công cụ phù hợp nhất:", picked);
          return;
        }
      } catch {
        // Fall back silently to local smart finder
      }
    }

    const { matches, totalMatched, wantsCompare } = scoreToolsForQuery(query, data.tools);
    if (matches.length === 0) {
      appendBotResponse(
        "Mình chưa tìm thấy công cụ khớp sát mô tả này trong kho. Bạn thử nói ngắn gọn hơn theo nhu cầu (VD: 'so sánh PDF24 và iLovePDF', 'làm slide', 'tách nền ảnh', 'kiểm tra SSD') hoặc bấm nút 'Đề xuất tool' ở góc trên để tụi mình bổ sung nhé!",
        []
      );
      return;
    }

    const intro = wantsCompare && matches.length >= 2
      ? `Mình đã gom ${matches.length} công cụ khớp nhất để bạn đối chiếu điểm mạnh, hạn chế và mức giá:`
      : totalMatched > matches.length
        ? `Mình tìm thấy ${totalMatched} công cụ phù hợp. Đây là ${matches.length} lựa chọn nổi bật nhất cho nhu cầu của bạn:`
        : `Đây là ${matches.length} công cụ sạch, phù hợp nhất cho nhu cầu của bạn:`;

    const firstKeyword = query.split(" ").find((w) => w.length >= 2 && !STOP_WORDS.has(normalizeText(w))) || "";
    appendBotResponse(intro, matches, totalMatched > matches.length ? firstKeyword : "", matches.length >= 2);
  }

  function openChat() {
    els.widget.hidden = false;
    els.launcher.hidden = true;
    els.launcher.setAttribute("aria-expanded", "true");
    if (!greeted) {
      greeted = true;
      appendBotResponse(
        "Chào bạn! Bạn đang cần làm việc gì? Cứ mô tả tự nhiên (VD: 'nén file PDF', 'tạo slide bằng AI', 'tách nền ảnh', 'chuyển file từ iPhone sang PC', 'dọn ổ C bị đầy'), mình sẽ lọc ra công cụ miễn phí & link chính chủ phù hợp nhất.",
        []
      );
    }
    els.input.focus();
  }

  function closeChat() {
    els.widget.hidden = true;
    els.launcher.hidden = false;
    els.launcher.setAttribute("aria-expanded", "false");
  }

  function bindChatEvents() {
    if (!els.launcher || !els.widget) return;

    els.launcher.addEventListener("click", openChat);
    els.heroBtn?.addEventListener("click", openChat);
    els.closeBtn.addEventListener("click", closeChat);

    els.form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = els.input.value;
      els.input.value = "";
      handleUserQuery(val);
    });

    els.suggestions?.addEventListener("click", (e) => {
      const chip = e.target.closest("[data-prompt]");
      if (!chip) return;
      handleUserQuery(chip.dataset.prompt || "");
    });

    els.messages.addEventListener("click", (e) => {
      const detailBtn = e.target.closest("[data-chat-detail]");
      if (detailBtn && window.ToolHubApp) {
        window.ToolHubApp.openToolModal(detailBtn.dataset.chatDetail);
        return;
      }
      const compareBtn = e.target.closest("[data-chat-compare]");
      if (compareBtn && window.ToolHubApp) {
        const ids = (compareBtn.dataset.chatCompare || "").split(",").filter(Boolean);
        window.ToolHubApp.openCompareModal(ids);
        return;
      }
      const filterBtn = e.target.closest("[data-chat-filter]");
      if (filterBtn && window.ToolHubApp) {
        window.ToolHubApp.applySearch(filterBtn.dataset.chatFilter || "");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.widget.hidden) {
        closeChat();
      }
    });
  }

  window.ToolHubChat = {
    findMatches(queryText) {
      const tools = window.ToolHubApp?.getData()?.tools || [];
      return scoreToolsForQuery(queryText, tools);
    },
  };

  bindChatEvents();
})();
