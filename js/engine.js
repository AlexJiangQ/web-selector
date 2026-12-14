// 5维状态智能配重引擎、候选批次轮换、动态 Prompt 组装与本地存储管理

import { THEMES, SURVEY_DIMENSIONS } from './data/themes.js';

const STORAGE_KEYS = {
  CUSTOM_ACTIONS: 'labspin_custom_actions_v1',
  HISTORY: 'labspin_spin_history_v1',
  SOUND: 'labspin_sound_enabled_v1'
};

/**
 * 计算单个动作在当前 5 维问卷状态下的科学匹配权重 (0 表示硬性条件冲突不推荐上盘)
 */
export function scoreActionForSurvey(action, survey) {
  if (!action || !action.tags) {
    return action?.baseWeight || 25;
  }

  // 用户自定义的私人脑洞动作默认优先保留在盘上
  if (action.isCustom) {
    return Math.max(12, Math.min(100, Number(action.baseWeight) || 35));
  }

  const t = action.tags;

  // 1. 空间硬约束：如果用户明确选了「只想宅着」，纯户外动作直接过滤
  if (survey.space === 'indoor' && t.space === 'outdoor') {
    return 0;
  }
  // 如果用户明确选了「想出门透气」，纯室内动作大幅降权但留极低兜底，户外动作强加权
  let spaceScore = 0;
  if (survey.space === 'outdoor') {
    if (t.space === 'outdoor') spaceScore = 34;
    else if (t.space === 'any') spaceScore = 10;
    else spaceScore = 2;
  } else if (survey.space === 'indoor') {
    spaceScore = t.space === 'indoor' ? 26 : 18;
  } else {
    spaceScore = 18;
  }

  // 2. 预算硬约束：如果用户选了「0元白嫖」，必须花钱的纯消费项过滤
  if (survey.budget === 'free' && t.budget === 'coffee' && !t.freeFallback) {
    return 0;
  }
  let budgetScore = 15;
  if (survey.budget === 'coffee' && t.budget === 'coffee') {
    budgetScore = 24;
  } else if (survey.budget === 'free' && t.budget === 'free') {
    budgetScore = 24;
  }

  // 3. 时间约束：用户只有 <=15分钟时，必须耗时很长(仅 'long')的动作过滤
  const supportedTimes = Array.isArray(t.time) ? t.time : [t.time];
  if (survey.time === 'short' && !supportedTimes.includes('short')) {
    return 0;
  }
  let timeScore = 10;
  if (supportedTimes.includes(survey.time)) {
    timeScore = 26;
  } else if (survey.time === 'long' && supportedTimes.includes('medium')) {
    timeScore = 18;
  } else if (survey.time === 'medium' && supportedTimes.includes('short')) {
    timeScore = 15;
  }

  // 4. 行动力电量匹配（重点照顾“有意愿但行动力差”）
  const supportedEnergy = Array.isArray(t.energy) ? t.energy : [t.energy || 'mid'];
  let energyScore = 12;
  if (survey.energy === 'low') {
    if (t.lowEnergyFriendly) {
      energyScore = 36; // 低门槛微启动动作大幅放大转盘面积
    } else if (supportedEnergy.includes('low')) {
      energyScore = 22;
    } else {
      energyScore = 5;
    }
  } else if (survey.energy === 'high') {
    if (supportedEnergy.includes('high') && !t.lowEnergyFriendly) {
      energyScore = 30;
    } else if (supportedEnergy.includes('high')) {
      energyScore = 22;
    } else {
      energyScore = 12;
    }
  } else {
    energyScore = supportedEnergy.includes('mid') ? 24 : 14;
  }

  // 5. 脑洞程度匹配 (wildness: 1 稳妥日常 | 2 新鲜感 | 3 打破常规脑洞)
  const targetWild = survey.vibe === 'chill' ? 1 : survey.vibe === 'wild' ? 3 : 2;
  const diff = Math.abs((t.wildness || 2) - targetWild);
  const vibeScore = diff === 0 ? 30 : diff === 1 ? 15 : 4;

  const base = Number(action.baseWeight) || 20;
  const raw = (base * 0.65) + spaceScore + budgetScore + timeScore + energyScore + vibeScore;

  // 拉开高匹配项与次匹配项之间的扇区面积梯度（使转盘呈现显著且自然的权重层次，如 24% vs 15% vs 8%）
  const delta = Math.max(4, raw - 64);
  const amplified = Math.round(Math.pow(delta / 10, 1.55) * 4.2 + (base - 18) * 1.3);
  return Math.max(7, Math.min(96, amplified));
}

/**
 * 从当前主题动作库 + 用户自定义动作中选出最契合的 targetCount (默认 7) 项上转盘
 * batchIndex 支持“换一批上盘”在合格池中轮换
 */
