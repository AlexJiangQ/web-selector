// 脑洞处方转盘 LabSpin — 主交互控制器

import {
  THEMES,
  DOPAMINE_PALETTE,
  SURVEY_DIMENSIONS,
  DEFAULT_SURVEY_STATE
} from './data/themes.js';
import { IDLE_ACTIONS } from './data/idle-actions.js';
import { MEANING_ACTIONS } from './data/meaning-actions.js';
import { MUSIC_ACTIONS } from './data/music-actions.js';
import {
  buildWheelCandidates,
  normalizeSlices,
  buildContextualPrompt,
  loadCustomActions,
  saveCustomActions,
  loadSpinHistory,
  addSpinHistoryEntry,
  clearSpinHistory,
  loadSoundPref,
  saveSoundPref
} from './engine.js';
import { DopamineWheel, SoundFX } from './wheel.js';

const POOLS = {
  idle: IDLE_ACTIONS,
  meaning: MEANING_ACTIONS,
  music: MUSIC_ACTIONS
};

const ALL_ACTIONS_BY_ID = new Map(
  [...IDLE_ACTIONS, ...MEANING_ACTIONS, ...MUSIC_ACTIONS].map((item) => [item.id, item])
);

const state = {
  currentTheme: 'idle',
  survey: { ...DEFAULT_SURVEY_STATE },
  batchIndex: 0,
  slices: [],
  customActions: loadCustomActions(),
  history: loadSpinHistory(),
  soundEnabled: loadSoundPref(),
  surveyCollapsed: false,
  activeModalAction: null,
  activeModalSliceIndex: -1
};

// DOM 引用
const els = {
  toastPill: document.getElementById('toastPill'),
  soundToggleBtn: document.getElementById('soundToggleBtn'),
  soundIcon: document.getElementById('soundIcon'),
  soundLabel: document.getElementById('soundLabel'),
  historyOpenBtn: document.getElementById('historyOpenBtn'),
  historyCountBadge: document.getElementById('historyCountBadge'),
  themeSwitcher: document.getElementById('themeSwitcher'),
  themeTaglineText: document.getElementById('themeTaglineText'),
  surveyCollapseBtn: document.getElementById('surveyCollapseBtn'),
  surveyContainer: document.getElementById('surveyContainer'),
  desktopWeightsMount: document.getElementById('desktopWeightsMount'),
  mobileWeightsMount: document.getElementById('mobileWeightsMount'),
  weightsCardEntity: document.getElementById('weightsCardEntity'),
  poolTotalHint: document.getElementById('poolTotalHint'),
  weightListContainer: document.getElementById('weightListContainer'),
  wheelStageTitle: document.getElementById('wheelStageTitle'),
  sliceCountTag: document.getElementById('sliceCountTag'),
  wheelPointer: document.getElementById('wheelPointer'),
  wheelCanvas: document.getElementById('wheelCanvas'),
  spinMainBtn: document.getElementById('spinMainBtn'),
  shuffleBatchBtn: document.getElementById('shuffleBatchBtn'),
  openCustomModalBtn: document.getElementById('openCustomModalBtn'),
  resetWeightsBtn: document.getElementById('resetWeightsBtn'),

  // 处方弹窗
  rxModal: document.getElementById('rxModal'),
  rxModeBadge: document.getElementById('rxModeBadge'),
  closeRxModalBtn: document.getElementById('closeRxModalBtn'),
  rxCircuitChip: document.getElementById('rxCircuitChip'),
  rxTitle: document.getElementById('rxTitle'),
  rxDetail: document.getElementById('rxDetail'),
  rxMicroBox: document.getElementById('rxMicroBox'),
  rxMicroText: document.getElementById('rxMicroText'),
  rxPaperCard: document.getElementById('rxPaperCard'),
  rxPaperHeaderLabel: document.getElementById('rxPaperHeaderLabel'),
  rxPaperLink: document.getElementById('rxPaperLink'),
  rxPaperSummary: document.getElementById('rxPaperSummary'),
  rxPaperCitationRow: document.getElementById('rxPaperCitationRow'),
  rxPaperCitation: document.getElementById('rxPaperCitation'),
  rxSearchBar: document.getElementById('rxSearchBar'),
  rxSearchToolLabel: document.getElementById('rxSearchToolLabel'),
  rxSearchKeywordsText: document.getElementById('rxSearchKeywordsText'),
  copySearchBtn: document.getElementById('copySearchBtn'),
  copyPromptBtn: document.getElementById('copyPromptBtn'),
  togglePromptPreviewBtn: document.getElementById('togglePromptPreviewBtn'),
  promptPreviewArea: document.getElementById('promptPreviewArea'),
  jumpMusicWheelBtn: document.getElementById('jumpMusicWheelBtn'),
  downweightRespinBtn: document.getElementById('downweightRespinBtn'),
  acceptRxBtn: document.getElementById('acceptRxBtn'),

  // 私人脑洞弹窗
  customModal: document.getElementById('customModal'),
  closeCustomModalBtn: document.getElementById('closeCustomModalBtn'),
  customActionForm: document.getElementById('customActionForm'),
  customThemeSelect: document.getElementById('customThemeSelect'),
  customEmojiInput: document.getElementById('customEmojiInput'),
  emojiQuickPicks: document.getElementById('emojiQuickPicks'),
  customShortTitleInput: document.getElementById('customShortTitleInput'),
  customDetailInput: document.getElementById('customDetailInput'),
  customSearchInput: document.getElementById('customSearchInput'),
  customWeightValText: document.getElementById('customWeightValText'),
  customWeightInput: document.getElementById('customWeightInput'),

  // 历史记录与管理弹窗
  historyModal: document.getElementById('historyModal'),
  closeHistoryModalBtn: document.getElementById('closeHistoryModalBtn'),
  savedCustomList: document.getElementById('savedCustomList'),
  clearHistoryBtn: document.getElementById('clearHistoryBtn'),
  spinHistoryList: document.getElementById('spinHistoryList')
};

