// 多巴胺潮玩风 HiDPI Canvas 动态权重转盘 + Web Audio 合成音效 + 彩纸粒子引擎

import { DOPAMINE_PALETTE } from './data/themes.js';
import { pickWeightedWinnerIndex } from './engine.js';

const TAU = Math.PI * 2;
const POINTER_ANGLE = -Math.PI / 2; // 12 点钟方向指针

export class SoundFX {
  constructor(enabled = true) {
    this.enabled = enabled;
    this.ctx = null;
    this.lastTickTime = 0;
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTick(speedRatio = 0.5) {
    if (!this.enabled) return;
    const nowPerf = performance.now();
    if (nowPerf - this.lastTickTime < 38) return;
    this.lastTickTime = nowPerf;

    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      const baseFreq = 520 + Math.min(1, Math.max(0, speedRatio)) * 340;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.035);

      gain.gain.setValueAtTime(0.11, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.038);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // ignore audio context restrictions
    }
  }

  playWin() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6 多巴胺上扬和弦
      notes.forEach((freq, idx) => {
        const now = ctx.currentTime + idx * 0.075;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.3);
      });
    } catch {
      // ignore
    }
  }
}

export class DopamineWheel {
  constructor({ canvas, pointerEl, soundFX, onSpinStart, onSpinEnd, onSliceClick }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.pointerEl = pointerEl;
    this.soundFX = soundFX;
    this.onSpinStart = onSpinStart;
    this.onSpinEnd = onSpinEnd;
    this.onSliceClick = onSliceClick;

    this.slices = [];
    this.renderedAngles = []; // 用于扇区权重变化时的丝滑弹性过渡
    this.morphAnimId = null;

    this.rotation = 0;
    this.isSpinning = false;
    this.highlightIndex = -1;
    this.lastTickSlice = -1;
    this.ledPhase = 0;

    this.handleResize = this.handleResize.bind(this);
    window.addEventListener('resize', this.handleResize);
    this.bindCanvasTap();
    this.handleResize();
  }

  bindCanvasTap() {
    this.canvas.addEventListener('click', (e) => {
      if (this.isSpinning || this.slices.length === 0) return;
      const rect = this.canvas.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const x = e.clientX - rect.left - cx;
      const y = e.clientY - rect.top - cy;
      const dist = Math.hypot(x, y);
      const outerR = Math.min(cx, cy) - 10;

      // 点击中心按钮区域 -> 直接触发旋转
      if (dist <= outerR * 0.24) {
        this.spin();
        return;
      }

      // 点击某个具体扇区 -> 预览该处方详情
      if (dist <= outerR * 0.92 && this.onSliceClick) {
        let clickAngle = Math.atan2(y, x) - this.rotation;
        clickAngle = ((clickAngle % TAU) + TAU) % TAU;
        const idx = this.slices.findIndex(
          (s) => clickAngle >= s.startAngle && clickAngle < s.endAngle
        );
        if (idx !== -1) {
          this.onSliceClick(this.slices[idx], idx);
        }
      }
    });
  }

  handleResize() {
    // 先释放旧内联尺寸，让父级 Grid 在手机窄屏下自然收缩不撑破视口
    this.canvas.style.width = '100%';
    this.canvas.style.height = 'auto';

    const parent = this.canvas.parentElement;
    const viewportCap = Math.max(240, (window.innerWidth || 360) - 62);
    const parentW = parent ? parent.clientWidth : viewportCap;
    const displaySize = Math.max(240, Math.min(parentW, viewportCap, 390));
    const dpr = Math.min(window.devicePixelRatio || 1, 3);

    this.displaySize = displaySize;
    this.canvas.width = displaySize * dpr;
    this.canvas.height = displaySize * dpr;
    this.canvas.style.width = `${displaySize}px`;
    this.canvas.style.height = `${displaySize}px`;

    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.draw();
  }

