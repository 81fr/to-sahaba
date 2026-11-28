/**
 * ============================================================================
 * مولّد البطاقة الختامية الطولية عالية الدقة (1080 × 1920)
 * ----------------------------------------------------------------------------
 * ينتظر اكتمال تحميل خط Almarai و Amiri ثم يرسم بطاقة فنية متقنة
 * تجمع السماء والنجوم الثماني والسحابة والشعاع الذهبي والنصوص العربية المعتمدة
 * والتوقيع بصورة سليمة دون أي أزرار واجهة.
 * ============================================================================
 */

window.SAHABA_CARD = (function () {
  "use strict";

  async function ensureFontsReady() {
    if (!document.fonts) return;
    try {
      await Promise.all([
        document.fonts.load('700 48px "Almarai"'),
        document.fonts.load('400 40px "Almarai"'),
        document.fonts.load('800 44px "Almarai"'),
        document.fonts.load('700 66px "Amiri"'),
        document.fonts.ready,
      ]);
    } catch (_) {
      // متابعة حتى لو تعذّر تحميل خط ويب واحد
    }
  }

  function drawFourPointStar(ctx, cx, cy, outerR, innerR, fillStyle) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    ctx.quadraticCurveTo(cx + innerR, cy - innerR, cx + outerR, cy);
    ctx.quadraticCurveTo(cx + innerR, cy + innerR, cx, cy + outerR);
    ctx.quadraticCurveTo(cx - innerR, cy + innerR, cx - outerR, cy);
    ctx.quadraticCurveTo(cx - innerR, cy - innerR, cx, cy - outerR);
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
    ctx.restore();
  }

  function drawPearlCloud(ctx, cx, cy, scale) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // هالة ضوء خلف السحابة
    const aura = ctx.createRadialGradient(0, -10, 15, 0, 0, 190);
    aura.addColorStop(0, "rgba(255, 244, 214, 0.38)");
    aura.addColorStop(1, "rgba(255, 244, 214, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, 190, 0, Math.PI * 2);
    ctx.fill();

    // جسم السحابة اللؤلؤي
    const grad = ctx.createLinearGradient(0, -70, 0, 65);
    grad.addColorStop(0, "rgba(255, 253, 248, 0.96)");
    grad.addColorStop(0.6, "rgba(247, 242, 234, 0.88)");
    grad.addColorStop(1, "rgba(157, 182, 196, 0.55)");

    ctx.beginPath();
    ctx.moveTo(-110, 48);
    ctx.bezierCurveTo(-142, 48, -162, 28, -162, 6);
    ctx.bezierCurveTo(-162, -14, -144, -29, -120, -32);
    ctx.bezierCurveTo(-108, -60, -78, -76, -44, -76);
    ctx.bezierCurveTo(-18, -76, 4, -64, 18, -46);
    ctx.bezierCurveTo(35, -64, 62, -74, 90, -74);
    ctx.bezierCurveTo(132, -74, 166, -46, 172, -12);
    ctx.bezierCurveTo(198, -10, 216, 8, 216, 26);
    ctx.bezierCurveTo(216, 40, 200, 48, 174, 48);
    ctx.closePath();

    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = "rgba(245, 224, 176, 0.85)";
    ctx.stroke();
    ctx.restore();
  }

  function wrapLines(ctx, text, maxWidth) {
    const rawLines = text.split("\n");
    const output = [];
    for (const raw of rawLines) {
      const words = raw.trim().split(/\s+/);
      let current = "";
      for (const word of words) {
        const test = current ? `${current} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && current) {
          output.push(current);
          current = word;
        } else {
          current = test;
        }
      }
      if (current) output.push(current);
    }
    return output;
  }

  async function generateCard() {
    await ensureFontsReady();

    const content = window.SAHABA_CONTENT;
    const W = 1080;
    const H = 1920;
    const canvas = document.createElement("canvas");
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext("2d");

    // 1. خلفية السماء المتدرجة العميقة والدافئة
    const bg = ctx.createLinearGradient(0, 0, W * 0.3, H);
    bg.addColorStop(0, "#121D2B");
    bg.addColorStop(0.42, "#1E3247");
    bg.addColorStop(0.75, "#263D53");
    bg.addColorStop(1, "#121D2B");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // 2. شعاع السَّدَف الذهبي المائل عبر السماء
    ctx.save();
    const beam = ctx.createLinearGradient(W * 0.9, 120, W * 0.15, H * 0.72);
    beam.addColorStop(0, "rgba(255, 240, 198, 0.34)");
    beam.addColorStop(0.45, "rgba(232, 206, 152, 0.14)");
    beam.addColorStop(1, "rgba(201, 167, 109, 0)");
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(W * 0.68, 0);
    ctx.lineTo(W, 0);
    ctx.lineTo(W * 0.44, H * 0.76);
    ctx.lineTo(W * 0.02, H * 0.76);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 3. نجوم خافتة متناثرة في الخلفية (توزيع ثابت وأنيق)
    for (let i = 0; i < 85; i++) {
      const sx = ((i * 197 + 63) % 980) + 50;
      const sy = ((i * 311 + 89) % 1780) + 70;
      const sr = (i % 4 === 0 ? 2.6 : 1.5);
      const alpha = 0.2 + ((i * 37) % 60) / 100;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fillStyle = i % 3 === 0 ? `rgba(244, 219, 164, ${alpha})` : `rgba(255, 253, 248, ${alpha * 0.85})`;
      ctx.fill();
    }

    // 4. إطار ذهبي رفيع للبطاقة
    ctx.save();
    ctx.strokeStyle = "rgba(201, 167, 109, 0.42)";
    ctx.lineWidth = 2.5;
    ctx.strokeRect(56, 56, W - 112, H - 112);
    ctx.strokeStyle = "rgba(232, 210, 164, 0.18)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(72, 72, W - 144, H - 144);
    ctx.restore();

    // 5. عنوان وعلامة «سحابة والسَّدَف» في الأعلى
    ctx.save();
    ctx.direction = "rtl";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#F5DFB0";
    ctx.font = '700 64px "Amiri", "Almarai", serif';
    ctx.fillText(content.meta.emblemTitle, W / 2, 190);

    // خط فاصل ذهبي دقيق
    const lineGrad = ctx.createLinearGradient(290, 0, W - 290, 0);
    lineGrad.addColorStop(0, "rgba(201, 167, 109, 0)");
    lineGrad.addColorStop(0.5, "rgba(232, 210, 164, 0.85)");
    lineGrad.addColorStop(1, "rgba(201, 167, 109, 0)");
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(290, 245);
    ctx.lineTo(W - 290, 245);
    ctx.stroke();
    ctx.restore();

    // 6. كوكبة النجوم الثماني المتصلة بخيوط ذهبية تحيط بالسحابة المضاءة
    const constellationPts = [
      { x: 845, y: 540 },
      { x: 745, y: 415 },
      { x: 565, y: 365 },
      { x: 375, y: 415 },
      { x: 235, y: 550 },
      { x: 265, y: 745 },
      { x: 540, y: 820 },
      { x: 815, y: 740 },
    ];

    // الخيوط الذهبية
    ctx.save();
    ctx.beginPath();
    constellationPts.forEach((p, idx) => {
      if (idx === 0) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
    });
    ctx.closePath();
    ctx.strokeStyle = "rgba(201, 167, 109, 0.62)";
    ctx.lineWidth = 2.4;
    ctx.fillStyle = "rgba(201, 167, 109, 0.045)";
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // السحابة المضيئة في قلب الكوكبة
    drawPearlCloud(ctx, W / 2 - 15, 610, 1.05);

    // رسم النجوم الثماني مع توهّجها
    constellationPts.forEach((p, idx) => {
      const glow = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, 30);
      glow.addColorStop(0, "rgba(255, 248, 224, 0.92)");
      glow.addColorStop(0.5, "rgba(201, 167, 109, 0.35)");
      glow.addColorStop(1, "rgba(201, 167, 109, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 30, 0, Math.PI * 2);
      ctx.fill();

      drawFourPointStar(ctx, p.x, p.y, idx === 2 ? 19 : 15, 4, "#FFF9E8");
    });

    // 7. لوح عاجي/لؤلؤي شفاف يحتضن النص المعتمد
    const cardX = 115;
    const cardY = 935;
    const cardW = W - 230;
    const cardH = 775;

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 38);
    const panelGrad = ctx.createLinearGradient(cardX, cardY, cardX, cardY + cardH);
    panelGrad.addColorStop(0, "rgba(255, 253, 248, 0.97)");
    panelGrad.addColorStop(1, "rgba(247, 242, 234, 0.94)");
    ctx.fillStyle = panelGrad;
    ctx.shadowColor = "rgba(10, 18, 28, 0.42)";
    ctx.shadowBlur = 46;
    ctx.shadowOffsetY = 18;
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(201, 167, 109, 0.72)";
    ctx.stroke();
    ctx.restore();

    // نجمة ذهبية صغيرة أعلى البطاقة الورقية
    drawFourPointStar(ctx, W / 2, cardY + 62, 16, 4, "#C9A76D");

    // 8. النص العربي المعتمد كاملًا مع التشكيل والتوقيع
    ctx.save();
    ctx.direction = "rtl";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    let cursorY = cardY + 158;
    const textMaxWidth = cardW - 76;

    content.scenes.scene8.cardParagraphs.forEach((paragraph, pIdx) => {
      ctx.fillStyle = pIdx === 0 ? "#243342" : "#35414D";
      ctx.font = pIdx === 0 ? '800 40px "Almarai", sans-serif' : '400 35px "Almarai", sans-serif';
      const lines = wrapLines(ctx, paragraph, textMaxWidth);
      lines.forEach((line) => {
        ctx.fillText(line, W / 2, cursorY);
        cursorY += 72;
      });
      cursorY += 44;
    });

    // خط ذهبي رقيق فوق التوقيع
    ctx.strokeStyle = "rgba(201, 167, 109, 0.45)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 190, cardY + cardH - 165);
    ctx.lineTo(W / 2 + 190, cardY + cardH - 165);
    ctx.stroke();

    // التوقيع المعتمد
    ctx.fillStyle = "#9C7A40";
    ctx.font = '800 42px "Almarai", sans-serif';
    ctx.fillText(content.scenes.scene8.cardSignature, W / 2, cardY + cardH - 96);
    ctx.restore();

    // 9. تذييل ناعم أسفل البطاقة
    ctx.save();
    ctx.direction = "rtl";
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(232, 210, 164, 0.72)";
    ctx.font = '400 28px "Almarai", sans-serif';
    ctx.fillText("كوكبة حكايتنا الخاصة ✦", W / 2, H - 122);
    ctx.restore();

    const dataUrl = canvas.toDataURL("image/png", 1.0);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png", 1.0));

    return { dataUrl, blob, fileName: "ila-sahaba-min-alsadaf.png" };
  }

  function triggerDownload(dataUrl, fileName) {
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  return {
    generateCard,
    triggerDownload,
  };
})();
