/**
 * ============================================================================
 * المنظّم الرئيسي لرحلة «إلى سحابة… من السَّدَف»
 * ----------------------------------------------------------------------------
 * يدير المشاهد الثمانية، تحوّلات النجمة المرشدة، حفظ التقدّم محليًا،
 * الرجوع الفوري لقراءة الرسائل المفتوحة، الهدايا التفاعلية، وحفظ البطاقة.
 * ============================================================================
 */

(function () {
  "use strict";

  const STATE_KEY = "sahaba_alsadaf_journey_state_v1";
  const content = window.SAHABA_CONTENT;
  const art = window.SAHABA_ART;
  const sky = window.SAHABA_SKY;
  const audio = window.SAHABA_AUDIO;
  const cardGen = window.SAHABA_CARD;

  const defaultState = () => ({
    currentScene: 1,
    maxUnlocked: 1,
    candlesBlown: false,
    envelopeOpened: false,
    sunlightRevealed: false,
    openedGifts: {}, // { smile: true, sky: true, word: true }
    revealedWishes: [false, false, false],
  });

  let state = loadState();
  let activeTransitionTimer = null;
  let activeTransitionFinish = null;
  let lastGeneratedCard = null;

  // عناصر الواجهة الرئيسية
  const el = {};

  function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return {
        ...defaultState(),
        ...parsed,
        currentScene: clampScene(parsed.currentScene || 1),
        maxUnlocked: clampScene(parsed.maxUnlocked || 1),
        openedGifts: parsed.openedGifts && typeof parsed.openedGifts === "object" ? parsed.openedGifts : {},
        revealedWishes:
          Array.isArray(parsed.revealedWishes) && parsed.revealedWishes.length === 3
            ? parsed.revealedWishes
            : [false, false, false],
      };
    } catch (_) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STATE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function clampScene(n) {
    const num = Number(n);
    if (!Number.isFinite(num)) return 1;
    return Math.max(1, Math.min(8, Math.round(num)));
  }

  function isReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function cacheElements() {
    el.body = document.body;
    el.skyCanvas = document.getElementById("skyCanvas");
    el.ambientClouds = document.getElementById("ambientClouds");
    el.guidingStar = document.getElementById("guidingStar");
    el.transitionVeil = document.getElementById("transitionVeil");
    el.skipTransitionBtn = document.getElementById("skipTransitionBtn");

    el.backBtn = document.getElementById("backBtn");
    el.soundBtn = document.getElementById("soundBtn");
    el.starProgress = document.getElementById("starProgress");

    // المشهد 1
    el.scene1 = document.getElementById("scene-1");
    el.scene1Emblem = document.getElementById("scene1Emblem");
    el.heroStarBtn = document.getElementById("heroStarBtn");
    el.heroStarSlot = document.getElementById("heroStarSlot");
    el.scene1CloudSlot = document.getElementById("scene1CloudSlot");
    el.scene1Heading = document.getElementById("scene1Heading");
    el.scene1Intro = document.getElementById("scene1Intro");
    el.startJourneyBtn = document.getElementById("startJourneyBtn");

    // المشهد 2
    el.flowerStage = document.getElementById("flowerStage");
    el.scene2Quote = document.getElementById("scene2Quote");
    el.scene2Story = document.getElementById("scene2Story");
    el.petalCardBtn = document.getElementById("petalCardBtn");
    el.petalCardText = document.getElementById("petalCardText");

    // المشهد 3
    el.cakeSlot = document.getElementById("cakeSlot");
    el.kittyCakeFigure = document.getElementById("kittyCakeFigure");
    el.kittyCaption = document.getElementById("kittyCaption");
    el.scene3Heading = document.getElementById("scene3Heading");
    el.scene3Subtext = document.getElementById("scene3Subtext");
    el.beforeCandlesBlock = document.getElementById("beforeCandlesBlock");
    el.scene3WishPrompt = document.getElementById("scene3WishPrompt");
    el.blowCandlesBtn = document.getElementById("blowCandlesBtn");
    el.afterCandlesBlock = document.getElementById("afterCandlesBlock");
    el.scene3AfterIntro = document.getElementById("scene3AfterIntro");
    el.scene3AfterPrayer = document.getElementById("scene3AfterPrayer");
    el.toEnvelopeBtn = document.getElementById("toEnvelopeBtn");

    // المشهد 4
    el.envelopeContainer = document.getElementById("envelopeContainer");
    el.scene4Title = document.getElementById("scene4Title");
    el.scene4Subtitle = document.getElementById("scene4Subtitle");
    el.waxSealBtn = document.getElementById("waxSealBtn");
    el.sealStarSlot = document.getElementById("sealStarSlot");
    el.waxSealSlot = document.getElementById("waxSealSlot");
    el.envelopeCloudSlot = document.getElementById("envelopeCloudSlot");
    el.scene4Hint = document.getElementById("scene4Hint");
    el.openEnvelopeFallbackBtn = document.getElementById("openEnvelopeFallbackBtn");

    // المشهد 5
    el.herMessagePaper = document.getElementById("herMessagePaper");
    el.scene5HerMessage = document.getElementById("scene5HerMessage");
    el.illuminateActionWrap = document.getElementById("illuminateActionWrap");
    el.illuminateBtn = document.getElementById("illuminateBtn");
    el.alsadafReplyWrap = document.getElementById("alsadafReplyWrap");
    el.scene5Reply = document.getElementById("scene5Reply");
    el.toGiftsBtn = document.getElementById("toGiftsBtn");

    // المشهد 6
    el.scene6Heading = document.getElementById("scene6Heading");
    el.scene6Hint = document.getElementById("scene6Hint");
    el.giftsGrid = document.getElementById("giftsGrid");
    el.toFinalLetterBtn = document.getElementById("toFinalLetterBtn");

    // المشهد 7
    el.scene7Heading = document.getElementById("scene7Heading");
    el.scene7Body = document.getElementById("scene7Body");
    el.scene7Signature = document.getElementById("scene7Signature");
    el.toConstellationBtn = document.getElementById("toConstellationBtn");

    // المشهد 8
    el.constellationWrapper = document.getElementById("constellationWrapper");
    el.scene8Caption = document.getElementById("scene8Caption");
    el.constellationSlot = document.getElementById("constellationSlot");
    el.starPickerPanel = document.getElementById("starPickerPanel");
    el.starPickerHint = document.getElementById("starPickerHint");
    el.starPickerChips = document.getElementById("starPickerChips");
    el.finaleEmblemSlot = document.getElementById("finaleEmblemSlot");
    el.scene8CardText = document.getElementById("scene8CardText");
    el.scene8Signature = document.getElementById("scene8Signature");
    el.saveCardBtn = document.getElementById("saveCardBtn");
    el.revisitStarBtn = document.getElementById("revisitStarBtn");
    el.replayBtn = document.getElementById("replayBtn");

    // نوافذ الهدايا وحفظ البطاقة
    el.giftModal = document.getElementById("giftModal");
    el.closeGiftModalBtn = document.getElementById("closeGiftModalBtn");
    el.giftModalDoneBtn = document.getElementById("giftModalDoneBtn");
    el.giftModalBadge = document.getElementById("giftModalBadge");
    el.giftModalTitle = document.getElementById("giftModalTitle");
    el.giftModalBody = document.getElementById("giftModalBody");

    el.cardModal = document.getElementById("cardModal");
    el.closeCardModalBtn = document.getElementById("closeCardModalBtn");
    el.cardModalTitle = document.getElementById("cardModalTitle");
    el.cardModalHint = document.getElementById("cardModalHint");
    el.cardPreviewImg = document.getElementById("cardPreviewImg");
    el.cardDownloadAgainBtn = document.getElementById("cardDownloadAgainBtn");
    el.cardShareBtn = document.getElementById("cardShareBtn");
  }

  function renderLines(targetEl, lines) {
    targetEl.innerHTML = lines.map((line) => escapeHtml(line)).join("<br>");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /**
   * تهيئة كل النصوص والأصول البصرية داخل المشاهد الثمانية
   */
  function populateContent() {
    // السحب الخلفية اللؤلؤية
    el.ambientClouds.innerHTML = `
      <div class="ambient-cloud-item ambient-cloud-item--1">${art.pearlCloudSVG(2)}</div>
      <div class="ambient-cloud-item ambient-cloud-item--2">${art.pearlCloudSVG(1)}</div>
      <div class="ambient-cloud-item ambient-cloud-item--3">${art.pearlCloudSVG(3)}</div>
    `;

    // النجمة المرشدة العائمة
    el.guidingStar.innerHTML = art.guidingStarSVG(50);

    // مؤشر التقدّم: ثماني نجوم
    el.starProgress.innerHTML = content.stars
      .map(
        (s) => `
          <button
            type="button"
            class="progress-star-btn"
            data-target-scene="${s.id}"
            title="${escapeHtml(s.name)}"
            aria-label="المشهد ${s.id}: ${escapeHtml(s.name)}"
          >
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M10 1.5L11.8 8.2L18.5 10L11.8 11.8L10 18.5L8.2 11.8L1.5 10L8.2 8.2Z"/>
            </svg>
          </button>
        `
      )
      .join("");

    // المشهد 1
    el.scene1Emblem.innerHTML = art.emblemSVG();
    el.heroStarSlot.innerHTML = art.guidingStarSVG(76);
    el.scene1CloudSlot.insertAdjacentHTML("afterbegin", art.pearlCloudSVG(1));
    renderLines(el.scene1Heading, content.scenes.scene1.headingLines);
    renderLines(el.scene1Intro, content.scenes.scene1.introLines);
    el.startJourneyBtn.textContent = content.scenes.scene1.cta;

    // المشهد 2
    el.flowerStage.innerHTML = art.flowerBloomSVG();
    renderLines(el.scene2Quote, content.scenes.scene2.quoteLines);
    el.scene2Story.innerHTML = content.scenes.scene2.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    el.petalCardText.textContent = content.scenes.scene2.petalCardCta;

    // المشهد 3
    el.cakeSlot.innerHTML = art.cakeSVG();
    el.kittyCakeFigure.innerHTML = art.helloKittySVG("cake");
    el.kittyCaption.textContent = content.scenes.scene3.kittyCaption;
    renderLines(el.scene3Heading, content.scenes.scene3.mainHeadingLines);
    el.scene3Subtext.textContent = content.scenes.scene3.subtext;
    renderLines(el.scene3WishPrompt, content.scenes.scene3.wishPromptLines);
    el.blowCandlesBtn.textContent = content.scenes.scene3.blowCandlesCta;
    renderLines(el.scene3AfterIntro, content.scenes.scene3.afterBlowIntroLines);
    el.scene3AfterPrayer.textContent = content.scenes.scene3.afterBlowPrayer;
    el.toEnvelopeBtn.textContent = content.scenes.scene3.nextCta;

    // المشهد 4
    el.scene4Title.textContent = content.scenes.scene4.envelopeTitle;
    renderLines(el.scene4Subtitle, content.scenes.scene4.envelopeSubtitleLines);
    el.sealStarSlot.innerHTML = art.guidingStarSVG(34);
    el.waxSealSlot.innerHTML = art.waxSealSVG();
    el.envelopeCloudSlot.innerHTML = art.pearlCloudSVG(2);
    el.scene4Hint.textContent = content.scenes.scene4.sealHint;

    // المشهد 5 (رسالتها الأصلية بأسلوبها حرفيًا مع إبراز العبارة بصريًا)
    el.scene5HerMessage.innerHTML = `${escapeHtml(content.scenes.scene5.herMessageBefore)}<span class="her-message-highlight">${escapeHtml(content.scenes.scene5.herMessageHighlight)}</span>`;
    el.illuminateBtn.textContent = content.scenes.scene5.illuminateCta;
    el.scene5Reply.innerHTML = content.scenes.scene5.replyParagraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    el.toGiftsBtn.textContent = content.scenes.scene5.nextCta;

    // المشهد 6
    el.scene6Heading.textContent = content.scenes.scene6.heading;
    el.scene6Hint.textContent = content.scenes.scene6.hint;
    renderGiftBoxes();
    el.toFinalLetterBtn.textContent = content.scenes.scene6.nextCta;

    // المشهد 7
    el.scene7Heading.textContent = content.scenes.scene7.heading;
    el.scene7Body.innerHTML = content.scenes.scene7.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    el.scene7Signature.textContent = content.scenes.scene7.signature;
    el.toConstellationBtn.textContent = content.scenes.scene7.nextCta;

    // المشهد 8
    el.scene8Caption.textContent = content.scenes.scene8.constellationCaption;
    el.constellationSlot.innerHTML = art.constellationSVG(content.stars);
    el.starPickerHint.textContent = content.scenes.scene8.revisitHint;
    el.starPickerChips.innerHTML = content.stars
      .map(
        (s) => `
          <button type="button" class="star-chip-btn" data-jump-scene="${s.id}">
            <span aria-hidden="true">✦</span>
            <span>${escapeHtml(s.name)}</span>
          </button>
        `
      )
      .join("");
    el.finaleEmblemSlot.innerHTML = art.emblemSVG();
    el.scene8CardText.innerHTML = content.scenes.scene8.cardParagraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");
    el.scene8Signature.textContent = content.scenes.scene8.cardSignature;
    el.saveCardBtn.textContent = content.scenes.scene8.saveCta;
    el.revisitStarBtn.textContent = content.scenes.scene8.revisitCta;
    el.replayBtn.textContent = content.scenes.scene8.replayCta;

    // نافذة البطاقة
    el.cardModalTitle.textContent = content.ui.cardSavedTitle;
    el.cardModalHint.textContent = content.ui.cardSavedHint;
    el.cardDownloadAgainBtn.textContent = content.ui.cardDownloadAgain;
  }

  function renderGiftBoxes() {
    el.giftsGrid.innerHTML = content.scenes.scene6.gifts
      .map((gift, idx) => {
        const opened = Boolean(state.openedGifts[gift.id]);
        return `
          <button type="button" class="gift-card-btn ${opened ? "is-opened" : ""}" data-gift-id="${gift.id}">
            <span class="gift-opened-pill">${escapeHtml(content.ui.giftOpenedBadge)}</span>
            ${art.giftBoxSVG(idx)}
            <span class="gift-card-info">
              <span class="gift-card-meta">${escapeHtml(gift.starLabel)} ✦</span>
              <span class="gift-card-title">${escapeHtml(gift.title)}</span>
            </span>
          </button>
        `;
      })
      .join("");
  }

  /**
   * انتقال ناعم وقصير بين المشاهد مع إمكانية التجاوز الفوري
   */
  function runTransition(veilClass, durationMs, onComplete) {
    cancelTransition();

    if (isReducedMotion() || durationMs <= 0) {
      onComplete();
      return;
    }

    el.transitionVeil.className = `transition-veil is-active ${veilClass || ""}`;
    el.transitionVeil.setAttribute("aria-hidden", "false");

    activeTransitionFinish = () => {
      cancelTransition();
      onComplete();
    };

    activeTransitionTimer = setTimeout(() => {
      if (activeTransitionFinish) {
        const fn = activeTransitionFinish;
        activeTransitionFinish = null;
        fn();
      }
    }, durationMs);
  }

  function cancelTransition() {
    if (activeTransitionTimer) {
      clearTimeout(activeTransitionTimer);
      activeTransitionTimer = null;
    }
    activeTransitionFinish = null;
    el.transitionVeil.className = "transition-veil";
    el.transitionVeil.setAttribute("aria-hidden", "true");
  }

  /**
   * إظهار مشهد محدد وتحديث الإضاءة والنجمة المرشدة ومؤشر التقدّم
   */
  function goToScene(sceneNum, options = {}) {
    const target = clampScene(sceneNum);
    state.currentScene = target;
    if (target > state.maxUnlocked) {
      state.maxUnlocked = target;
    }
    saveState();

    // إخفاء كافة المشاهد وتفعيل المشهد المطلوب
    document.querySelectorAll(".scene").forEach((sec) => {
      const id = Number(sec.dataset.scene);
      if (id === target) {
        sec.hidden = false;
        requestAnimationFrame(() => {
          sec.classList.add("is-active");
        });
      } else {
        sec.classList.remove("is-active");
        sec.hidden = true;
      }
    });

    // العودة لأعلى الشاشة عند تغيير المشهد
    window.scrollTo({ top: 0, behavior: isReducedMotion() ? "auto" : "smooth" });

    // تحديث الإضاءة ونمط السماء
    updateAtmosphere(target);

    // تحديث النجمة المرشدة العائمة
    updateGuidingStar(target);

    // تحديث شريط التحكم ومؤشر النجوم الثماني
    updateHud(target);

    // مزامنة الحالة التفاعلية داخل المشهد
    syncSceneState(target, options);
  }

  function updateAtmosphere(sceneNum) {
    el.body.className = el.body.className
      .split(/\s+/)
      .filter((c) => !c.startsWith("light-level-"))
      .join(" ");

    if (sceneNum === 5 && state.sunlightRevealed) {
      el.body.classList.add("light-level-sun");
      sky.setMode("sun");
      return;
    }

    el.body.classList.add(`light-level-${sceneNum}`);
    if (sceneNum === 7) {
      sky.setMode("calm");
    } else if (sceneNum === 8) {
      sky.setMode("constellation");
    } else if (sceneNum >= 5) {
      sky.setMode("warm");
    } else {
      sky.setMode("night");
    }
  }

  function updateGuidingStar(sceneNum) {
    // في المشهد 1 النجمة موجودة في وسط السماء، وفي المشهد 4 تستقر على الختم، وفي 8 تجتمع في الكوكبة
    el.guidingStar.className = "guiding-star-float";
    if (sceneNum === 2) {
      el.guidingStar.classList.add("is-visible", "pos-top-right");
    } else if (sceneNum === 3) {
      el.guidingStar.classList.add("is-visible", "pos-top-left");
    } else if (sceneNum === 5 || sceneNum === 6) {
      el.guidingStar.classList.add("is-visible", "pos-top-center");
    } else if (sceneNum === 7) {
      el.guidingStar.classList.add("is-visible", "pos-top-right");
    }
  }

  function updateHud(sceneNum) {
    el.backBtn.hidden = sceneNum <= 1;

    const starBtns = el.starProgress.querySelectorAll(".progress-star-btn");
    starBtns.forEach((btn) => {
      const id = Number(btn.dataset.targetScene);
      const isUnlocked = id <= state.maxUnlocked;
      btn.classList.toggle("is-lit", id <= state.maxUnlocked);
      btn.classList.toggle("is-current", id === sceneNum);
      btn.disabled = !isUnlocked;
      btn.setAttribute("aria-current", id === sceneNum ? "step" : "false");
    });
  }

  function syncSceneState(sceneNum, options) {
    // تنظيف حركة المشهد 1 عند العودة إليه
    if (sceneNum === 1) {
      el.scene1.classList.remove("is-following");
    }

    // المشهد 2: تفتّح الزهرة عند وصول القطرة
    if (sceneNum === 2) {
      el.flowerStage.classList.remove("is-bloomed");
      const delay = isReducedMotion() || options.instant ? 20 : 480;
      setTimeout(() => {
        el.flowerStage.classList.add("is-bloomed");
        if (!options.instant) audio.playSfx("drop");
      }, delay);
    }

    // المشهد 3: إطلاق قصاصات احتفالية + استعادة حالة الشموع
    if (sceneNum === 3) {
      applyCandlesUI(state.candlesBlown);
      if (!state.candlesBlown && !options.instant) {
        sky.launchConfetti();
        audio.playSfx("chime");
      }
    }

    // المشهد 4: الظرف يكون جاهزًا للفتح (حتى عند الرجوع للوراء للاستمتاع بحركته)
    if (sceneNum === 4) {
      el.envelopeContainer.classList.remove("is-opening");
    }

    // المشهد 5: عند الرجوع لرسالة سبق إضاءتها تظهر جاهزة للقراءة مباشرة
    if (sceneNum === 5) {
      applySunlightUI(state.sunlightRevealed);
    }

    // المشهد 6: تحديث شارات الهدايا المفتوحة
    if (sceneNum === 6) {
      renderGiftBoxes();
    }

    // المشهد 8: إخفاء لوحة اختيار النجوم افتراضيًا
    if (sceneNum === 8) {
      el.starPickerPanel.hidden = true;
      el.constellationWrapper.classList.remove("is-picking");
    }
  }

  function applyCandlesUI(blown) {
    const candles = el.cakeSlot.querySelectorAll(".cake-candle");
    candles.forEach((c) => c.classList.toggle("is-out", blown));
    el.beforeCandlesBlock.hidden = blown;
    el.afterCandlesBlock.hidden = !blown;
  }

  function applySunlightUI(revealed) {
    el.herMessagePaper.classList.toggle("is-illuminated", revealed);
    el.illuminateActionWrap.hidden = revealed;
    el.alsadafReplyWrap.hidden = !revealed;
    if (revealed && state.currentScene === 5) {
      el.body.className = el.body.className
        .split(/\s+/)
        .filter((c) => !c.startsWith("light-level-"))
        .concat("light-level-sun")
        .join(" ");
      sky.setMode("sun");
    }
  }

  /**
   * فتح نافذة الهدية المحددة في المشهد السادس
   */
  function openGiftModal(giftId) {
    const gift = content.scenes.scene6.gifts.find((g) => g.id === giftId);
    if (!gift) return;

    audio.unlockOnGesture();
    audio.playSfx("gift");

    state.openedGifts[giftId] = true;
    saveState();
    renderGiftBoxes();

    el.giftModalBadge.textContent = gift.starLabel;
    el.giftModalTitle.textContent = gift.title;

    if (gift.type === "kitty") {
      el.giftModalBody.innerHTML = `
        <div class="gift-kitty-stage">${art.helloKittySVG("hug")}</div>
        <div class="gift-message-box gift-message-box--pink">
          ${gift.messageLines.map((l) => escapeHtml(l)).join("<br>")}
        </div>
      `;
    } else if (gift.type === "wishes") {
      renderMiniSkyGift(gift);
    } else {
      el.giftModalBody.innerHTML = `
        <div style="font-size: 2rem; color: var(--gold-soft);" aria-hidden="true">✦ 🤍 ✦</div>
        <div class="gift-message-box">
          ${gift.messageLines.map((l) => escapeHtml(l)).join("<br>")}
        </div>
      `;
    }

    el.giftModal.hidden = false;
    el.closeGiftModalBtn.focus();
  }

  function renderMiniSkyGift(gift) {
    const starPositions = [
      { top: "32%", left: "76%", delay: "0s" },
      { top: "56%", left: "48%", delay: "0.4s" },
      { top: "34%", left: "22%", delay: "0.8s" },
    ];

    const starsMarkup = starPositions
      .map((pos, idx) => {
        const revealed = Boolean(state.revealedWishes[idx]);
        return `
          <button
            type="button"
            class="mini-sky-star-btn ${revealed ? "is-revealed" : ""}"
            data-wish-idx="${idx}"
            style="top:${pos.top}; left:${pos.left}; --delay:${pos.delay};"
            aria-label="اكشفي الأمنية ${idx + 1}"
          >
            <svg viewBox="0 0 36 36" fill="currentColor" aria-hidden="true">
              <path d="M18 2L21.6 14.4L34 18L21.6 21.6L18 34L14.4 21.6L2 18L14.4 14.4Z"/>
            </svg>
          </button>
        `;
      })
      .join("");

    const wishesMarkup = gift.wishes
      .map((wish, idx) => {
        const revealed = Boolean(state.revealedWishes[idx]);
        return `
          <div class="mini-wish-item ${revealed ? "is-revealed" : ""}" data-wish-row="${idx}">
            ${revealed ? `✦ ${escapeHtml(wish)}` : "المسي نجمة في السماء لتظهر أمنيتها…"}
          </div>
        `;
      })
      .join("");

    el.giftModalBody.innerHTML = `
      <p class="subtle-hint" style="margin:0;">${escapeHtml(gift.tapHint)}</p>
      <div class="mini-sky-box" id="miniSkyBox">
        ${starsMarkup}
      </div>
      <div class="mini-sky-wishes-list">
        ${wishesMarkup}
      </div>
      <p class="mini-sky-footer">${gift.footerLines.map((l) => escapeHtml(l)).join("<br>")}</p>
    `;

    el.giftModalBody.querySelectorAll(".mini-sky-star-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.wishIdx);
        audio.playSfx("star");
        state.revealedWishes[idx] = true;
        saveState();
        renderMiniSkyGift(gift);
      });
    });
  }

  function closeGiftModal() {
    el.giftModal.hidden = true;
  }

  function closeCardModal() {
    el.cardModal.hidden = true;
  }

  /**
   * ربط كافة التفاعلات والأحداث
   */
  function bindEvents() {
    // زر تخطي الانتقال الفوري
    el.skipTransitionBtn.addEventListener("click", () => {
      if (activeTransitionFinish) {
        const fn = activeTransitionFinish;
        activeTransitionFinish = null;
        fn();
      } else {
        cancelTransition();
      }
    });

    // زر الرجوع في الشريط العلوي
    el.backBtn.addEventListener("click", () => {
      audio.unlockOnGesture();
      audio.playSfx("star");
      if (state.currentScene > 1) {
        goToScene(state.currentScene - 1, { instant: true });
      }
    });

    // النجوم الثماني في مؤشر التقدّم العلوي
    el.starProgress.addEventListener("click", (evt) => {
      const btn = evt.target.closest(".progress-star-btn");
      if (!btn || btn.disabled) return;
      audio.unlockOnGesture();
      audio.playSfx("star");
      const target = Number(btn.dataset.targetScene);
      if (target !== state.currentScene) {
        goToScene(target, { instant: true });
      }
    });

    // زر الصوت (تشغيل / كتم)
    el.soundBtn.addEventListener("click", () => {
      const enabled = audio.toggle();
      updateSoundButtonUI(enabled);
    });

    // المشهد 1: اتبعي النجمة (بالضغط على الزر أو على النجمة نفسها)
    const startJourney = () => {
      audio.unlockOnGesture();
      audio.playSfx("chime");
      if (isReducedMotion()) {
        goToScene(2);
        return;
      }
      el.scene1.classList.add("is-following");
      runTransition("transition-veil--stars", 980, () => {
        goToScene(2);
      });
    };
    el.startJourneyBtn.addEventListener("click", startJourney);
    el.heroStarBtn.addEventListener("click", startJourney);

    // المشهد 2: الضغط على بطاقة البتلات -> اتساع الإضاءة نحو الكعكة
    el.petalCardBtn.addEventListener("click", () => {
      audio.unlockOnGesture();
      audio.playSfx("chime");
      runTransition("transition-veil--bloom", 650, () => {
        goToScene(3);
      });
    });

    // المشهد 3: إطفاء الشموع بالتتابع -> دخان خفيف -> لمعان النجوم -> ظهور الدعاء المعتمد
    el.blowCandlesBtn.addEventListener("click", () => {
      audio.unlockOnGesture();
      audio.playSfx("blow");
      el.blowCandlesBtn.disabled = true;

      const candles = Array.from(el.cakeSlot.querySelectorAll(".cake-candle"));
      const cakeSvg = el.cakeSlot.querySelector(".art-cake");

      if (isReducedMotion()) {
        state.candlesBlown = true;
        saveState();
        applyCandlesUI(true);
        el.blowCandlesBtn.disabled = false;
        return;
      }

      candles.forEach((candle, idx) => {
        setTimeout(() => {
          candle.classList.add("is-out");
        }, idx * 140);
      });

      setTimeout(() => {
        sky.flashStars();
        if (cakeSvg) cakeSvg.classList.add("stars-sparkle");
        audio.playSfx("star");
      }, candles.length * 140 + 180);

      setTimeout(() => {
        state.candlesBlown = true;
        saveState();
        applyCandlesUI(true);
        el.blowCandlesBtn.disabled = false;
      }, candles.length * 140 + 480);
    });

    // المشهد 3 -> المشهد 4: التفاف دخان الشموع وكشف الظرف
    el.toEnvelopeBtn.addEventListener("click", () => {
      audio.unlockOnGesture();
      audio.playSfx("star");
      runTransition("transition-veil--smoke", 680, () => {
        goToScene(4);
      });
    });

    // المشهد 4: لمس الختم الذهبي (أو زر فتح الظرف) -> فتح الظرف وخروج الشعاع الدافئ -> المشهد 5
    const openEnvelope = () => {
      audio.unlockOnGesture();
      audio.playSfx("envelope");
      state.envelopeOpened = true;
      saveState();

      if (isReducedMotion()) {
        goToScene(5);
        return;
      }

      el.envelopeContainer.classList.add("is-opening");
      runTransition("transition-veil--sunray", 920, () => {
        goToScene(5);
      });
    };
    el.waxSealBtn.addEventListener("click", openEnvelope);
    el.openEnvelopeFallbackBtn.addEventListener("click", openEnvelope);

    // المشهد 5: «كلماتكِ أضاءت المكان» -> اتساع الضوء وظلال النافذة وظهور رد السَّدَف
    el.illuminateBtn.addEventListener("click", () => {
      audio.unlockOnGesture();
      audio.playSfx("sunlight");
      state.sunlightRevealed = true;
      saveState();
      applySunlightUI(true);
      setTimeout(() => {
        el.alsadafReplyWrap.scrollIntoView({ behavior: isReducedMotion() ? "auto" : "smooth", block: "nearest" });
      }, 150);
    });

    // المشهد 5 -> المشهد 6: مرور الضوء على النجوم الثلاث وكشف الهدايا
    el.toGiftsBtn.addEventListener("click", () => {
      audio.unlockOnGesture();
      audio.playSfx("chime");
      runTransition("transition-veil--stars", 620, () => {
        goToScene(6);
      });
    });

    // المشهد 6: فتح الهدايا الثلاث بأي ترتيب
    el.giftsGrid.addEventListener("click", (evt) => {
      const btn = evt.target.closest(".gift-card-btn");
      if (!btn) return;
      openGiftModal(btn.dataset.giftId);
    });

    // إغلاق نافذة الهدية
    el.closeGiftModalBtn.addEventListener("click", closeGiftModal);
    el.giftModalDoneBtn.addEventListener("click", closeGiftModal);
    el.giftModal.addEventListener("click", (evt) => {
      if (evt.target === el.giftModal) closeGiftModal();
    });

    // المشهد 6 -> المشهد 7 (متاح دائمًا)
    el.toFinalLetterBtn.addEventListener("click", () => {
      audio.unlockOnGesture();
      audio.playSfx("star");
      runTransition("transition-veil--bloom", 560, () => {
        goToScene(7);
      });
    });

    // المشهد 7 -> المشهد 8 (الكوكبة الختامية)
    el.toConstellationBtn.addEventListener("click", () => {
      audio.unlockOnGesture();
      audio.playSfx("sunlight");
      runTransition("transition-veil--stars", 680, () => {
        goToScene(8);
      });
    });

    // المشهد 8: التفاعل مع نجوم الكوكبة الثماني باللمس أو لوحة المفاتيح
    el.constellationSlot.addEventListener("click", (evt) => {
      const node = evt.target.closest(".constellation-node");
      if (!node) return;
      const sceneId = Number(node.dataset.scene);
      audio.unlockOnGesture();
      audio.playSfx("star");
      goToScene(sceneId, { instant: true });
    });

    el.constellationSlot.addEventListener("keydown", (evt) => {
      if (evt.key !== "Enter" && evt.key !== " ") return;
      const node = evt.target.closest(".constellation-node");
      if (!node) return;
      evt.preventDefault();
      const sceneId = Number(node.dataset.scene);
      audio.unlockOnGesture();
      audio.playSfx("star");
      goToScene(sceneId, { instant: true });
    });

    // زر «ارجعي لنجمتكِ المفضّلة»
    el.revisitStarBtn.addEventListener("click", () => {
      audio.unlockOnGesture();
      audio.playSfx("star");
      const show = el.starPickerPanel.hidden;
      el.starPickerPanel.hidden = !show;
      el.constellationWrapper.classList.toggle("is-picking", show);
      if (show) {
        el.constellationWrapper.scrollIntoView({ behavior: isReducedMotion() ? "auto" : "smooth", block: "start" });
      }
    });

    el.starPickerChips.addEventListener("click", (evt) => {
      const btn = evt.target.closest(".star-chip-btn");
      if (!btn) return;
      audio.unlockOnGesture();
      audio.playSfx("star");
      goToScene(Number(btn.dataset.jumpScene), { instant: true });
    });

    // زر «احفظي ذكراكِ» -> توليد وتنزيل البطاقة الطولية عالية الجودة
    el.saveCardBtn.addEventListener("click", async () => {
      audio.unlockOnGesture();
      audio.playSfx("chime");
      const originalText = content.scenes.scene8.saveCta;
      el.saveCardBtn.disabled = true;
      el.saveCardBtn.textContent = content.ui.cardSavingLabel;

      try {
        lastGeneratedCard = await cardGen.generateCard();
        cardGen.triggerDownload(lastGeneratedCard.dataUrl, lastGeneratedCard.fileName);

        el.cardPreviewImg.src = lastGeneratedCard.dataUrl;
        // تفعيل زر المشاركة الأصلي على الجوال (iOS Safari / Android) إن كان مدعومًا
        const canShareFile =
          Boolean(navigator.share) &&
          Boolean(navigator.canShare) &&
          lastGeneratedCard.blob &&
          navigator.canShare({
            files: [new File([lastGeneratedCard.blob], lastGeneratedCard.fileName, { type: "image/png" })],
          });
        el.cardShareBtn.hidden = !canShareFile;
        el.cardModal.hidden = false;
      } finally {
        el.saveCardBtn.disabled = false;
        el.saveCardBtn.textContent = originalText;
      }
    });

    el.cardDownloadAgainBtn.addEventListener("click", () => {
      if (lastGeneratedCard) {
        cardGen.triggerDownload(lastGeneratedCard.dataUrl, lastGeneratedCard.fileName);
      }
    });

    el.cardShareBtn.addEventListener("click", async () => {
      if (!lastGeneratedCard || !lastGeneratedCard.blob) return;
      try {
        const file = new File([lastGeneratedCard.blob], lastGeneratedCard.fileName, { type: "image/png" });
        await navigator.share({
          files: [file],
          title: content.meta.title,
          text: content.meta.tagline,
        });
      } catch (_) {}
    });

    el.closeCardModalBtn.addEventListener("click", closeCardModal);
    el.cardModal.addEventListener("click", (evt) => {
      if (evt.target === el.cardModal) closeCardModal();
    });

    // زر «نعيش الحكاية مرّة ثانية؟» -> تصفير كل التفاعلات والبدء من المشهد الأول
    el.replayBtn.addEventListener("click", () => {
      audio.unlockOnGesture();
      audio.playSfx("chime");
      state = defaultState();
      saveState();
      applyCandlesUI(false);
      applySunlightUI(false);
      renderGiftBoxes();
      runTransition("transition-veil--stars", 560, () => {
        goToScene(1, { instant: true });
      });
    });

    // إغلاق النوافذ بزر Escape
    document.addEventListener("keydown", (evt) => {
      if (evt.key === "Escape") {
        if (!el.giftModal.hidden) closeGiftModal();
        if (!el.cardModal.hidden) closeCardModal();
      }
    });
  }

  function updateSoundButtonUI(enabled) {
    el.soundBtn.setAttribute("aria-pressed", String(Boolean(enabled)));
    el.soundBtn.setAttribute(
      "aria-label",
      enabled ? content.ui.soundOffLabel : content.ui.soundOnLabel
    );
  }

  function init() {
    cacheElements();
    populateContent();
    sky.init(el.skyCanvas);

    const soundPref = audio.loadPreference();
    updateSoundButtonUI(soundPref);

    bindEvents();

    // استعادة المشهد المحفوظ (أو البداية من المشهد 1)
    goToScene(state.currentScene, { instant: state.currentScene > 1 });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