let toastTimer = null;
function showToast(msg) {
  if (!els.toastPill) return;
  els.toastPill.textContent = msg;
  els.toastPill.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toastPill.classList.remove('is-visible');
  }, 2400);
}

async function copyText(text) {
  if (!text) return false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // fallback below
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.left = '-9999px';
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

// 响应式移动权重卡片位置
function mountWeightsCardByViewport() {
  const targetMount = window.innerWidth >= 920
    ? els.desktopWeightsMount
    : els.mobileWeightsMount;
  if (targetMount && els.weightsCardEntity.parentElement !== targetMount) {
    targetMount.appendChild(els.weightsCardEntity);
  }
}

// 初始化音效与转盘实例
const soundFX = new SoundFX(state.soundEnabled);
const wheel = new DopamineWheel({
  canvas: els.wheelCanvas,
  pointerEl: els.wheelPointer,
  soundFX,
  onSpinStart: () => {
    els.spinMainBtn.disabled = true;
    els.spinMainBtn.querySelector('span').textContent = '🌀 命运齿轮高速旋转中...';
  },
  onSpinEnd: (winner, winnerIndex) => {
    els.spinMainBtn.disabled = false;
    els.spinMainBtn.querySelector('span').textContent = '🎯 再转一次 · 抽新处方';
    state.history = addSpinHistoryEntry(winner, state.currentTheme);
    updateHistoryBadge();
    setTimeout(() => {
      openPrescriptionModal(winner, { isPreview: false, sliceIndex: winnerIndex });
    }, 260);
  },
  onSliceClick: (slice, sliceIndex) => {
    openPrescriptionModal(slice, { isPreview: true, sliceIndex });
  }
});

function updateSoundButtonUI() {
  soundFX.enabled = state.soundEnabled;
  els.soundIcon.textContent = state.soundEnabled ? '🔊' : '🔇';
  els.soundLabel.textContent = state.soundEnabled ? '音效' : '静音';
  els.soundToggleBtn.classList.toggle('is-muted', !state.soundEnabled);
}

function updateHistoryBadge() {
  const totalCount = state.history.length;
  els.historyCountBadge.textContent = String(totalCount);
}

// 渲染三大主题头部状态
function renderThemeHeader() {
  const theme = THEMES[state.currentTheme];
  document.body.setAttribute('data-theme', state.currentTheme);

  els.themeSwitcher.querySelectorAll('[data-theme-btn]').forEach((btn) => {
    const isMatch = btn.getAttribute('data-theme-btn') === state.currentTheme;
    btn.classList.toggle('is-active', isMatch);
  });

  els.themeTaglineText.textContent = `${theme.icon} ${theme.tagline}`;
  els.wheelStageTitle.textContent = `${theme.shortName} · 权重转盘`;

  const poolLen = POOLS[state.currentTheme]?.length || 0;
  const customLen = state.customActions.filter(
    (c) => c.theme === state.currentTheme || c.theme === 'all'
  ).length;
  els.poolTotalHint.textContent = customLen > 0
    ? `本池 ${poolLen} 条真文献 + ${customLen} 条私人脑洞`
    : `本池 ${poolLen} 条真文献处方`;
}

// 渲染 5 维直觉快选小调查
function renderSurvey() {
  const isMusic = state.currentTheme === 'music';
  els.surveyContainer.innerHTML = '';

  SURVEY_DIMENSIONS.forEach((dim) => {
    const row = document.createElement('div');
    row.className = 'survey-row';

    const labelEl = document.createElement('div');
    labelEl.className = 'survey-dim-label';
    labelEl.textContent = `${dim.icon} ${isMusic && dim.musicLabel ? dim.musicLabel : dim.label}`;

    const pillsWrap = document.createElement('div');
    pillsWrap.className = 'survey-pills';

    dim.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'survey-pill';
      if (state.survey[dim.key] === opt.value) {
        btn.classList.add('is-selected');
      }
      btn.textContent = isMusic && opt.musicText ? opt.musicText : opt.label;
      btn.addEventListener('click', () => {
        if (wheel.isSpinning) return;
        state.survey[dim.key] = opt.value;
        state.batchIndex = 0;
        renderSurvey();
        recomputeCandidates(true);
      });
      pillsWrap.appendChild(btn);
    });

    row.appendChild(labelEl);
    row.appendChild(pillsWrap);
    els.surveyContainer.appendChild(row);
  });
}

