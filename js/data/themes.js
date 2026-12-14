// 三大主题转盘配置与 5 维直觉快选问卷定义

export const THEMES = {
  idle: {
    id: 'idle',
    badge: 'MODE 01 · 破局多巴胺',
    icon: '🎲',
    name: '无所事事 · 找件好玩的事',
    shortName: '无所事事',
    tagline: '用带点脑洞的真实生活微探险打破惯性，每张处方都有硬核 Paper 撑腰',
    accent: '#FF5E7E',
    accentAlt: '#FFB800',
    bgTint: '#FFF4F7'
  },
  meaning: {
    id: 'meaning',
    badge: 'MODE 02 · 意义指南针',
    icon: '🧭',
    name: '人生迷茫 · 探索意义方向',
    shortName: '人生迷茫',
    tagline: '拒绝空想鸡汤，用心理学实证小实验拼出你真正看重的长期坐标',
    accent: '#4D8BFF',
    accentAlt: '#00D2A0',
    bgTint: '#F2F7FF'
  },
  music: {
    id: 'music',
    badge: 'BONUS 03 · 听觉实验室',
    icon: '🎧',
    name: '彩蛋 · 循证听歌处方',
    shortName: '循证听歌',
    tagline: '基于音乐神经科学与 ISO 同质情绪原则，精准匹配此刻的曲风、BPM 与代表作',
    accent: '#A66CFF',
    accentAlt: '#00C4E8',
    bgTint: '#F7F3FF'
  }
};

export const DOPAMINE_PALETTE = [
  { bg: '#FF5E7E', text: '#FFFFFF' }, // 电光珊瑚粉
  { bg: '#FFB800', text: '#1A1A2E' }, // 阳光芒果汁
  { bg: '#00D2A0', text: '#1A1A2E' }, // 薄荷气泡绿
  { bg: '#4D8BFF', text: '#FFFFFF' }, // 晴空钴蓝
  { bg: '#A66CFF', text: '#FFFFFF' }, // 薰衣草紫苏
  { bg: '#FF7A30', text: '#FFFFFF' }, // 蜜柑橘子汽水
  { bg: '#9BE500', text: '#1A1A2E' }, // 青柠多巴胺
  { bg: '#00C4E8', text: '#1A1A2E' }, // 冰川苏打青
  { bg: '#FF47A3', text: '#FFFFFF' }, // 莓果泡泡糖
  { bg: '#FFD43B', text: '#1A1A2E' }  // 柠檬黄油
];

export const SURVEY_DIMENSIONS = [
  {
    key: 'time',
    icon: '⏱️',
    label: '可用时间',
    musicLabel: '聆听时长',
    options: [
      { value: 'short', label: '≤ 15分钟', musicText: '1~3首歌 (≤15m)', promptDesc: '15分钟以内的碎片时间' },
      { value: 'medium', label: '30~60分钟', musicText: '半张专辑 (30m+)', promptDesc: '30到60分钟的空闲时间' },
      { value: 'long', label: '半天 / 2h+', musicText: '沉浸长歌单/出门淘碟', promptDesc: '2小时以上的充裕时间' }
    ]
  },
  {
    key: 'energy',
    icon: '🔋',
    label: '行动力电量',
    musicLabel: '身体电量',
    options: [
      { value: 'low', label: '🪫 瘫着低电量', musicText: '🪫 瘫着闭眼放空', promptDesc: '精力/行动力偏低（启动困难，需要极低门槛就能开始）' },
      { value: 'mid', label: '⚡ 正常待机', musicText: '⚡ 边做事/散步听', promptDesc: '精力正常，愿意动一动尝试具体行动' },
      { value: 'high', label: '🔥 满电想折腾', musicText: '🔥 想跟着律动/探索', promptDesc: '精力充沛，想主动折腾或深度投入' }
    ]
  },
  {
    key: 'space',
    icon: '📍',
    label: '宅家 / 出门',
    musicLabel: '聆听场域',
    options: [
      { value: 'indoor', label: '🏠 只想宅着', musicText: '🏠 耳机/房间私享', promptDesc: '只想待在室内或桌前，不出门' },
      { value: 'any', label: '🚪 宅家出门皆可', musicText: '🚪 室内外皆可', promptDesc: '室内或出门都可以接受' },
      { value: 'outdoor', label: '🗺️ 想出门透气', musicText: '🗺️ 边走边听/去现场', promptDesc: '很想离开房间出门透透气、换个物理环境' }
    ]
  },
  {
    key: 'budget',
    icon: '💰',
    label: '预算范围',
    musicLabel: '花费意愿',
    options: [
      { value: 'free', label: '🆓 0元白嫖', musicText: '🆓 免费流媒体直听', promptDesc: '0元预算（完全免费）' },
      { value: 'coffee', label: '☕ 一杯咖啡钱', musicText: '☕ 可去咖啡馆/小演出', promptDesc: '愿意花一杯咖啡或简餐的小钱（约15~60元内）' }
    ]
  },
  {
    key: 'vibe',
    icon: '🧪',
    label: '脑洞程度',
    musicLabel: '曲风跨度',
    options: [
      { value: 'chill', label: '🌿 稳妥日常', musicText: '🌿 温和治愈不踩雷', promptDesc: '温和稳妥、舒服自然、无社交压力' },
      { value: 'balanced', label: '✨ 有点新鲜感', musicText: '✨ 经典里带点惊喜', promptDesc: '在舒适区边缘加一点新鲜感与微惊喜' },
      { value: 'wild', label: '🚀 打破常规脑洞', musicText: '🚀 冷门异域/脑洞实验', promptDesc: '想打破日常惯性，来点反常规的好玩脑洞体验' }
    ]
  }
];

export const DEFAULT_SURVEY_STATE = {
  time: 'medium',
  energy: 'mid',
  space: 'any',
  budget: 'coffee',
  vibe: 'balanced'
};
