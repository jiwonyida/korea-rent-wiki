(function () {
  const TERMS = window.GLOSSARY_TERMS || [];
  if (!TERMS.length) return;

  const UI_TEXT = {
    en: { tip: "Practical Tip", link: "View full entry in Glossary →", close: "Close" },
    ko: { tip: "실무 체크포인트", link: "용어사전에서 자세히 보기 →", close: "닫기" },
    zh: { tip: "实操提示", link: "在术语词典中查看详情 →", close: "关闭" },
    "zh-tw": { tip: "實務提示", link: "在術語詞典中查看詳情 →", close: "關閉" },
    ja: { tip: "実務ポイント", link: "用語辞典で詳しく見る →", close: "閉じる" },
    vi: { tip: "Lưu ý thực tế", link: "Xem chi tiết trong Từ điển →", close: "Đóng" },
    th: { tip: "คำแนะนำสำคัญ", link: "ดูรายละเอียดในพจนานุกรม →", close: "ปิด" }
  };

  function getLang() {
    const raw = (document.documentElement.getAttribute("data-page-lang") || document.documentElement.lang || "en").toLowerCase();
    if (raw === "zh-hans") return "zh";
    if (raw === "zh-hant") return "zh-tw";
    return UI_TEXT[raw] ? raw : "en";
  }

  function getGlossaryBase() {
    const script = document.currentScript || document.querySelector('script[src*="glossary-linker.js"]');
    if (script && script.dataset && script.dataset.base !== undefined) {
      return script.dataset.base;
    }
    const parts = window.location.pathname.split("/").filter(Boolean);
    // e.g. /guides/foo.html -> ../ ; /ko/guides/foo.html -> ../../
    if (parts.length >= 3) return "../../";
    if (parts.length === 2) return "../";
    return "";
  }

  const baseUp = getGlossaryBase();

  // Build keyword -> term map sorted by keyword length descending
  const keywordEntries = [];
  TERMS.forEach((term) => {
    (term.keywords || []).forEach((kw) => {
      if (kw && kw.length >= 2) {
        keywordEntries.push({ kw, term });
      }
    });
  });
  keywordEntries.sort((a, b) => b.kw.length - a.kw.length);

  function escapeRegex(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function isAsciiWord(str) {
    return /^[A-Za-z0-9\s-]+$/.test(str);
  }

  function linkTermsInContainer(container) {
    if (!container) return;
    const seenIds = new Set();
    const skipTags = new Set(["H1", "H2", "H3", "H4", "H5", "H6", "A", "BUTTON", "CODE", "PRE", "SCRIPT", "STYLE"]);

    const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        let el = node.parentElement;
        while (el && el !== container) {
          if (skipTags.has(el.tagName) || el.classList.contains("glossary-term")) {
            return NodeFilter.FILTER_REJECT;
          }
          el = el.parentElement;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);

    textNodes.forEach((node) => {
      let remaining = node.nodeValue;
      const frag = document.createDocumentFragment();
      let replaced = false;

      while (remaining) {
        let earliest = null;

        for (let i = 0; i < keywordEntries.length; i++) {
          const { kw, term } = keywordEntries[i];
          if (seenIds.has(term.id)) continue;

          const pattern = isAsciiWord(kw)
            ? new RegExp(`\\b${escapeRegex(kw)}\\b`, "i")
            : new RegExp(escapeRegex(kw));
          const m = pattern.exec(remaining);
          if (m && (!earliest || m.index < earliest.index || (m.index === earliest.index && m[0].length > earliest.length))) {
            earliest = { index: m.index, length: m[0].length, matchText: m[0], term };
          }
        }

        if (!earliest) break;

        replaced = true;
        seenIds.add(earliest.term.id);

        const before = remaining.slice(0, earliest.index);
        if (before) frag.appendChild(document.createTextNode(before));

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "glossary-term inline border-b border-dotted border-emerald-600 text-emerald-900 font-semibold hover:bg-emerald-50 rounded px-0.5 transition-colors cursor-pointer";
        btn.setAttribute("data-glossary-id", earliest.term.id);
        btn.setAttribute("title", earliest.term.koTerm);
        btn.textContent = earliest.matchText;
        frag.appendChild(btn);

        remaining = remaining.slice(earliest.index + earliest.length);
      }

      if (!replaced) return;
      if (remaining) frag.appendChild(document.createTextNode(remaining));
      node.parentNode.replaceChild(frag, node);
    });
  }

  let modalEl = null;

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement("div");
    modalEl.id = "glossaryPopoverModal";
    modalEl.className = "fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4";
    modalEl.innerHTML = `
      <div class="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 space-y-4 relative" role="dialog" aria-modal="true">
        <button type="button" id="glossaryModalClose" class="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-sm flex items-center justify-center" aria-label="Close">✕</button>
        <div class="pr-8">
          <span id="glossaryModalKo" class="inline-block text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 mb-2"></span>
          <h3 id="glossaryModalTitle" class="text-lg font-extrabold text-slate-900 leading-snug"></h3>
        </div>
        <p id="glossaryModalDesc" class="text-sm text-slate-700 leading-relaxed"></p>
        <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
          <span id="glossaryModalTipLabel" class="font-bold text-emerald-800"></span>:
          <span id="glossaryModalTip"></span>
        </div>
        <div class="pt-1 flex justify-end">
          <a id="glossaryModalLink" href="#" class="text-xs font-bold text-emerald-700 hover:text-emerald-800 underline"></a>
        </div>
      </div>
    `;
    document.body.appendChild(modalEl);

    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl || e.target.id === "glossaryModalClose") {
        closeModal();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modalEl.classList.contains("hidden")) {
        closeModal();
      }
    });
    return modalEl;
  }

  function openTermModal(termId) {
    const term = TERMS.find((t) => t.id === termId);
    if (!term) return;
    const lang = getLang();
    const ui = UI_TEXT[lang] || UI_TEXT.en;
    const m = ensureModal();

    document.getElementById("glossaryModalKo").textContent = `${term.koTerm} · ${term.romanization}`;
    document.getElementById("glossaryModalTitle").textContent = term.title[lang] || term.title.en;
    document.getElementById("glossaryModalDesc").textContent = term.short[lang] || term.short.en;
    document.getElementById("glossaryModalTipLabel").textContent = ui.tip;
    document.getElementById("glossaryModalTip").textContent = term.tip[lang] || term.tip.en;

    const suffix = lang === "en" ? "" : `?lang=${lang}`;
    const link = document.getElementById("glossaryModalLink");
    link.href = `${baseUp}glossary.html${suffix}#${term.id}`;
    link.textContent = ui.link;

    m.classList.remove("hidden");
    m.classList.add("flex");
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.add("hidden");
    modalEl.classList.remove("flex");
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".glossary-term");
    if (btn) {
      e.preventDefault();
      openTermModal(btn.getAttribute("data-glossary-id"));
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    linkTermsInContainer(document.getElementById("guideBody"));
  });
})();