// 根据当前主题 + 5维调查重新筛选并赋权
function recomputeCandidates(animateWheel = true) {
  const pool = POOLS[state.currentTheme] || IDLE_ACTIONS;
  state.slices = buildWheelCandidates({
    themeId: state.currentTheme,
    pool,
    customActions: state.customActions,
    survey: state.survey,
    batchIndex: state.batchIndex,
    targetCount: 7
  });

  els.sliceCountTag.textContent = `${state.slices.length} 项在盘 · 点扇区可偷看`;
  wheel.setSlices(state.slices, animateWheel);
  renderWeightSliders();
}

// 渲染扇区权重微调滑块列表
function renderWeightSliders() {
  els.weightListContainer.innerHTML = '';

  state.slices.forEach((slice, index) => {
    const palette = DOPAMINE_PALETTE[slice.colorIndex % DOPAMINE_PALETTE.length];
    const row = document.createElement('div');
    row.className = 'weight-item';

    const dot = document.createElement('span');
    dot.className = 'weight-color-dot';
    dot.style.backgroundColor = palette.bg;

    const info = document.createElement('div');
    info.className = 'weight-info';
    const nameRow = document.createElement('div');
    nameRow.className = 'weight-name-row';

    const nameEl = document.createElement('span');
    nameEl.className = 'weight-name';
    nameEl.title = '点击预览该处方详情';
    nameEl.textContent = `${slice.emoji || '✨'} ${slice.shortTitle || slice.title}`;
    nameEl.addEventListener('click', () => {
      openPrescriptionModal(slice, { isPreview: true, sliceIndex: index });
    });
    nameRow.appendChild(nameEl);

    if (slice.isCustom) {
      const tag = document.createElement('span');
      tag.className = 'custom-tag';
      tag.textContent = '私人脑洞';
      nameRow.appendChild(tag);
    }
    info.appendChild(nameRow);

    const actionsWrap = document.createElement('div');
    actionsWrap.className = 'weight-item-actions';

    const previewBtn = document.createElement('button');
    previewBtn.type = 'button';
    previewBtn.className = 'mini-icon-btn';
    previewBtn.title = '查看处方与Paper';
    previewBtn.textContent = '👁️';
    previewBtn.addEventListener('click', () => {
      openPrescriptionModal(slice, { isPreview: true, sliceIndex: index });
    });

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'mini-icon-btn';
    removeBtn.title = '从当前转盘移出';
    removeBtn.textContent = '✕';
    removeBtn.addEventListener('click', () => {
      if (wheel.isSpinning) return;
      if (state.slices.length <= 2) {
        showToast('⚠️ 转盘至少保留 2 个选项才好玩哦！');
        return;
      }
      const remaining = state.slices.filter((_, idx) => idx !== index);
      state.slices = normalizeSlices(remaining);
      els.sliceCountTag.textContent = `${state.slices.length} 项在盘 · 点扇区可偷看`;
      wheel.setSlices(state.slices, true);
      renderWeightSliders();
    });

    actionsWrap.appendChild(previewBtn);
    actionsWrap.appendChild(removeBtn);

    const controlsRow = document.createElement('div');
    controlsRow.className = 'weight-controls-row';

    const pctBadge = document.createElement('span');
    pctBadge.className = 'weight-pct-badge';
    pctBadge.textContent = `${slice.percent}%`;

    const slider = document.createElement('input');
    slider.type = 'range';
    slider.className = 'weight-slider';
    slider.min = '3';
    slider.max = '100';
    slider.value = String(Math.round(slice.weight));
    slider.setAttribute('aria-label', `${slice.shortTitle} 权重调整`);

    // 拖动时原地更新百分比与转盘扇区，不销毁 DOM 以保持移动端手指拖拽丝滑度
    slider.addEventListener('input', (e) => {
      if (wheel.isSpinning) return;
      const newW = Number(e.target.value) || 5;
      state.slices[index].weight = newW;
      state.slices = normalizeSlices(state.slices);

      const allBadges = els.weightListContainer.querySelectorAll('.weight-pct-badge');
      state.slices.forEach((s, idx) => {
        if (allBadges[idx]) {
          allBadges[idx].textContent = `${s.percent}%`;
        }
      });
      wheel.setSlices(state.slices, false);
    });

    controlsRow.appendChild(pctBadge);
    controlsRow.appendChild(slider);

    row.appendChild(dot);
    row.appendChild(info);
    row.appendChild(actionsWrap);
    row.appendChild(controlsRow);

    els.weightListContainer.appendChild(row);
  });
}

