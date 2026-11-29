(function () {
  "use strict";

  const STORAGE_KEY = "gamerhub_vn_saved_tools_v1";
  const PAGE_SIZE = 24;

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
    activeToolId: null,
  };

  const els = {
    searchInput: document.getElementById("searchInput"),
    statTotalTools: document.getElementById("statTotalTools"),
    statFreeRatio: document.getElementById("statFreeRatio"),
    statUpdatedAt: document.getElementById("statUpdatedAt"),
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

  function getFilteredTools() {
    const q = state.query.trim().toLowerCase();
    const list = (state.data.tools || []).filter((tool) => {
      if (state.onlySaved && !state.savedIds.has(tool.id)) return false;
      if (state.category !== "all" && tool.category !== state.category) return false;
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
    renderDirectory();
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
      state.visibleLimit = PAGE_SIZE;
      renderCategoryTabs();
      renderDirectory();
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
      }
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

  function applySearch(queryText, categoryId) {
    state.query = queryText || "";
    if (categoryId) {
      state.category = categoryId;
      renderCategoryTabs();
    }
    state.visibleLimit = PAGE_SIZE;
    els.searchInput.value = state.query;
    renderDirectory();
    document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
  }

  async function init() {
    try {
      state.data = await loadData();
      updateHeaderStats();
      renderCategoryTabs();
      renderFeatured();
      renderDirectory();
      bindEvents();

      window.ToolHubApp = {
        openToolModal,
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
