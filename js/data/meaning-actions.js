// 主题 02：人生迷茫 · 探索意义方向（15 条拒绝鸡汤的心理学/行为科学微实验，均附经 Crossref 校验的真实 DOI）

export const MEANING_ACTIONS = [
  {
    id: 'meaning-ideal-tuesday',
    theme: 'meaning',
    emoji: '🌅',
    shortTitle: '素描3年后的理想普通周二',
    title: '别想空泛的“人生终极目标”，花 15 分钟具体写出「3年后一个理想的普通周二」',
    circuit: '最佳可能自我 · 具象未来锚定',
    actionDetail:
      '宏大的“人生意义”最容易让人卡壳！打开备忘录或拿张纸，只像拍纪录片一样写下 3 年后一个**最理想但普通的周二**：早上几点在什么样的房间醒来？上午在专注解决什么类型的问题？中午和什么样的人吃饭或独处？写完圈出最让你心头一热的 2 个细节。',
    microStep:
      '不想写长篇？现在只用一句话回答：“3 年后的周二上午 10 点，我希望自己正在干什么，而不是在干什么？”',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'any',
      budget: 'free',
      wildness: 1
    },
    baseWeight: 26,
    paper: {
      authors: 'King',
      year: 2001,
      journal: 'Personality and Social Psychology Bulletin',
      title: 'The Health Benefits of Writing about Life Goals',
      summary:
        '积极心理学经典「最佳可能自我（Best Possible Self）」随机对照实验证实：具象化书写理想未来的日常运转细节，能显著提升个体的目标清晰度、内在乐观感与长期主观幸福感，且不会引发创伤反刍。',
      url: 'https://doi.org/10.1177/0146167201277003'
    },
    searchTool: '小红书 / 知乎',
    searchKeywords: '最佳可能自我 Best Possible Self 理想普通周二练习',
    promptTopic:
      '我想通过心理学「最佳可能自我（Best Possible Self）」范式厘清人生方向，请用温柔不爹味的提问方式，分 4 个具体生活切片引导我描绘出「3年后我最向往的一个普通周二」并帮我提炼出底层核心价值观'
  },
  {
    id: 'meaning-album-archaeology',
    theme: 'meaning',
    emoji: '🖼️',
    shortTitle: '手机相册半年多巴胺考古',
    title: '往前翻半年手机相册，挑出 5 张当时真心觉得“眼睛发亮”的照片找共同线索',
    circuit: '自我决定论SDT · 真实内驱证据挖掘',
    actionDetail:
      '人生意义不是空想出来的，而是藏在你过去的真实高峰体验里！打开手机相册滑回过去 6~12 个月，快速收藏 5 张**拍摄当下你真心感到投入、得意或被治愈**的照片。把这 5 张图摆在一起看：它们指向的是“亲手创造”“自然探索”“深度联结”还是“搞懂难题”？',
    microStep:
      '打开相册点进「收藏」或往前滑两屏，只找 1 张现在看到依然会嘴角上扬的照片，想想当时为什么拍它。',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'any',
      budget: 'free',
      wildness: 1
    },
    baseWeight: 25,
    paper: {
      authors: 'Ryan & Deci',
      year: 2000,
      journal: 'American Psychologist',
      title: 'Self-determination theory and the facilitation of intrinsic motivation, social development, and well-being',
      summary:
        '心理学里程碑「自我决定论（SDT）」指出：持久的内在动机与意义感源于三大基本心理营养——自主感（Autonomy）、胜任感（Competence）与真实联结（Relatedness），过往自发愉悦的记录正是最诚实的心理营养地图。',
      url: 'https://doi.org/10.1037/0003-066x.55.1.68'
    },
    searchTool: '手机相册 / 备忘录',
    searchKeywords: '相册搜索：收藏 / 旅行 / 作品截图 / 合照',
    promptTopic:
      '我刚从过去一年的相册里挑出了 5 个让我真心觉得快乐或有成就感的瞬间，我想把它们告诉你，请你基于「自我决定论（自主、胜任、联结）」帮我分析我真正的内在驱动力密码和下一步探索建议'
  },
  {
    id: 'meaning-anti-vision',
    theme: 'meaning',
    emoji: '🚫',
    shortTitle: '反愿景排除法划定人生底线',
    title: '想不清要什么就先用「反愿景排除法」：写下 3 条你死也不想过的生活特征',
    circuit: '心理对比WOOP · 负向边界定向',
    actionDetail:
      '迷茫时“我热爱什么”很难答，但“我极度厌恶什么”往往一清二楚！在纸上诚实写下 3 条你最不愿沦落到的日常状态（例如：“每天都在做一眼望到头的重复报表”“完全没有自己的可支配时间”），然后在右边直接写出它的反义词——这就是你现阶段最该守护的导航坐标。',
    microStep:
      '只问自己一句：“最近一周里，哪一个瞬间让我最感到消耗和厌倦？”把这一个瞬间记下来就够了。',
    tags: {
      time: ['short'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'any',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 24,
    paper: {
      authors: 'Oettingen',
      year: 2012,
      journal: 'European Review of Social Psychology',
      title: 'Future thought and behaviour change',
      summary:
        '纽约大学 Gabriele Oettingen 教授的「心理对比（Mental Contrasting / WOOP）」二十年研究表明：单纯沉溺正向幻想反而会削弱行动力，唯有将愿景与现实阻碍及不愿接受的后果清晰对比，才能激发出强力的方向抉择与行动投入。',
      url: 'https://doi.org/10.1080/10463283.2011.643698'
    },
    searchTool: '知乎 / 小宇宙播客',
    searchKeywords: '反愿景 Anti-Vision 排除法 / WOOP心理对比模型',
    promptTopic:
      '我现在对未来方向有点迷茫，想用「Anti-Vision 反愿景排除法」结合 WOOP 心理对比模型来破局：请先向我提 3 个犀利好答的排除法问题，帮我从“最讨厌的生活状态”反推出我真正看重的人生优先级'
  },
  {
    id: 'meaning-benign-envy',
    theme: 'meaning',
    emoji: '🔍',
    shortTitle: '把悄悄羡慕的人拆成行动卡',
    title: '启动「良性羡慕雷达」：选一个曾让你眼红/羡慕的人，拆出 1 个本周能试水的微要素',
    circuit: '良性羡慕转化 · 潜藏渴望解码',
    actionDetail:
      '别为“羡慕别人”感到羞耻——羡慕是潜意识发给你的方向信号灯！想一个最近刷到时让你有点酸或佩服的人，剥掉滤镜问自己：我到底羡慕他哪个具体维度？（是敢在镜头前表达？独立做产品的手艺？还是游牧办公的状态？）把它缩成一个今天能试 20 分钟的超小动作。',
    microStep:
      '写下 1 个你很欣赏的博主/朋友的名字，用三个词概括他身上最吸引你的特质。',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'indoor',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 23,
    paper: {
      authors: 'Van de Ven, Zeelenberg & Pieters',
      year: 2009,
      journal: 'Emotion',
      title: 'Leveling up and down: The experiences of benign and malicious envy',
      summary:
        '情绪心理学实验严格区分了破坏性的恶意嫉妒与「良性羡慕（Benign Envy）」：良性羡慕精准暴露了个体尚未被满足的真实价值渴望，当注意力聚焦于可拆解的路径时，能强烈驱动向上自我提升。',
      url: 'https://doi.org/10.1037/a0015669'
    },
    searchTool: '小宇宙播客 / 小红书',
    searchKeywords: '如何把羡慕嫉妒转化为自我探索线索 良性羡慕',
    promptTopic:
      '我想用心理学的「良性羡慕（Benign Envy）解码法」找到自己的成长方向：我会告诉你 1~2 个我平时悄悄羡慕的人或角色，请帮我剥离表面光环，拆解出背后对应的核心能力与一个我本周就能花 30 分钟低成本试水的微实验'
  },
  {
    id: 'meaning-exhibition-curiosity',
    theme: 'meaning',
    emoji: '🏛️',
    shortTitle: '高德搜跨界展览/博物馆试水温',
    title: '高德搜同城正在办的免费美术展/博物馆特展/高校沙龙，去实地测你的好奇心心率',
    circuit: '状态好奇心激发 · 意义涌现先导',
    actionDetail:
      '关在屋里想破头也想不出新方向！打开高德地图或同城看展页面，挑一个你平时不熟悉的博物馆特展、当代艺术馆、科技展或创意市集去逛 1 小时。不用装懂，只留意：走到哪个展品或话题前，你会忍不住停下来多看 3 分钟甚至掏手机查资料？',
    microStep:
      '打开高德地图或小红书搜「同城 本周展览 博物馆」，收藏 1 个周末或今天下午就能去逛的展。',
    tags: {
      time: ['long', 'medium'],
      energy: ['mid', 'high'],
      lowEnergyFriendly: false,
      space: 'outdoor',
      budget: 'free',
      freeFallback: true,
      wildness: 2
    },
    baseWeight: 23,
    paper: {
      authors: 'Kashdan & Steger',
      year: 2007,
      journal: 'Motivation and Emotion',
      title: 'Curiosity and pathways to well-being and meaning in life: Traits, states, and everyday behaviors',
      summary:
        '日常经验取样追踪证实：「好奇心驱动的探索行为」是人生意义感形成的关键先导变量——某一天人们主动接触新奇智识/审美场域的好奇心越高，当天与次日体验到的生命意义感越充盈。',
      url: 'https://doi.org/10.1007/s11031-007-9068-7'
    },
    searchTool: '高德地图 / 小红书',
    searchKeywords: '同城 本周展览 博物馆特展 美术馆 免费看展',
    promptTopic:
      '我想通过去逛博物馆、跨界展览或公开沙龙来激发新的好奇心与人生灵感，请教我一套「带着自我觉察雷达看展」的 3 步观察法（怎么从看展时的注意力停留判断自己潜在的兴趣赛道）'
  },
  {
    id: 'meaning-micro-prosocial',
    theme: 'meaning',
    emoji: '🤝',
    shortTitle: '花15分钟用小长处真帮一个人',
    title: '做一次「15分钟微利他实验」：去真实求助帖里，用你懂的一点经验认真帮一个人',
    circuit: '亲社会价值感 · 存在重要度激活',
    actionDetail:
      '陷入自我怀疑和虚无时，最快的破局法是从“向内死磕自我”切到“向外贡献一点点微光”！去知乎、小红书或校友/同行群搜一个你恰好踩过坑或懂一点的求助问题（哪怕只是修电脑、选课、旅游避坑、做简历），花 15 分钟毫无保留写一段真诚有用的回答。',
    microStep:
      '或者更简单：给今天帮过你的朋友、家人或认真配送的外卖骑手发一句具体真诚的感谢/打赏两块钱。',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid', 'high'],
      lowEnergyFriendly: true,
      space: 'any',
      budget: 'free',
      wildness: 1
    },
    baseWeight: 22,
    paper: {
      authors: 'Dunn, Aknin & Norton',
      year: 2008,
      journal: 'Science',
      title: 'Spending Money on Others Promotes Happiness',
      summary:
        '发表于《Science》的跨文化实证与实验研究表明：无论是投入微小金钱还是时间精力去真实帮助他人（Prosocial Behavior），所产生的持久幸福感与“我的存在对世界有用”的意义感显著高于纯自我消费。',
      url: 'https://doi.org/10.1126/science.1150952'
    },
    searchTool: '小红书 / 知乎',
    searchKeywords: '求助 新手怎么入门 避坑请教（加上你懂的任意技能词）',
    promptTopic:
      '我觉得自己好像没什么特别厉害的长处，请通过 3 个简单接地气的问题帮我盘点出我身上其实已经具备、可以随手帮到别人并建立「自我价值感（Mattering）」的隐形经验或微技能'
  },
  {
    id: 'meaning-provisional-self',
    theme: 'meaning',
    emoji: '🧪',
    shortTitle: '平行人生职业30分钟试穿',
    title: '不辞职不报高价班：挑一个好奇的「平行人生身份」，今天花 30 分钟做个最小原型',
    circuit: '暂定自我实验 · 体感反馈迭代',
    actionDetail:
      '总幻想“要是我当初去做了独立开发/播客主/插画师/买手/撰稿人就好了”？今天直接试穿 30 分钟！不买任何新设备：想试播客就用手机语音备忘录聊 3 分钟导出来听听；想试独立产品就画一页草图；想试写作者就发一篇 400 字短评——看你享受过程还是只喜欢它的光环！',
    microStep:
      '在备忘录写下 1 个你一直好奇的“平行宇宙副业/身份”，列出零成本体验它第一小步的 10 分钟动作。',
    tags: {
      time: ['medium', 'long'],
      energy: ['mid', 'high'],
      lowEnergyFriendly: false,
      space: 'indoor',
      budget: 'free',
      wildness: 3
    },
    baseWeight: 25,
    paper: {
      authors: 'Ibarra',
      year: 1999,
      journal: 'Administrative Science Quarterly',
      title: 'Provisional Selves: Experimenting with Image and Identity in Professional Adaptation',
      summary:
        '伦敦商学院 Herminia Ibarra 经典的「暂定自我（Provisional Selves）」追踪研究推翻了“先想清楚我是谁再行动”的迷思：真正的职业与人生转型都是通过低成本试穿临时身份（Act first, then reflect）在真实体感中试出来的！',
      url: 'https://doi.org/10.2307/2667055'
    },
    searchTool: 'B站 / 小红书',
    searchKeywords: '零成本最小可行性尝试 MVP 副业30分钟初体验',
    promptTopic:
      '我对几个不同方向（比如独立开发小工具、做自媒体内容、策展或某个新领域）有点好奇但迟迟没动，请根据 Herminia Ibarra 的「暂定自我（Provisional Selves）」理论，帮我设计一个今天花 30 分钟、0元成本就能验证自己真喜欢还是叶公好龙的最小试穿实验'
  },
  {
    id: 'meaning-80yo-letter',
    theme: 'meaning',
    emoji: '⏳',
    shortTitle: '80岁自己写来的150字回望信',
    title: '找家安静小店用「第二人称自我抽离法」：以 80 岁自己的口吻给今天的你写 150 字',
    circuit: '所罗门悖论破解 · 远距自我抽离',
    actionDetail:
      '当局者迷是因为第一人称（“我”）触发了过强的情绪焦虑。换个座位或去窗边，用**第二人称（“嘿，现在的你……”）**假装自己是 80 岁安详通透的你穿越回今天：劝你立刻放下哪件其实根本无所谓的小纠结？又鼓励你勇敢去试哪件老了绝不后悔的事？',
    microStep:
      '不用写 150 字，试着用「你」而不是「我」在心里对自己说一句：“80 岁回头看，你现在纠结的这件事其实……”',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'any',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 23,
    paper: {
      authors: 'Kross et al.',
      year: 2014,
      journal: 'Journal of Personality and Social Psychology',
      title: 'Self-talk as a regulatory mechanism: How you do it matters',
      summary:
        '密歇根大学 Ethan Kross 团队在 JPSP 发表的多项实验证实：仅仅把内心独白从第一人称（“我该怎么办”）切换为非第一人称的「自我抽离视角（“你该怎么看”）」，就能显著降低杏仁核情绪裹挟，激发智者般的清醒决策力。',
      url: 'https://doi.org/10.1037/a0035173'
    },
    searchTool: '小宇宙播客 / 知乎',
    searchKeywords: '自我抽离 Self-Distancing 所罗门悖论 第二人称日记',
    promptTopic:
      '请扮演 80 岁时历经千帆、温暖通透的“未来的我”，先问我 2 个关于当下迷茫卡点的简短问题，然后结合心理学「自我抽离（Self-Distancing）」视角给我写一封清醒又有力量的短回信'
  },
  {
    id: 'meaning-childhood-flow',
    theme: 'meaning',
    emoji: '🪁',
    shortTitle: '复刻12岁前废寝忘食的游戏',
    title: '回溯 8~15 岁还没被KPI绑架时让你玩到忘吃饭的事，找出它的「成年平替版」做半小时',
    circuit: '原初心流考古 · 内源胜任喜悦',
    actionDetail:
      '小时候没人逼你、没钱拿却能让你沉浸一整个下午的事，藏着你出厂自带的天赋回路！是搭乐高拆收音机（系统构建）？给洋娃娃编剧情画漫画（叙事审美）？带院子小孩制定规则玩游戏（组织策动）？还是攒卡片查图鉴（研究整理）？今天找一件它的成年版玩 30 分钟！',
    microStep:
      '闭眼回想小学或初中暑假最快乐的一个下午你在干嘛，把那件事用 5 个字记下来。',
    tags: {
      time: ['medium', 'short'],
      energy: ['mid', 'low'],
      lowEnergyFriendly: true,
      space: 'any',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 22,
    paper: {
      authors: 'Csikszentmihalyi & LeFevre',
      year: 1989,
      journal: 'Journal of Personality and Social Psychology',
      title: 'Optimal experience in work and leisure',
      summary:
        '积极心理学创始人米哈里关于「心流（Flow / 最优体验）」的经典经验取样研究表明：当挑战与个人天然偏好的技能结构相咬合时最易产生忘我心流，而童年自发游戏往往未被功利评价污染，直接映射出个体的原初心流通道。',
      url: 'https://doi.org/10.1037/0022-3514.56.5.815'
    },
    searchTool: '小红书 / 知乎',
    searchKeywords: '童年心流记忆 挖掘天赋优势 成年人低成本心流爱好',
    promptTopic:
      '我想通过挖掘「8~15岁童年废寝忘食的自发游戏记忆」来寻找成年后的心流方向与职业/爱好线索：我会告诉你我小时候最爱玩的几件事，请帮我分析背后的底层认知天赋，并推荐 3 个适合现在的成年版心流活动'
  },
  {
    id: 'meaning-curiosity-coffee-chat',
    theme: 'meaning',
    emoji: '🥂',
    shortTitle: '约活法不同的人做20分钟访谈',
    title: '约一位活法和你不一样的跨界朋友/学长喝杯咖啡（或语音20分钟），只问 2 个好问题',
    circuit: '弱连接信息桥 · 斯坦福人生设计访谈',
    actionDetail:
      '你之所以觉得“人生只有眼前这两条死胡同”，是因为日常圈子的样本太单一了！发微信约一位在不同行业或不同活法的熟人/前辈请杯咖啡或约 20 分钟电话，不抱怨不求职，真诚请教：“你现在做的事外界最大的误解是啥？你是怎么走到这一步的？”',
    microStep:
      '先在通讯录或社交平台列 2 个你觉得“他活得挺有意思、跟我完全不同路数”的人名，写好一句礼貌邀约草稿。',
    tags: {
      time: ['medium', 'long'],
      energy: ['mid', 'high'],
      lowEnergyFriendly: false,
      space: 'any',
      budget: 'coffee',
      freeFallback: true,
      wildness: 3
    },
    baseWeight: 22,
    paper: {
      authors: 'Granovetter',
      year: 1973,
      journal: 'American Journal of Sociology',
      title: 'The Strength of Weak Ties',
      summary:
        '斯坦福社会学家 Mark Granovetter 引用破数万次的「弱连接优势」理论指出：亲密小圈子的信息高度冗余，而真正能打开全新职业视野与人生转折机会的非冗余信息，绝大多数来自跨圈层的弱连接对话。',
      url: 'https://doi.org/10.1086/225469'
    },
    searchTool: '高德地图 / 小宇宙',
    searchKeywords: '安静适合聊天的独立咖啡馆 / 斯坦福人生设计课 原型访谈',
    promptTopic:
      '我想参考斯坦福人生设计课（Designing Your Life）的「原型咖啡访谈（Prototype Interview）」去向一位跨领域前辈或朋友取经，请帮我写一段得体真诚、让人很乐意答应的邀约微信，以及 5 个能聊出真干货的好问题'
  },
  {
    id: 'meaning-brain-dump-zeigarnik',
    theme: 'meaning',
    emoji: '📝',
    shortTitle: '大脑焦虑全倾倒+只圈1件事',
    title: '拿张白纸做 12 分钟「后台进程全倾倒」，划掉 80% 伪焦虑，只圈出今天做 10 分钟的 1 件事',
    circuit: '蔡格尼克效应解除 · 工作记忆释放',
    actionDetail:
      '很多时候“觉得人生虚无迷茫”，真相其实是大脑后台同时挂了 20 个没做完的半截焦虑把算力跑崩了！拿张 A4 纸把脑子里所有悬着的事全倒出来，残忍划掉“现在控制不了的”和“别人强加的”，只圈 1 件真正重要的小事，写下“今晚几点在哪做前 10 分钟”。',
    microStep:
      '打开备忘录新建一页，不求工整，花 90 秒连打带语音把此刻脑子里最堵的 3 件事砸在屏幕上！',
    tags: {
      time: ['short'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'indoor',
      budget: 'free',
      wildness: 1
    },
    baseWeight: 25,
    paper: {
      authors: 'Masicampo & Baumeister',
      year: 2011,
      journal: 'Journal of Personality and Social Psychology',
      title: 'Consider it done! Plan making can eliminate the cognitive effects of unfulfilled goals',
      summary:
        '佛罗里达州立大学实验表明：未完成目标会持续触发「蔡格尼克侵入思维」耗竭认知能量；但并不需要立刻全部做完——只要将其写下并设定一个具体的下一步执行计划，大脑后台警报就会立刻解除！',
      url: 'https://doi.org/10.1037/a0024192'
    },
    searchTool: '小红书 / B站',
    searchKeywords: '大脑倾倒法 Brain Dump 蔡格尼克效应 消除精神内耗',
    promptTopic:
      '我现在脑子里想做的事和焦虑的事搅成一团，导致什么都启动不了。请带我做一次基于心理学蔡格尼克效应消除法的「大脑后台清理」：让我先把杂乱念头全倒给你，你帮我分类砍掉伪需求，并浓缩成今天唯一一个 10 分钟微行动'
  },
  {
    id: 'meaning-micro-creator-ikea',
    theme: 'meaning',
    emoji: '🛠️',
    shortTitle: '停止刷屏·做一件署名微作品',
    title: '关掉信息流 45 分钟，从“被动刷别人”切换为“亲手产出一件署上你名字的粗糙小作品”',
    circuit: '宜家创造效应 · 主体胜任感重建',
    actionDetail:
      '连续刷几小时手机最容易产生虚无感，因为你一直在当旁观消费者！今天花 40 分钟亲手造一件留得下来的微小成品：写一篇 300 字真实感悟发出来、剪一段 15 秒生活配乐视频、整理一份你研究过的私藏清单、或用 AI 搭一个小工具——粗糙没关系，重点是**亲手完成**！',
    microStep:
      '新建一个文档或笔记，先敲下你这件微型作品的「标题」和第一句话！',
    tags: {
      time: ['medium', 'long'],
      energy: ['mid', 'high'],
      lowEnergyFriendly: false,
      space: 'indoor',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 24,
    paper: {
      authors: 'Norton, Mochon & Ariely',
      year: 2012,
      journal: 'Journal of Consumer Psychology',
      title: 'The IKEA effect: When labor leads to love',
      summary:
        '哈佛商学院与杜克大学 Dan Ariely 提出的「宜家效应（IKEA Effect）」实验证明：亲手投入劳动创造并完成一件物品的过程，会显著赋予个体深层的意义联结、自豪感与胜任效能感。',
      url: 'https://doi.org/10.1016/j.jcps.2011.08.002'
    },
    searchTool: '小红书 / GitHub / 即刻',
    searchKeywords: '停止过度输入 开始微输出 30分钟最小作品实验',
    promptTopic:
      '我最近刷太多信息流感觉很空虚，想在接下来 45 分钟内完成一件“虽小但完整、能署上我名字”的微型创作（文字、清单、视觉或小工具皆可），请给我 4 个零门槛且做完很有成就感的微作品点子框架'
  },
  {
    id: 'meaning-horizon-construal',
    theme: 'meaning',
    emoji: '🌉',
    shortTitle: '高德搜江边/高处远眺天际线',
    title: '高德搜附近能看到开阔天际线的江边、山坡观景台或跨江大桥，去吹风远眺 20 分钟',
    circuit: '高解释水平切换 · 空间心理距离拉升',
    actionDetail:
      '盯着狭窄的屏幕和墙壁时，大脑会自动锁死在“纠结细枝末节”的低维模式。打开高德地图搜附近的江边/湖边长堤、城市观景山坡或高层公共露台，实地去看着几公里外的开阔地平线或落日吹风 20 分钟，再问自己：“放到 5 年尺度看，眼前这事算个啥？”',
    microStep:
      '先走到家里视野最开阔的窗户或阳台，把视线焦点对准天边最远的一朵云或建筑轮廓看 60 秒。',
    tags: {
      time: ['medium', 'long'],
      energy: ['mid', 'high'],
      lowEnergyFriendly: false,
      space: 'outdoor',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 22,
    paper: {
      authors: 'Trope & Liberman',
      year: 2010,
      journal: 'Psychological Review',
      title: 'Construal-level theory of psychological distance',
      summary:
        '心理学经典的「解释水平理论（Construal-Level Theory）」揭示：物理空间距离的延展能同步拉升心理距离，帮助大脑从纠结“怎么做太难了”的琐碎低解释水平，切换到看清“我为什么出发”的核心价值高解释水平。',
      url: 'https://doi.org/10.1037/a0018963'
    },
    searchTool: '高德地图 / 小红书',
    searchKeywords: '城市观景台 江边日落步道 湖边开阔机位 附近',
    promptTopic:
      '我准备去视野开阔的江边/高处散步吹风理清思绪，请根据心理学「解释水平理论（Construal-Level Theory）」，给我准备 3 个适合看着远方天际线在心里慢慢咀嚼的“拉长时间与空间尺度”的好问题'
  },
  {
    id: 'meaning-atypical-skill-combo',
    theme: 'meaning',
    emoji: '🧩',
    shortTitle: '两项不相关小长处跨界混搭',
    title: '玩一把「非典型技能混搭」：把你最不搭界的两项小长处/怪癖连线拼成一个独特新定位',
    circuit: '非典型组合优势 · 个人生态位涌现',
    actionDetail:
      '单拼某一项技能总觉得“比我强的人太多了”？在纸左边写 3 个你还不错的基础能力（哪怕是“很会做Excel整理”“很能共情倾听”“懂点代码”），右边写 3 个你私下着迷的怪兴趣（如“老电影”“猫行为”“徒步”“独立摇滚”），交叉连线——比如“用数据可视化盘点独立摇滚史”，构思你的专属独特生态位！',
    microStep:
      '随便写出「1项你的本职/生活小技能 + 1项你纯凭兴趣爱看的东西」，点下方复制 Prompt 让 AI 帮你碰撞出 3 个超酷跨界定位！',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid', 'high'],
      lowEnergyFriendly: true,
      space: 'indoor',
      budget: 'free',
      wildness: 3
    },
    baseWeight: 25,
    paper: {
      authors: 'Uzzi, Mukherjee, Stringer & Jones',
      year: 2013,
      journal: 'Science',
      title: 'Atypical Combinations and Scientific Impact',
      summary:
        '西北大学团队在《Science》上对 1790 万篇成果的大数据分析发现：最具突破性与高影响力的创新并非来自单一领域的死磕，而是诞生于「扎实常规基础 × 罕见非典型跨界元素」的奇特组合交界处！',
      url: 'https://doi.org/10.1126/science.1240474'
    },
    searchTool: '知乎 / 小宇宙播客',
    searchKeywords: '技能树交叉组合 个人独特生态位 非典型优势',
    promptTopic:
      '我想用《Science》关于「非典型跨界组合（Atypical Combinations）」的思路找个人独特方向：请引导我输入 2~3 个我的日常基础技能和 2~3 个我私下稀奇古怪的兴趣偏好，帮我碰撞出 4 个既有差异化又好落地的个人项目或内容定位'
  },
  {
    id: 'meaning-micro-rebellion',
    theme: 'meaning',
    emoji: '⚡',
    shortTitle: '设计一次无害的微反叛实验',
    title: '打破“生活被写死”的错觉：今天故意做一件无害但违背你平时惯性剧本的「微反叛小事」',
    circuit: '自我效能感唤醒 · 习得性无力破除',
    actionDetail:
      '当你觉得人生没得选、像提线木偶一样麻木时，主动行使一次微小的自由裁量权！今天故意打破一条你墨守成规的隐形剧本：比如周中晚上一个人去看场冷门艺术电影、礼貌拒绝一件原本会违心答应的杂事、或者换一条完全陌生的路散步回家——用身体记住“方向盘一直在我手里”。',
    microStep:
      '想一件今天原本“按惯例该那样做、但其实换种做法也完全没问题”的生活小事，立刻换个选法！',
    tags: {
      time: ['short', 'medium'],
      energy: ['mid', 'high', 'low'],
      lowEnergyFriendly: true,
      space: 'any',
      budget: 'free',
      freeFallback: true,
      wildness: 3
    },
    baseWeight: 23,
    paper: {
      authors: 'Bandura',
      year: 1977,
      journal: 'Psychological Review',
      title: 'Self-efficacy: Toward a unifying theory of behavioral change',
      summary:
        '斯坦福心理学家 Albert Bandura 的「自我效能感（Self-Efficacy）」核心理论表明：改变“我无力改变现状”信念最强有力的来源不是听道理，而是亲身完成哪怕微小的主动掌控体验（Mastery Experiences）。',
      url: 'https://doi.org/10.1037/0033-295x.84.2.191'
    },
    searchTool: '高德地图 / 豆瓣同城',
    searchKeywords: '艺术影院 夜场电影 夜间书店 城市微反叛清单',
    promptTopic:
      '我觉得最近的日常生活像复读机一样缺乏掌控感，请基于心理学「自我效能感与微自主权（Micro-Agency）」原理，给我设计 5 个安全无害、今天下班或课后就能立刻执行、能瞬间找回“人生方向盘在我手里”爽感的微反叛行动'
  }
];