// 打开结果处方卡弹窗（支持抽中弹出 & 偷看预览模式）
function openPrescriptionModal(action, { isPreview = false, sliceIndex = -1 } = {}) {
  state.activeModalAction = action;
  state.activeModalSliceIndex = sliceIndex;

  els.rxModeBadge.textContent = isPreview
    ? '👀 处方卡偷看预览'
    : '🎉 命运命中 · 循证行动处方！';

  els.rxCircuitChip.textContent = `🧠 ${action.circuit || '自主直觉 · 私人脑洞激活回路'}`;
  els.rxTitle.textContent = `${action.emoji || '✨'} ${action.title}`;
  els.rxDetail.textContent = action.actionDetail || action.title;

  if (action.microStep) {
    els.rxMicroBox.hidden = false;
    els.rxMicroText.textContent = action.microStep;
  } else {
    els.rxMicroBox.hidden = false;
    els.rxMicroText.textContent = '不用追求一步到位，现在先花 2 分钟做最简单的第一步准备动作即可！';
  }

  // 科研 Paper 卡片展示
  if (action.paper && !action.isCustom) {
    els.rxPaperHeaderLabel.textContent = '🔬 科研 / Paper 硬核背书';
    els.rxPaperSummary.textContent = action.paper.summary;
    els.rxPaperCitation.textContent = `📄 ${action.paper.authors} (${action.paper.year}) · ${action.paper.journal}`;
    els.rxPaperLink.href = action.paper.url;
    els.rxPaperLink.hidden = false;
    els.rxPaperCitationRow.hidden = false;
  } else {
    els.rxPaperHeaderLabel.textContent = '🧪 你的私人脑洞专属处方';
    els.rxPaperSummary.textContent =
      '这是你亲自写进本地脑洞匣的行动点子！心理学自我决定论（SDT）表明：自己主动定义的愿望具有最高的内在自主契合度。';
    els.rxPaperLink.hidden = true;
    els.rxPaperCitationRow.hidden = true;
  }

  // 场景搜索词
  const searchKw = action.searchKeywords || action.shortTitle || action.title;
  const searchTool = action.searchTool || '地图 / 小红书 / 搜索引擎';
  els.rxSearchToolLabel.textContent = `📍 ${searchTool} 搜：`;
  els.rxSearchKeywordsText.textContent = searchKw;

  // 动态上下文 AI Prompt
  const promptStr = buildContextualPrompt(action, state.survey, state.currentTheme);
  els.promptPreviewArea.value = promptStr;
  els.promptPreviewArea.hidden = true;
  els.togglePromptPreviewBtn.textContent = '▾ 展开预览 / 自由修改定制 AI Prompt';

  // 是否展示跳往「循证听歌处方」子转盘按钮
  els.jumpMusicWheelBtn.hidden = !(action.musicLinkable && state.currentTheme !== 'music');
  els.downweightRespinBtn.hidden = sliceIndex < 0 || state.slices.length <= 1;

  openModal(els.rxModal);
}