export function buildWheelCandidates({
  themeId,
  pool,
  customActions = [],
  survey,
  batchIndex = 0,
  targetCount = 7
}) {
  const themeCustoms = customActions.filter(
    (item) => item.theme === themeId || item.theme === 'all'
  );

  // 对官方循证库计算得分
  let scoredOfficial = pool
    .map((action, idx) => ({
      action,
      score: scoreActionForSurvey(action, survey),
      idx
    }))
    .filter((entry) => entry.score > 0);

  // 极端严格筛选导致不足 4 项时，放宽软约束补齐兜底，确保转盘永远饱满可转
  if (scoredOfficial.length < 4) {
    const existingIds = new Set(scoredOfficial.map((e) => e.action.id));
    const fallbacks = pool
      .filter((a) => !existingIds.has(a.id))
      .map((action, idx) => ({
        action,
        score: Math.max(8, (action.tags?.lowEnergyFriendly ? 18 : 10)),
        idx: idx + 100
      }));
    scoredOfficial = [...scoredOfficial, ...fallbacks];
  }

  // 按匹配权重从高到低排序
  scoredOfficial.sort((a, b) => b.score - a.score || a.idx - b.idx);

  // 计算自定义项可占名额（最多保留前 3 个自定义项直接上盘，其余仍可通过换一批出现）
  const pinnedCustoms = themeCustoms.slice(0, 3).map((action) => ({
    ...action,
    weight: scoreActionForSurvey(action, survey)
  }));

  const officialSlots = Math.max(3, targetCount - pinnedCustoms.length);
  const totalOfficial = scoredOfficial.length;

  let chosenOfficial = [];
  if (totalOfficial <= officialSlots) {
    chosenOfficial = scoredOfficial;
  } else {
    // 换一批时，按步长在排序后的合格池中滑动窗口，兼顾高匹配度与新鲜感
    const step = Math.max(2, Math.min(4, totalOfficial - officialSlots));
    const offset = (batchIndex * step) % totalOfficial;
    for (let i = 0; i < officialSlots; i++) {
      chosenOfficial.push(scoredOfficial[(offset + i) % totalOfficial]);
    }
    // 再按权重排一次让初始列表直观
    chosenOfficial.sort((a, b) => b.score - a.score);
  }

  const combined = [
    ...pinnedCustoms,
    ...chosenOfficial.map((entry) => ({
      ...entry.action,
      weight: entry.score
    }))
  ];

  return normalizeSlices(combined);
}

/**
 * 归一化计算每项在转盘上的百分比与弧度区间
 */
export function normalizeSlices(items) {
  const valid = items.filter((item) => (Number(item.weight) || 0) > 0);
  const totalWeight = valid.reduce((sum, item) => sum + Number(item.weight), 0) || 1;

  let currentAngle = 0;
  return valid.map((item, index) => {
    const w = Number(item.weight);
    const ratio = w / totalWeight;
    const sweep = ratio * Math.PI * 2;
    const slice = {
      ...item,
      weight: w,
      ratio,
      percent: Math.max(1, Math.round(ratio * 100)),
      startAngle: currentAngle,
      endAngle: currentAngle + sweep,
      colorIndex: item.colorIndex !== undefined ? item.colorIndex : index
    };
    currentAngle += sweep;
    return slice;
  });
}

/**
 * 按真实权重进行随机抽签，返回抽中的索引
 */
export function pickWeightedWinnerIndex(slices) {
  const total = slices.reduce((sum, s) => sum + s.weight, 0);
  if (total <= 0 || slices.length === 0) return 0;
  let threshold = Math.random() * total;
  for (let i = 0; i < slices.length; i++) {
    threshold -= slices[i].weight;
    if (threshold <= 0) return i;
  }
  return slices.length - 1;
}

/**
 * 动态拼装带用户 5 维状态上下文的专属 AI Prompt
 */
export function buildContextualPrompt(action, survey, themeId) {
  const theme = THEMES[themeId] || THEMES.idle;
  const descMap = {};
  for (const dim of SURVEY_DIMENSIONS) {
    const found = dim.options.find((o) => o.value === survey[dim.key]);
    descMap[dim.key] = found ? found.promptDesc : '';
  }

  const customGoal = action.promptTopic
    ? action.promptTopic
    : `围绕「${action.title}」帮我设计一套立刻能上手的具体执行清单、避坑提示以及进阶灵感`;

  const paperHint = action.paper && !action.isCustom
    ? `（参考科学机制：${action.paper.authors}, ${action.paper.year} - ${action.circuit || '循证行为激活'}）`
    : '';

  return [
    `我现在处于【${theme.name}】的场景中，想通过具体行动改善当下状态。我的实时条件是：`,
    `• 可用时间：${descMap.time}`,
    `• 行动力与电量：${descMap.energy}`,
    `• 空间偏好：${descMap.space}`,
    `• 预算范围：${descMap.budget}`,
    `• 期待脑洞风格：${descMap.vibe}`,
    ``,
    `我刚刚通过权重转盘抽中了行动处方：「${action.title}」${paperHint}。`,
    `请结合我的上述时间和精力限制，${customGoal}。`,
    `要求：拒绝空泛说教，直接给出前 3 步傻瓜式行动指令，并附上 3~5 个我可以直接复制到相关 App（如地图/音乐软件/小红书/搜索引擎）检索的精准关键词或具体推荐名录。`
  ].join('\n');
}

/**
 * 本地持久化存取工具
 */
export function loadCustomActions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_ACTIONS);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomActions(list) {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_ACTIONS, JSON.stringify(list));
  } catch {
    // 忽略隐私模式配额异常
  }
}

export function loadSpinHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HISTORY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function addSpinHistoryEntry(action, themeId) {
  const history = loadSpinHistory();
  const entry = {
    uid: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    id: action.id,
    themeId,
    emoji: action.emoji || '✨',
    shortTitle: action.shortTitle || action.title,
    title: action.title,
    circuit: action.circuit || '私人脑洞处方',
    searchKeywords: action.searchKeywords || '',
    timestamp: new Date().toISOString()
  };
  const updated = [entry, ...history].slice(0, 25);
  try {
    localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(updated));
  } catch {
    // ignore
  }
  return updated;
}

export function clearSpinHistory() {
  try {
    localStorage.removeItem(STORAGE_KEYS.HISTORY);
  } catch {
    // ignore
  }
  return [];
}

export function loadSoundPref() {
  try {
    const val = localStorage.getItem(STORAGE_KEYS.SOUND);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function saveSoundPref(enabled) {
  try {
    localStorage.setItem(STORAGE_KEYS.SOUND, String(Boolean(enabled)));
  } catch {
    // ignore
  }
}
