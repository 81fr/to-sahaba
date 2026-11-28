/**
 * ============================================================================
 * محرك السماء والنجوم والقصاصات الاحتفالية والغبار الذهبي
 * ----------------------------------------------------------------------------
 * يحترم إعداد تقليل الحركة، ويخفّف الحركة تلقائيًا أثناء القراءة الهادئة،
 * ويوقف المؤثرات الثقيلة خارج المشهد الظاهر للحفاظ على سلاسة الجوال.
 * ============================================================================
 */

window.SAHABA_SKY = (function () {
  "use strict";

  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let canvas = null;
  let ctx = null;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let rafId = null;

  let stars = [];
  let confetti = [];
  let mode = "night"; // "night" | "warm" | "sun" | "calm" | "constellation"
  let lastTime = 0;

  function isReducedMotion() {
    return reducedMotionQuery.matches;
  }

  function init(canvasEl) {
    canvas = canvasEl;
    if (!canvas) return;
    ctx = canvas.getContext("2d");
    resize();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibility);

    if (reducedMotionQuery.addEventListener) {
      reducedMotionQuery.addEventListener("change", () => {
        if (isReducedMotion()) {
          stopLoop();
          drawStatic();
        } else {
          startLoop();
        }
      });
    }

    if (isReducedMotion()) {
      drawStatic();
    } else {
      startLoop();
    }
  }

  function resize() {
    if (!canvas) return;
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildStars();
    if (isReducedMotion()) drawStatic();
  }

  function buildStars() {
    const area = width * height;
    const count = Math.max(36, Math.min(95, Math.floor(area / 12000)));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.65 + 0.55,
      baseAlpha: Math.random() * 0.55 + 0.18,
      twinkleSpeed: Math.random() * 1.4 + 0.5,
      phase: Math.random() * Math.PI * 2,
      driftY: (Math.random() - 0.5) * 0.08,
      driftX: (Math.random() - 0.5) * 0.05,
      isGold: Math.random() < 0.36,
    }));
  }

  function setMode(nextMode) {
    mode = nextMode;
    if (isReducedMotion()) {
      drawStatic();
    }
  }

  /**
   * إطلاق قصاصات احتفالية خفيفة وراقية للحظات في مشهد الكعكة ثم تهدأ تلقائيًا
   */
  function launchConfetti() {
    if (isReducedMotion()) return;
    const colors = ["#F4DCA4", "#FFFDF8", "#C9A76D", "#F4A6B8", "#9DB6C4"];
    const count = width < 480 ? 34 : 52;
    confetti = Array.from({ length: count }, () => ({
      x: width * (0.2 + Math.random() * 0.6),
      y: height * (0.14 + Math.random() * 0.18),
      vx: (Math.random() - 0.5) * 2.6,
      vy: -(Math.random() * 2.8 + 1.2),
      size: Math.random() * 5 + 3.5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.14,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.95,
      shape: Math.random() < 0.4 ? "circle" : "rect",
    }));
  }

  /**
   * ومضة لمعان خفيفة للنجوم بعد إطفاء الشموع
   */
  function flashStars() {
    stars.forEach((s) => {
      s.flash = 1;
    });
  }

  function handleVisibility() {
    if (document.hidden) {
      stopLoop();
    } else if (!isReducedMotion()) {
      startLoop();
    }
  }

  function startLoop() {
    if (rafId !== null) return;
    lastTime = performance.now();
    rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function drawStatic() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);
    const isSun = mode === "sun";
    const isCalm = mode === "calm";

    for (let i = 0; i < stars.length; i++) {
      if (isCalm && i % 2 === 0) continue;
      const s = stars[i];
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle =
        isSun || s.isGold
          ? `rgba(244, 219, 164, ${s.baseAlpha})`
          : `rgba(255, 253, 248, ${s.baseAlpha * 0.85})`;
      ctx.fill();
    }
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    ctx.clearRect(0, 0, width, height);

    const t = now * 0.001;
    const isSun = mode === "sun";
    const isCalm = mode === "calm";

    for (let i = 0; i < stars.length; i++) {
      // تخفيف النجوم وحركتها أثناء قراءة الرسالة الأخيرة
      if (isCalm && i % 2 === 1) continue;
      const s = stars[i];

      if (isSun) {
        s.y -= 8 * dt;
        s.x += Math.sin(t + s.phase) * 4 * dt;
        if (s.y < -10) s.y = height + 10;
      } else if (!isCalm) {
        s.x += s.driftX;
        s.y += s.driftY;
        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;
      }

      if (s.flash > 0) {
        s.flash = Math.max(0, s.flash - dt * 1.4);
      }

      const speedMult = isCalm ? 0.35 : 1;
      const twinkle = 0.55 + 0.45 * Math.sin(t * s.twinkleSpeed * speedMult + s.phase);
      const alpha = Math.min(1, s.baseAlpha * twinkle + (s.flash || 0) * 0.55);
      const radius = s.r * (1 + (s.flash || 0) * 0.7);

      ctx.beginPath();
      ctx.arc(s.x, s.y, radius, 0, Math.PI * 2);

      if (isSun) {
        ctx.fillStyle = `rgba(248, 224, 166, ${alpha * 0.85})`;
      } else if (s.isGold) {
        ctx.fillStyle = `rgba(235, 207, 150, ${alpha})`;
      } else {
        ctx.fillStyle = `rgba(255, 253, 248, ${alpha * 0.9})`;
      }
      ctx.fill();
    }

    // رسم القصاصات الاحتفالية إن وجدت ثم اختفاؤها بهدوء
    if (confetti.length > 0) {
      for (let i = confetti.length - 1; i >= 0; i--) {
        const p = confetti[i];
        p.vy += 3.6 * dt;
        p.vx *= 0.992;
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        p.alpha -= 0.24 * dt;

        if (p.alpha <= 0 || p.y > height + 20) {
          confetti.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(-p.size / 2, -p.size * 0.32, p.size, p.size * 0.64);
        }
        ctx.restore();
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  return {
    init,
    setMode,
    launchConfetti,
    flashStars,
  };
})();