// 渲染历史记录 & 已保存的私人脑洞管理弹窗
function renderHistoryAndCustomModal() {
  // 1. 私人脑洞管理
  els.savedCustomList.innerHTML = '';
  if (state.customActions.length === 0) {
    els.savedCustomList.innerHTML =
      '<div class="history-meta" style="padding: 8px 2px;">还没有添加过私人脑洞哦，点转盘下方的「➕ 加私人脑洞」试试吧！</div>';
  } else {
    state.customActions.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'history-item';

      const left = document.createElement('div');
      const scopeName = item.theme === 'all'
        ? '三盘通用'
        : (THEMES[item.theme]?.shortName || '无所事事');
      left.innerHTML = `
        <div style="font-weight: 900; font-size: 0.86rem;">${escapeHTML(item.emoji)} ${escapeHTML(item.shortTitle)}</div>
        <div class="history-meta">归属：${escapeHTML(scopeName)} · 初始权重 ${Number(item.baseWeight) || 45}</div>
      `;
      left.addEventListener('click', () => {
        closeModal(els.historyModal);
        openPrescriptionModal(item, { isPreview: true, sliceIndex: -1 });
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'mini-icon-btn';
      delBtn.title = '永久删除此条私人脑洞';
      delBtn.textContent = '🗑️';
      delBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        state.customActions = state.customActions.filter((c) => c.id !== item.id);
        saveCustomActions(state.customActions);
        renderThemeHeader();
        recomputeCandidates(true);
        renderHistoryAndCustomModal();
        showToast('🗑️ 已删除该条私人脑洞');
      });

      row.appendChild(left);
      row.appendChild(delBtn);
      els.savedCustomList.appendChild(row);
    });
  }

  // 2. 抽中历史记录
  els.spinHistoryList.innerHTML = '';
  if (state.history.length === 0) {
    els.spinHistoryList.innerHTML =
      '<div class="history-meta" style="padding: 8px 2px;">还没有抽中记录，快去转动命运齿轮抽第一张处方吧！</div>';
  } else {
    state.history.forEach((h) => {
      const row = document.createElement('div');
      row.className = 'history-item';
      const timeLabel = formatShortTime(h.timestamp);
      const themeShort = THEMES[h.themeId]?.shortName || '处方';

      row.innerHTML = `
        <div>
          <div style="font-weight: 900; font-size: 0.85rem;">${escapeHTML(h.emoji)} ${escapeHTML(h.shortTitle)}</div>
          <div class="history-meta">${escapeHTML(themeShort)} · ${escapeHTML(timeLabel)}</div>
        </div>
        <span style="font-size: 0.76rem; font-weight: 900;">查看 ↗</span>
      `;
      row.addEventListener('click', () => {
        const fullItem =
          ALL_ACTIONS_BY_ID.get(h.id) ||
          state.customActions.find((c) => c.id === h.id) || {
            id: h.id,
            isCustom: true,
            emoji: h.emoji,
            shortTitle: h.shortTitle,
            title: h.title,
            actionDetail: h.title,
            circuit: h.circuit,
            searchKeywords: h.searchKeywords
          };
        closeModal(els.historyModal);
        openPrescriptionModal(fullItem, { isPreview: true, sliceIndex: -1 });
      });

      els.spinHistoryList.appendChild(row);
    });
  }
}