  setSlices(newSlices, animate = true) {
    const prevAngles = this.renderedAngles.length === newSlices.length
      ? this.renderedAngles.map((a) => ({ ...a }))
      : null;

    this.slices = newSlices;
    this.highlightIndex = -1;

    const targetAngles = newSlices.map((s) => ({
      startAngle: s.startAngle,
      endAngle: s.endAngle
    }));

    if (this.morphAnimId) {
      cancelAnimationFrame(this.morphAnimId);
      this.morphAnimId = null;
    }

    if (!animate || !prevAngles || this.isSpinning) {
      this.renderedAngles = targetAngles;
      this.draw();
      return;
    }

    // 扇区面积弹性缩放动画
    const startTime = performance.now();
    const duration = 300;
    const step = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      // 轻快过冲缓动
      const ease = 1 - Math.pow(1 - t, 3);
      this.renderedAngles = targetAngles.map((target, i) => ({
        startAngle: prevAngles[i].startAngle + (target.startAngle - prevAngles[i].startAngle) * ease,
        endAngle: prevAngles[i].endAngle + (target.endAngle - prevAngles[i].endAngle) * ease
      }));
      this.draw();
      if (t < 1) {
        this.morphAnimId = requestAnimationFrame(step);
      } else {
        this.morphAnimId = null;
      }
    };
    this.morphAnimId = requestAnimationFrame(step);
  }

  getSliceIndexAtPointer(rot = this.rotation) {
    if (this.slices.length === 0) return -1;
    const rel = (((POINTER_ANGLE - rot) % TAU) + TAU) % TAU;
    for (let i = 0; i < this.slices.length; i++) {
      const s = this.slices[i];
      if (rel >= s.startAngle && rel < s.endAngle) {
        return i;
      }
    }
    return this.slices.length - 1;
  }

  kickPointer() {
    if (!this.pointerEl) return;
    this.pointerEl.classList.remove('is-kicking');
    // 强制重排触发微弹动画
    void this.pointerEl.offsetWidth;
    this.pointerEl.classList.add('is-kicking');
  }

  spin() {
    if (this.isSpinning || this.slices.length === 0) return;

    this.isSpinning = true;
    this.highlightIndex = -1;
    this.renderedAngles = this.slices.map((s) => ({
      startAngle: s.startAngle,
      endAngle: s.endAngle
    }));

    if (this.soundFX) {
      this.soundFX.ensureContext();
    }
    if (this.onSpinStart) {
      this.onSpinStart();
    }

    // 1. 严格按归一化权重抽取赢家
    const winnerIndex = pickWeightedWinnerIndex(this.slices);
    const winner = this.slices[winnerIndex];

    // 2. 在中奖扇区安全内侧 [20%, 80%] 随机取落点角度，彻底杜绝压线争议
    const sweep = winner.endAngle - winner.startAngle;
    const safeMargin = sweep * 0.2;
    const targetRel =
      winner.startAngle + safeMargin + Math.random() * Math.max(0.001, sweep - safeMargin * 2);

    const startRotation = this.rotation;
    const baseTarget = POINTER_ANGLE - targetRel;
    const minDelta = (6.4 + Math.random() * 1.4) * TAU; // 6.4 ~ 7.8 圈畅快旋转
    let finalRotation = baseTarget;
    while (finalRotation < startRotation + minDelta) {
      finalRotation += TAU;
    }

    const totalDelta = finalRotation - startRotation;
    const duration = 4100; // 4.1 秒丝滑减速
    const startTime = performance.now();
    this.lastTickSlice = this.getSliceIndexAtPointer(startRotation);

    const animateSpin = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);

      // 五次方丝滑阻尼减速曲线
      const easeOut = 1 - Math.pow(1 - t, 4.4);
      const currentRot = startRotation + totalDelta * easeOut;
      const speedRatio = Math.pow(1 - t, 3.2);

      this.rotation = currentRot;
      this.ledPhase = Math.floor(elapsed / 140);

      const currentSlice = this.getSliceIndexAtPointer(currentRot);
      if (currentSlice !== this.lastTickSlice) {
        this.lastTickSlice = currentSlice;
        this.kickPointer();
        if (this.soundFX) {
          this.soundFX.playTick(speedRatio);
        }
        if (navigator.vibrate && speedRatio > 0.05) {
          try {
            navigator.vibrate(7);
          } catch {
            // ignore
          }
        }
      }

      this.draw();

      if (t < 1) {
        requestAnimationFrame(animateSpin);
      } else {
        this.rotation = finalRotation % TAU;
        this.isSpinning = false;
        this.highlightIndex = winnerIndex;
        this.draw();

        if (this.soundFX) {
          this.soundFX.playWin();
        }
        if (navigator.vibrate) {
          try {
            navigator.vibrate([18, 40, 28]);
          } catch {
            // ignore
          }
        }
        launchConfetti();

        if (this.onSpinEnd) {
          this.onSpinEnd(winner, winnerIndex);
        }
      }
    };

    requestAnimationFrame(animateSpin);
  }

  draw() {
    const ctx = this.ctx;
    const size = this.displaySize || 320;
    const cx = size / 2;
    const cy = size / 2;
    const outerRadius = size / 2 - 8;
    const bezelRadius = outerRadius - 13;
    const wheelRadius = bezelRadius - 4;

    ctx.clearRect(0, 0, size, size);

    // 1. 底部潮玩立体硬阴影层
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx + 3, cy + 5, outerRadius, 0, TAU);
    ctx.fillStyle = '#1A1A2E';
    ctx.fill();
    ctx.restore();

    // 2. 外圈潮玩黑胶边框
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, outerRadius, 0, TAU);
    ctx.fillStyle = '#1A1A2E';
    ctx.fill();

    // 外圈多巴胺跑马灯铆钉点
    const dotCount = 20;
    for (let i = 0; i < dotCount; i++) {
      const a = (i / dotCount) * TAU;
      const dx = cx + Math.cos(a) * (outerRadius - 6.5);
      const dy = cy + Math.sin(a) * (outerRadius - 6.5);
      ctx.beginPath();
      ctx.arc(dx, dy, 2.7, 0, TAU);
      const isLit = (i + this.ledPhase) % 2 === 0;
      ctx.fillStyle = isLit ? '#FFE66D' : '#FF5E7E';
      ctx.fill();
    }
    ctx.restore();

    // 空状态兜底
    if (!this.slices || this.slices.length === 0) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, wheelRadius, 0, TAU);
      ctx.fillStyle = '#FFF4D9';
      ctx.fill();
      ctx.fillStyle = '#1A1A2E';
      ctx.font = '700 15px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('请添加或重置候选动作', cx, cy);
      ctx.restore();
      return;
    }

    // 3. 绘制动态权重扇区
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.rotation);

    this.slices.forEach((slice, idx) => {
      const angles = this.renderedAngles[idx] || slice;
      const start = angles.startAngle;
      const end = angles.endAngle;
      const sweep = Math.max(0.001, end - start);
      const palette = DOPAMINE_PALETTE[slice.colorIndex % DOPAMINE_PALETTE.length];

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, wheelRadius, start, end);
      ctx.closePath();

      ctx.fillStyle = palette.bg;
      ctx.fill();

      // 中奖高亮内发光边缘
      if (this.highlightIndex === idx) {
        ctx.save();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.restore();
      }

      // 潮玩风墨线分割
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = '#1A1A2E';
      ctx.stroke();

      // 4. 扇区内文字与 Emoji 排版（自适应扇区宽窄）
      if (sweep > 0.14) {
        const mid = start + sweep / 2;
        ctx.save();
        ctx.rotate(mid);

        const textColor = palette.text;
        ctx.fillStyle = textColor;
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';

        const fontSize = sweep < 0.28 ? 11 : size < 340 ? 11.8 : 13.2;
        ctx.font = `800 ${fontSize}px "Plus Jakarta Sans", "PingFang SC", "Microsoft YaHei", sans-serif`;

        const hubR = Math.max(30, wheelRadius * 0.21);
        const textRadius = wheelRadius - 11;
        const maxTextWidth = Math.max(44, textRadius - hubR - 8);

        const emojiPrefix = `${slice.emoji || '✨'} `;
        const rawLabel = slice.shortTitle || slice.title || '';
        let fullLabel = `${emojiPrefix}${rawLabel}`;

        if (ctx.measureText(fullLabel).width > maxTextWidth) {
          let trimmed = rawLabel;
          while (
            trimmed.length > 2 &&
            ctx.measureText(`${emojiPrefix}${trimmed}…`).width > maxTextWidth
          ) {
            trimmed = trimmed.slice(0, -1);
          }
          fullLabel = `${emojiPrefix}${trimmed}…`;
        }

        // 白色文字使用柔和立体投影替代描边，保证彩色 Emoji 鲜亮不发灰
        ctx.save();
        if (textColor === '#FFFFFF') {
          ctx.shadowColor = 'rgba(26, 26, 46, 0.55)';
          ctx.shadowOffsetX = 1;
          ctx.shadowOffsetY = 1.5;
          ctx.shadowBlur = 1;
        }
        ctx.fillText(fullLabel, textRadius, sweep > 0.36 ? -6 : 0);

        // 扇区足够宽时展示实时百分比文字
        if (sweep > 0.36) {
          ctx.font = `800 10.5px system-ui, sans-serif`;
          ctx.globalAlpha = 0.92;
          const pctText = `${slice.percent}%`;
          ctx.fillText(pctText, textRadius - 2, 10);
        }
        ctx.restore();

        ctx.restore();
      }
    });

    ctx.restore();

    // 5. 中心「GO!」潮玩立体按钮轴心
    const hubR = Math.max(30, wheelRadius * 0.21);
    ctx.save();
    // 轴心阴影
    ctx.beginPath();
    ctx.arc(cx + 2, cy + 3, hubR, 0, TAU);
    ctx.fillStyle = '#1A1A2E';
    ctx.fill();

    // 轴心主体
    ctx.beginPath();
    ctx.arc(cx, cy, hubR, 0, TAU);
    ctx.fillStyle = this.isSpinning ? '#FFE66D' : '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#1A1A2E';
    ctx.stroke();

    // 内圈点缀
    ctx.beginPath();
    ctx.arc(cx, cy, hubR - 5, 0, TAU);
    ctx.fillStyle = this.isSpinning ? '#FFB800' : '#FF5E7E';
    ctx.fill();

    ctx.fillStyle = this.isSpinning ? '#1A1A2E' : '#FFFFFF';
    ctx.font = `900 ${Math.round(hubR * 0.42)}px "Plus Jakarta Sans", "PingFang SC", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(this.isSpinning ? '转!' : 'GO!', cx, cy + 1);
    ctx.restore();
  }
}

/**
 * 零依赖轻量多巴胺彩纸爆炸动效
 */
export function launchConfetti() {
  const colors = ['#FF5E7E', '#FFB800', '#00D2A0', '#4D8BFF', '#A66CFF', '#9BE500'];
  const container = document.createElement('div');
  container.className = 'confetti-layer';
  document.body.appendChild(container);

  const count = 42;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    const color = colors[i % colors.length];
    const angle = (Math.random() * 120 - 60) * (Math.PI / 180);
    const velocity = 120 + Math.random() * 220;
    const tx = Math.sin(angle) * velocity * (Math.random() > 0.5 ? 1.2 : 0.8);
    const ty = -Math.cos(angle) * velocity * 0.85 + 60;
    const rot = (Math.random() - 0.5) * 720;

    piece.style.backgroundColor = color;
    piece.style.left = `${45 + (Math.random() - 0.5) * 24}%`;
    piece.style.top = '42%';
    piece.style.setProperty('--tx', `${tx}px`);
    piece.style.setProperty('--ty', `${ty}px`);
    piece.style.setProperty('--rot', `${rot}deg`);
    piece.style.animationDelay = `${Math.random() * 0.08}s`;
    container.appendChild(piece);
  }

  setTimeout(() => {
    container.remove();
  }, 1350);
}
