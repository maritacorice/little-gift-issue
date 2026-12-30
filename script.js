/* =========================================================
   THE LITTLE GIFT ISSUE. — Interactive Logic & State
   ========================================================= */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    gift: "tlgi_selected_gift_2026",
    hintOpen: "tlgi_hint_open_2026"
  };

  const GIFT_DATA = {
    A: {
      code: "OPTION A",
      title: "SLOW DOWN",
      subtitle: "For a little relaxation.",
      concept: "忙しい毎日の中で、少しだけ立ち止まる時間を。",
      heroImg: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1080&q=80",
      heroAlt: "音楽とリラックスの時間",
      heroCaption: "Soft analog warmth for the evening.",
      subImg1: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=80",
      subAlt1: "お香と静かな灯り",
      subCap1: "Quiet scent & light.",
      subImg2: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=700&q=80",
      subAlt2: "音楽を聴いて過ごす時間",
      subCap2: "Press play, slow down.",
      items: [
        {
          name: "カセットテープ型スピーカー",
          desc: "少しレトロな佇まいで、いつもの部屋にやわらかな音を。"
        },
        {
          name: "お香セット",
          desc: "一日の終わりに、深呼吸したくなる香りを添えて。"
        }
      ],
      mystery: "どんな色や香りかは、見つけてからのお楽しみ。",
      clueImg: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=960&q=80",
      clueAlt: "部屋のリラックススペース",
      clueCap: "A familiar place in our living room.",
      clueText:
        "マリの定位置。
何も考えず、音楽を聴いたり、ふたりで映画を見たり。
いつも身体を預けているその場所を、
今日は少しだけ、違う角度から眺めてみて。",
      extraHintEn: "“Sometimes, the best things are hiding beneath you.”",
      extraHintJp: "「いつも座っている場所。視線を少し、下げてみて。」"
    },
    B: {
      code: "OPTION B",
      title: "GET INSPIRED",
      subtitle: "For your curiosity.",
      concept: "好きなものを、もっと好きになる時間を。",
      heroImg: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=1080&q=80",
      heroAlt: "ジャズと本のある時間",
      heroCaption: "Jazz notes, quiet corners, and curiosity.",
      subImg1: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=700&q=80",
      subAlt1: "ジャズ喫茶を思わせるコーヒー",
      subCap1: "Coffee & late afternoons.",
      subImg2: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=700&q=80",
      subAlt2: "静かにめくる本",
      subCap2: "Stories waiting on the page.",
      items: [
        {
          name: "ジャズ喫茶に関する本",
          desc: "知らない店のことや、音楽の記憶をゆっくり辿る一冊。"
        },
        {
          name: "ジャズの日めくりカレンダー",
          desc: "毎日を少しだけ楽しくする、音と言葉の小さなめくり。"
        },
        {
          name: "お香",
          desc: "ページをめくる時間に、穏やかな余韻を。"
        }
      ],
      mystery: "どんな装丁や言葉が待っているかは、手にとってからのお楽しみ。",
      clueImg: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=960&q=80",
      clueAlt: "静かに佇む楽器",
      clueCap: "Where quiet music waits.",
      clueText:
        "音が鳴っていないときも、
そこには音楽が静かに佇んでいる。
弦を弾くと美しい音色がひびく。
今日はその音色ではなく、
その向こう側に目を向けてみて。",
      extraHintEn: "“Look beyond the strings.”",
      extraHintJp: "「弦の向こう側。いつもは見えない、その後ろを覗いてみて。」"
    }
  };

  let pendingChoice = null;
  let colophonTaps = 0;
  let colophonTimer = null;

  function getSelectedGift() {
    const val = localStorage.getItem(STORAGE_KEYS.gift);
    return val === "A" || val === "B" ? val : null;
  }

  function setSelectedGift(choice) {
    localStorage.setItem(STORAGE_KEYS.gift, choice);
  }

  function isHintOpen() {
    return localStorage.getItem(STORAGE_KEYS.hintOpen) === "1";
  }

  function setHintOpen(open) {
    localStorage.setItem(STORAGE_KEYS.hintOpen, open ? "1" : "0");
  }

  function applyImageFallbacks(root = document) {
    const imgs = root.querySelectorAll("img");
    imgs.forEach((img) => {
      if (img.dataset.fallbackBound === "1") return;
      img.dataset.fallbackBound = "1";
      const replaceWithFallback = () => {
        const label = img.getAttribute("data-fallback-label") || "Film Photograph";
        const parent = img.parentElement;
        if (!parent || parent.querySelector(".photo-fallback")) return;
        img.style.display = "none";
        const fb = document.createElement("div");
        fb.className = "photo-fallback";
        fb.innerHTML = `<span>THE LITTLE GIFT ISSUE.</span>${label}`;
        parent.appendChild(fb);
      };
      img.addEventListener("error", replaceWithFallback);
      if (img.complete && img.naturalWidth === 0) {
        replaceWithFallback();
      }
    });
  }

  function updatePageIndicator(pageNum) {
    const indicator = document.getElementById("pageIndicator");
    if (indicator) {
      indicator.textContent = `0${pageNum} / 05`;
    }
  }

  function renderChoiceState() {
    const selected = getSelectedGift();
    const lockedNotice = document.getElementById("lockedNotice");
    const lockedNoticeText = document.getElementById("lockedNoticeText");
    const cards = document.querySelectorAll(".choice-editorial-card");

    if (selected) {
      const data = GIFT_DATA[selected];
      lockedNotice.classList.remove("hidden");
      lockedNoticeText.textContent = `すでに「${data.code}：${data.title}」を選択済みです。選択は変更できません。`;
      cards.forEach((card) => {
        const c = card.getAttribute("data-choice");
        const btn = card.querySelector(".choice-btn");
        if (c === selected) {
          card.classList.add("is-selected");
          card.classList.remove("is-locked-out");
          if (btn) {
            btn.textContent = "選択済み ✓";
            btn.disabled = true;
          }
        } else {
          card.classList.add("is-locked-out");
          card.classList.remove("is-selected");
          if (btn) btn.disabled = true;
        }
      });
    } else {
      lockedNotice.classList.add("hidden");
      cards.forEach((card) => {
        const c = card.getAttribute("data-choice");
        const btn = card.querySelector(".choice-btn");
        card.classList.remove("is-selected", "is-locked-out");
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = `${c} を選ぶ <span class="arrow">→</span>`;
        }
      });
    }
  }

  function renderRevealPage() {
    const selected = getSelectedGift();
    const container = document.getElementById("revealContent");
    if (!container || !selected) return;

    const d = GIFT_DATA[selected];
    const itemsHtml = d.items
      .map(
        (item) => `
        <li>
          <span class="gift-item-name">・${item.name}</span>
          <span class="gift-item-desc">${item.desc}</span>
        </li>`
      )
      .join("");

    container.innerHTML = `
      <div class="reveal-badge">YOU CHOSE ${d.code}</div>
      <h2 class="section-title">${d.title}</h2>
      <p class="cover-subtitle" style="margin-top:-10px;margin-bottom:12px;">${d.subtitle}</p>

      <figure class="editorial-figure">
        <div class="photo-frame aspect-4x3">
          <img src="${d.heroImg}" alt="${d.heroAlt}" data-fallback-label="${d.title}" />
        </div>
        <figcaption class="editorial-caption">
          <span class="cap-no">${selected} / 01</span>
          <span>${d.heroCaption}</span>
        </figcaption>
      </figure>

      <p class="reveal-concept">${d.concept}</p>

      <div class="reveal-photo-pair">
        <figure class="editorial-figure">
          <div class="photo-frame aspect-1x1">
            <img src="${d.subImg1}" alt="${d.subAlt1}" data-fallback-label="${d.subCap1}" />
          </div>
          <figcaption class="editorial-caption">
            <span class="cap-no">${selected} / 02</span>
            <span>${d.subCap1}</span>
          </figcaption>
        </figure>
        <figure class="editorial-figure">
          <div class="photo-frame aspect-1x1">
            <img src="${d.subImg2}" alt="${d.subAlt2}" data-fallback-label="${d.subCap2}" />
          </div>
          <figcaption class="editorial-caption">
            <span class="cap-no">${selected} / 03</span>
            <span>${d.subCap2}</span>
          </figcaption>
        </figure>
      </div>

      <div class="gift-list-box">
        <p class="gift-list-heading">INSIDE THIS GIFT</p>
        <ul class="gift-items">${itemsHtml}</ul>
      </div>

      <p class="mystery-note">${d.mystery}</p>
    `;

    applyImageFallbacks(container);
  }

  function renderCluePage() {
    const selected = getSelectedGift();
    const container = document.getElementById("clueContent");
    const extraContainer = document.getElementById("extraHintContent");
    const toggleBtn = document.getElementById("toggleHintBtn");
    const panel = document.getElementById("extraHintPanel");
    if (!container || !selected) return;

    const d = GIFT_DATA[selected];

    container.innerHTML = `
      <figure class="editorial-figure">
        <div class="photo-frame aspect-16x10">
          <img src="${d.clueImg}" alt="${d.clueAlt}" data-fallback-label="Hidden Clue" />
        </div>
        <figcaption class="editorial-caption">
          <span class="cap-no">CLUE</span>
          <span>${d.clueCap}</span>
        </figcaption>
      </figure>

      <div class="clue-card">
        <div class="clue-label">FIRST CLUE — ${d.code}</div>
        <p class="clue-text">${d.clueText}</p>
      </div>
    `;

    extraContainer.innerHTML = `
      <p class="extra-hint-en">${d.extraHintEn}</p>
      <p class="extra-hint-jp">${d.extraHintJp}</p>
    `;

    const opened = isHintOpen();
    panel.classList.toggle("hidden", !opened);
    toggleBtn.setAttribute("aria-expanded", opened ? "true" : "false");
    toggleBtn.innerHTML = opened
      ? `追加ヒントを閉じる <span class="arrow">－</span>`
      : `追加ヒントを見る <span class="arrow">＋</span>`;

    applyImageFallbacks(container);
  }

  function goToPage(rawPage, pushHistory = true) {
    let page = Number(rawPage);
    if (![1, 2, 3, 4, 5].includes(page)) page = 1;

    const selected = getSelectedGift();
    // Guard pages 3-5 if no choice has been made yet
    if (page >= 3 && !selected) {
      page = 2;
    }

    if (page === 2) renderChoiceState();
    if (page === 3) renderRevealPage();
    if (page === 4) renderCluePage();

    document.querySelectorAll(".mag-page").forEach((sec) => {
      sec.classList.toggle("active", Number(sec.getAttribute("data-page")) === page);
    });

    updatePageIndicator(page);
    window.scrollTo({ top: 0, behavior: "smooth" });

    if (pushHistory) {
      const targetHash = `#page-${page}`;
      if (window.location.hash !== targetHash) {
        history.pushState({ page }, "", targetHash);
      }
    }
  }

  function parsePageFromHash() {
    const match = window.location.hash.match(/^#page-([1-5])$/);
    if (match) return Number(match[1]);
    return getSelectedGift() ? 1 : 1;
  }

  function openConfirmModal(choice) {
    if (getSelectedGift()) return;
    pendingChoice = choice;
    const modal = document.getElementById("confirmModal");
    const label = document.getElementById("modalChoiceLabel");
    const d = GIFT_DATA[choice];
    label.textContent = `${d.code}：${d.title}`;
    modal.classList.remove("hidden");
  }

  function closeConfirmModal() {
    pendingChoice = null;
    document.getElementById("confirmModal").classList.add("hidden");
  }

  // Event bindings
  document.addEventListener("click", (e) => {
    const goBtn = e.target.closest("[data-go]");
    if (goBtn) {
      goToPage(goBtn.getAttribute("data-go"), true);
      return;
    }

    const selectBtn = e.target.closest("[data-select-gift]");
    if (selectBtn) {
      const choice = selectBtn.getAttribute("data-select-gift");
      openConfirmModal(choice);
      return;
    }
  });

  document.getElementById("brandBtn").addEventListener("click", () => {
    goToPage(1, true);
  });

  document.getElementById("confirmChoiceBtn").addEventListener("click", () => {
    if (!pendingChoice) return;
    const choice = pendingChoice;
    setSelectedGift(choice);
    setHintOpen(false);
    closeConfirmModal();
    renderChoiceState();
    goToPage(3, true);
  });

  document.getElementById("cancelChoiceBtn").addEventListener("click", () => {
    closeConfirmModal();
  });

  document.getElementById("toggleHintBtn").addEventListener("click", () => {
    const next = !isHintOpen();
    setHintOpen(next);
    const panel = document.getElementById("extraHintPanel");
    const btn = document.getElementById("toggleHintBtn");
    panel.classList.toggle("hidden", !next);
    btn.setAttribute("aria-expanded", next ? "true" : "false");
    btn.innerHTML = next
      ? `追加ヒントを閉じる <span class="arrow">－</span>`
      : `追加ヒントを見る <span class="arrow">＋</span>`;
  });

  // Hidden reset helper for the gift giver (tap colophon title 5 times on Page 05)
  document.getElementById("colophonMark").addEventListener("click", () => {
    colophonTaps += 1;
    clearTimeout(colophonTimer);
    colophonTimer = setTimeout(() => {
      colophonTaps = 0;
    }, 2000);
    if (colophonTaps >= 5) {
      colophonTaps = 0;
      if (window.confirm("テスト用に選択状態をリセットしますか？")) {
        localStorage.removeItem(STORAGE_KEYS.gift);
        localStorage.removeItem(STORAGE_KEYS.hintOpen);
        renderChoiceState();
        goToPage(1, true);
      }
    }
  });

  window.addEventListener("popstate", () => {
    goToPage(parsePageFromHash(), false);
  });

  // Initial load
  applyImageFallbacks(document);
  renderChoiceState();
  const initialPage = parsePageFromHash();
  goToPage(initialPage, false);
  if (!window.location.hash) {
    history.replaceState({ page: initialPage }, "", `#page-${initialPage}`);
  }
})();