function formatShortTime(iso) {
  try {
    const d = new Date(iso);
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    const hh = String(d.getHours()).padStart(2, '0');
    const mi = String(d.getMinutes()).padStart(2, '0');
    return `${mm}-${dd} ${hh}:${mi}`;
  } catch {
    return '';
  }
}

function escapeHTML(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function openModal(modalEl) {
  modalEl.classList.add('is-open');
}

function closeModal(modalEl) {
  modalEl.classList.remove('is-open');
}

// 绑定全局事件监听
function bindEvents() {
  window.addEventListener('resize', mountWeightsCardByViewport);

  // 音效开关
  els.soundToggleBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    saveSoundPref(state.soundEnabled);
    updateSoundButtonUI();
    showToast(state.soundEnabled ? '🔊 多巴胺音效已开启' : '🔇 已切换为静音模式');
  });

  // 三大主题切换
  els.themeSwitcher.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-theme-btn]');
    if (!btn || wheel.isSpinning) return;
    const nextTheme = btn.getAttribute('data-theme-btn');
    if (nextTheme === state.currentTheme) return;

    state.currentTheme = nextTheme;
    state.batchIndex = 0;
    renderThemeHeader();
    renderSurvey();
    recomputeCandidates(true);
    showToast(`${THEMES[nextTheme].icon} 已切入「${THEMES[nextTheme].shortName}」主题池`);
  });

  // 折叠/展开 5 维小调查
  els.surveyCollapseBtn.addEventListener('click', () => {
    state.surveyCollapsed = !state.surveyCollapsed;
    els.surveyContainer.classList.toggle('is-collapsed', state.surveyCollapsed);
    els.surveyCollapseBtn.textContent = state.surveyCollapsed ? '展开调参' : '收起面板';
  });

  // 主旋转按钮
  els.spinMainBtn.addEventListener('click', () => {
    wheel.spin();
  });

  // 换一批候选上盘
  els.shuffleBatchBtn.addEventListener('click', () => {
    if (wheel.isSpinning) return;
    state.batchIndex += 1;
    recomputeCandidates(true);
    showToast('🔄 已按当前状态换上一批新处方！');
  });

  // 智能重算权重
  els.resetWeightsBtn.addEventListener('click', () => {
    if (wheel.isSpinning) return;
    recomputeCandidates(true);
    showToast('⚡ 已按 5 维状态重新智能分配权重');
  });

  // 复制场景搜索词
  els.copySearchBtn.addEventListener('click', async () => {
    const kw = els.rxSearchKeywordsText.textContent;
    const ok = await copyText(kw);
    showToast(ok ? `✅ 已复制搜索词：「${kw}」` : '⚠️ 复制失败，请长按文字手动复制');
  });

  // 复制专属 AI Prompt（优先读取用户可能微调过的文本框内容）
  els.copyPromptBtn.addEventListener('click', async () => {
    const txt = els.promptPreviewArea.value;
    const ok = await copyText(txt);
    showToast(ok ? '🤖 专属 AI Prompt 已复制！快去粘贴深挖吧' : '⚠️ 复制失败，请展开文本框手动复制');
  });

  // 展开/收起 Prompt 预览框
  els.togglePromptPreviewBtn.addEventListener('click', () => {
    const willShow = els.promptPreviewArea.hidden;
    els.promptPreviewArea.hidden = !willShow;
    els.togglePromptPreviewBtn.textContent = willShow
      ? '▴ 收起 AI Prompt 预览框'
      : '▾ 展开预览 / 自由修改定制 AI Prompt';
  });

  // 从主转盘结果一键跳入「循证听歌处方」子转盘
  els.jumpMusicWheelBtn.addEventListener('click', () => {
    closeModal(els.rxModal);
    state.currentTheme = 'music';
    state.batchIndex = 0;
    renderThemeHeader();
    renderSurvey();
    recomputeCandidates(true);
    showToast('🎧 已切入「循证听歌处方」子转盘，点 GO 细抽曲目！');
  });

  // 不太想做 · 降权再转一次
  els.downweightRespinBtn.addEventListener('click', () => {
    const idx = state.activeModalSliceIndex;
    closeModal(els.rxModal);
    if (idx >= 0 && state.slices[idx]) {
      state.slices[idx].weight = Math.max(3, Math.round(state.slices[idx].weight * 0.25));
      state.slices = normalizeSlices(state.slices);
      wheel.setSlices(state.slices, false);
      renderWeightSliders();
    }
    setTimeout(() => {
      wheel.spin();
    }, 220);
  });

  // 收下处方
  els.acceptRxBtn.addEventListener('click', () => {
    closeModal(els.rxModal);
    showToast('🚀 处方已收入右上角「处方匣」，现在就去行动吧！');
  });

  // 添加私人脑洞弹窗交互
  els.openCustomModalBtn.addEventListener('click', () => {
    if (wheel.isSpinning) return;
    openModal(els.customModal);
    setTimeout(() => els.customShortTitleInput.focus(), 120);
  });

  els.emojiQuickPicks.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-emoji]');
    if (!btn) return;
    els.customEmojiInput.value = btn.getAttribute('data-emoji');
  });

  els.customWeightInput.addEventListener('input', (e) => {
    els.customWeightValText.textContent = e.target.value;
  });

  els.customActionForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const shortTitle = els.customShortTitleInput.value.trim();
    if (!shortTitle) return;

    const emoji = els.customEmojiInput.value.trim() || '🚀';
    const detail = els.customDetailInput.value.trim();
    const searchKw = els.customSearchInput.value.trim();
    const weightVal = Number(els.customWeightInput.value) || 45;
    const scope = els.customThemeSelect.value === 'all' ? 'all' : state.currentTheme;

    const newItem = {
      id: `custom-${Date.now()}`,
      isCustom: true,
      theme: scope,
      emoji,
      shortTitle,
      title: shortTitle,
      circuit: '私人脑洞直觉 · 自主偏好优先回路',
      actionDetail: detail || `立即行动：${shortTitle}`,
      microStep: detail
        ? `先挑其中最容易的头 2 分钟动作上手：${shortTitle}`
        : `不纠结完美准备，现在立刻花 2 分钟迈出「${shortTitle}」的第一小步！`,
      searchTool: '推荐检索词',
      searchKeywords: searchKw || shortTitle,
      baseWeight: weightVal
    };

    state.customActions = [newItem, ...state.customActions];
    saveCustomActions(state.customActions);

    els.customShortTitleInput.value = '';
    els.customDetailInput.value = '';
    els.customSearchInput.value = '';
    closeModal(els.customModal);

    renderThemeHeader();
    recomputeCandidates(true);
    showToast(`✨ 已将「${emoji} ${shortTitle}」加入转盘！`);
  });

  // 处方记录与脑洞匣弹窗
  els.historyOpenBtn.addEventListener('click', () => {
    renderHistoryAndCustomModal();
    openModal(els.historyModal);
  });

  els.clearHistoryBtn.addEventListener('click', () => {
    state.history = clearSpinHistory();
    updateHistoryBadge();
    renderHistoryAndCustomModal();
    showToast('🧹 已清空历史抽中记录');
  });

  // 关闭弹窗通用逻辑（关闭按钮 / 点击遮罩 / ESC 键）
  [
    [els.closeRxModalBtn, els.rxModal],
    [els.closeCustomModalBtn, els.customModal],
    [els.closeHistoryModalBtn, els.historyModal]
  ].forEach(([btn, modal]) => {
    btn.addEventListener('click', () => closeModal(modal));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      [els.rxModal, els.customModal, els.historyModal].forEach(closeModal);
    }
  });
}

// 启动初始化
function init() {
  mountWeightsCardByViewport();
  updateSoundButtonUI();
  updateHistoryBadge();
  renderThemeHeader();
  renderSurvey();
  recomputeCandidates(false);
  bindEvents();
}

init();
