/**
 * ============================================================================
 * محرك الصوت الهادئ والمؤثرات الدقيقة لتجربة «إلى سحابة… من السَّدَف»
 * ----------------------------------------------------------------------------
 * - يبدأ الصوت فقط بعد أول تفاعل من الزائرة (متوافق مع سفاري على الآيفون).
 * - يدعم إضافة ملف موسيقى خارجي عبر SAHABA_CONTENT.media.backgroundMusicUrl،
 *   وإلا يولّد موسيقى ناعمة ومؤثرات دقيقة (نجمة، قطرة، شموع، ظرف، ضوء، هدية).
 * - يحفظ تفضيل الكتم/التشغيل محليًا، وتبقى التجربة مكتملة تمامًا عند الكتم.
 * ============================================================================
 */

window.SAHABA_AUDIO = (function () {
  "use strict";

  const STORAGE_KEY = "sahaba_alsadaf_sound_enabled";
  let ctx = null;
  let masterGain = null;
  let musicTimer = null;
  let customAudioEl = null;
  let isEnabled = false;
  let hasUserInteracted = false;

  // سلم موسيقي دافئ وحالم (F Major 9 / pentatonic)
  const melodyNotes = [
    349.23, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0,
    349.23, 523.25, 659.25, 783.99, 659.25, 587.33, 523.25, 440.0,
  ];
  let noteStep = 0;

  function loadPreference() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // افتراضيًا يعمل الصوت بعد أول تفاعل ما لم تكن قد اختارت الكتم سابقًا
      if (saved === "false") {
        isEnabled = false;
      } else if (saved === "true") {
        isEnabled = true;
      } else {
        isEnabled = true;
      }
    } catch (_) {
      isEnabled = true;
    }
    return isEnabled;
  }

  function savePreference(val) {
    try {
      localStorage.setItem(STORAGE_KEY, String(Boolean(val)));
    } catch (_) {}
  }

  function ensureContext() {
    if (ctx) {
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return true;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      masterGain.gain.value = isEnabled ? 0.55 : 0;
      masterGain.connect(ctx.destination);
      return true;
    } catch (_) {
      return false;
    }
  }

  function unlockOnGesture() {
    if (hasUserInteracted) return;
    hasUserInteracted = true;
    if (!isEnabled) return;
    startAudio();
  }

  function startAudio() {
    const customUrl = window.SAHABA_CONTENT?.media?.backgroundMusicUrl;
    if (customUrl) {
      if (!customAudioEl) {
        customAudioEl = new Audio(customUrl);
        customAudioEl.loop = true;
        customAudioEl.volume = 0.35;
      }
      customAudioEl.play().catch(() => {});
      ensureContext();
      return;
    }

    if (!ensureContext()) return;
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(0.55, ctx.currentTime, 0.25);
    }
    if (!musicTimer) {
      playAmbientNote();
      musicTimer = setInterval(playAmbientNote, 1550);
    }
  }

  function stopAudio() {
    if (customAudioEl) {
      customAudioEl.pause();
    }
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    if (masterGain && ctx) {
      masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.15);
    }
  }

  function toggle() {
    hasUserInteracted = true;
    isEnabled = !isEnabled;
    savePreference(isEnabled);
    if (isEnabled) {
      startAudio();
      playSfx("chime");
    } else {
      stopAudio();
    }
    return isEnabled;
  }

  function getEnabled() {
    return isEnabled;
  }

  function playAmbientNote() {
    if (!isEnabled || !ctx || ctx.state !== "running" || document.hidden) return;
    const freq = melodyNotes[noteStep % melodyNotes.length];
    noteStep += 1;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const oscSoft = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    oscSoft.type = "triangle";
    oscSoft.frequency.setValueAtTime(freq * 0.5, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.exponentialRampToValueAtTime(0.065, now + 0.12);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    osc.connect(env);
    oscSoft.connect(env);
    env.connect(masterGain);

    osc.start(now);
    oscSoft.start(now);
    osc.stop(now + 2.5);
    oscSoft.stop(now + 2.5);
  }

  /**
   * مؤثرات صوتية دقيقة مخصصة للتفاعلات
   */
  function playSfx(type) {
    if (!isEnabled || !hasUserInteracted) return;
    if (!ensureContext() || !ctx) return;

    const now = ctx.currentTime;

    if (type === "chime" || type === "star") {
      playTone(880, now, 0.45, 0.08, "sine");
      playTone(1318.5, now + 0.07, 0.55, 0.055, "sine");
      return;
    }

    if (type === "drop") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(620, now);
      osc.frequency.exponentialRampToValueAtTime(1180, now + 0.16);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.32);
      return;
    }

    if (type === "blow") {
      // صوت نفخ خفيف لإطفاء الشموع باستخدام ضوضاء مرشّحة ناعمة
      const bufferSize = Math.floor(ctx.sampleRate * 0.38);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(750, now);
      filter.Q.value = 1.4;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.16, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      noise.start(now);
      return;
    }

    if (type === "envelope") {
      // حفيف ورقي ناعم مع نغمة ذهبية
      const bufferSize = Math.floor(ctx.sampleRate * 0.25);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.6;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.setValueAtTime(1600, now);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.07, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      noise.start(now);

      playTone(659.25, now + 0.08, 0.5, 0.06, "sine");
      return;
    }

    if (type === "sunlight") {
      // وتر دافئ متصاعد عند إضاءة المكان بكلماتها
      const chord = [349.23, 440.0, 523.25, 659.25, 783.99];
      chord.forEach((f, idx) => {
        playTone(f, now + idx * 0.09, 1.8, 0.065, "sine");
      });
      return;
    }

    if (type === "gift") {
      playTone(587.33, now, 0.35, 0.075, "sine");
      playTone(783.99, now + 0.08, 0.45, 0.075, "sine");
      playTone(1046.5, now + 0.16, 0.65, 0.07, "sine");
    }
  }

  function playTone(freq, startTime, duration, volume, wave) {
    if (!ctx || !masterGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave || "sine";
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  return {
    loadPreference,
    unlockOnGesture,
    toggle,
    getEnabled,
    playSfx,
  };
})();
