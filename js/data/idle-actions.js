// 主题 01：无所事事 · 找件好玩的事（17 条高执行度/脑洞生活指令，均附经 Crossref 校验的真实科研 DOI）

export const IDLE_ACTIONS = [
  {
    id: 'idle-cat-cafe',
    theme: 'idle',
    emoji: '🐱',
    shortTitle: '高德搜最近猫咖吸猫',
    title: '打开高德地图搜最近的一家猫咖/撸宠店，直接过去吸毛茸茸 30 分钟',
    circuit: '皮质醇速降 · 跨物种抚触回路',
    actionDetail:
      '打开高德地图搜「猫咖」或「撸猫 / 柴犬咖啡」，对比不超过 3 分钟，直接挑距离最近或评价里猫最粘人的一家出发！进店点杯基础饮品，手机调静音揣兜里，专心观察猫主子踩奶、听呼噜声半小时。',
    microStep:
      '瘫着不想动？先打开高德地图搜「猫咖」收藏离你最近的一家，翻 5 张评论区的猫咪实拍图——看完心痒了再穿鞋出门。',
    tags: {
      time: ['medium', 'long'],
      energy: ['mid', 'high', 'low'],
      lowEnergyFriendly: false,
      space: 'outdoor',
      budget: 'coffee',
      wildness: 2
    },
    baseWeight: 26,
    paper: {
      authors: 'Pendry & Vandagriff',
      year: 2019,
      journal: 'AERA Open',
      title: 'Animal Visitation Program (AVP) Reduces Cortisol Levels of University Students: A Randomized Controlled Trial',
      summary:
        '华盛顿州立大学随机对照实验测量唾液生物标志物证实：仅仅 10 分钟真实的猫狗抚摸互动，就能显著降低人体唾液皮质醇（核心压力激素）水平，减压效果显著优于单纯看动物图片或静坐休息。',
      url: 'https://doi.org/10.1177/2332858419852592'
    },
    searchTool: '高德地图 / 大众点评',
    searchKeywords: '猫咖 撸猫 宠物咖啡 附近 营业中',
    promptTopic:
      '帮我整理一份一个人去猫咖不踩雷的挑选要点，并教我 3 个有动物行为学依据、能让陌生猫咪主动靠近闻我蹭我的小技巧'
  },
  {
    id: 'idle-indie-coffee',
    theme: 'idle',
    emoji: '☕',
    shortTitle: '盲探街角独立咖啡馆',
    title: '打开高德搜没去过的街角独立咖啡馆，点一杯菜单上名字最怪的特调',
    circuit: '70dB环境白噪 · 第三空间创造力回路',
    actionDetail:
      '打开高德地图搜「独立咖啡 / 社区咖啡馆」（故意绕开常去的连锁品牌），去最近的一家街角小店，点一杯名字最奇怪的特调（或让咖啡师盲推）。坐靠窗位置发呆、看路人或随手在餐巾纸上写画 40 分钟。',
    microStep:
      '先打开高德搜「独立咖啡馆」，挑一家门头照片最有意思的点进收藏夹，看看它的招牌特调叫什么名字。',
    tags: {
      time: ['medium', 'long'],
      energy: ['mid', 'high'],
      lowEnergyFriendly: false,
      space: 'outdoor',
      budget: 'coffee',
      wildness: 2
    },
    baseWeight: 25,
    paper: {
      authors: 'Mehta, Zhu & Cheema',
      year: 2012,
      journal: 'Journal of Consumer Research',
      title: 'Is Noise Always Bad? Exploring the Effects of Ambient Noise on Creative Cognition',
      summary:
        '消费者研究顶刊多组实验表明：相比死寂的房间，咖啡馆约 70 分贝的中等环境背景音能适度打破大脑注意力固化，显著提升抽象信息加工能力与发散创造力。',
      url: 'https://doi.org/10.1086/665048'
    },
    searchTool: '高德地图 / 小红书',
    searchKeywords: '独立咖啡馆 社区咖啡 特调 附近',
    promptTopic:
      '我想去附近一家没去过的独立咖啡馆坐坐，请教我怎么从高德/点评菜单一眼看出哪家是真正好喝的宝藏社区小店，并给我 3 个在咖啡馆独处 40 分钟超有趣的小观察游戏'
  },
  {
    id: 'idle-bus-3stops',
    theme: 'idle',
    emoji: '🚌',
    shortTitle: '随机公交地铁数3站探险',
    title: '坐上一趟平时没坐过的公交或地铁，数 3 站下车盲逛陌生街区',
    circuit: '海马体—纹状体 · 空间新奇多巴胺',
    actionDetail:
      '空手带手机出门走到最近车站，跳上一辆你平时通勤绝对不坐的公交或地铁方向，严格数 3 站直接下车！关掉路线导航朝最顺眼的小巷走 10 分钟，用高德搜附近评分最高的一家街边老店买样小吃边走边逛。',
    microStep:
      '不用出远门，先打开高德地图点击家门口的公交站牌，看看哪条公交线路的终点站名字你听都没听过。',
    tags: {
      time: ['medium', 'long'],
      energy: ['mid', 'high'],
      lowEnergyFriendly: false,
      space: 'outdoor',
      budget: 'free',
      freeFallback: true,
      wildness: 3
    },
    baseWeight: 26,
    paper: {
      authors: 'Heller et al.',
      year: 2020,
      journal: 'Nature Neuroscience',
      title: 'Association between real-world experiential diversity and positive affect relates to hippocampal–striatal functional connectivity',
      summary:
        '纽约大学与迈阿密大学在《Nature Neuroscience》发表 GPS 追踪与 fMRI 脑成像研究：人们每天真实物理轨迹的「新奇探索熵（Experiential Diversity）」越高，当天的积极快乐情绪越强，且直接激活海马体与纹状体奖赏连接。',
      url: 'https://doi.org/10.1038/s41593-020-0636-4'
    },
    searchTool: '高德地图',
    searchKeywords: '附近公交站 / 街边老店 本地小吃 步行可达',
    promptTopic:
      '我准备在自己的城市玩一次「随机坐3站公交下车盲逛（City Roaming）」微探险，帮我设计一张好玩的“街头寻宝BINGO任务卡”（包含 6 个在陌生街巷很容易撞见的生活趣味瞬间）'
  },
  {
    id: 'idle-convenience-blindtaste',
    theme: 'idle',
    emoji: '🥤',
    shortTitle: '便利店未知饮料盲品家',
    title: '去楼下便利店/超市买 1 样这辈子没喝过的奇怪饮料，写 3 句米其林级测评',
    circuit: '正念感官聚焦 · 反刍思维切断',
    actionDetail:
      '去最近的便利店或小超市冰柜前，避开所有喝惯的快乐水，挑一瓶包装最奇葩或平时不敢买的冷门饮料/没吃过的水果。拿回家倒进杯子里，像顶级品酒师一样闻气味、细品前中后调，在备忘录写下 3 句一本正经的毒舌或惊艳测评。',
    microStep:
      '懒得下楼的话，打开外卖闪购搜附近便利店的「新品/进口水饮」分类，花 2 分钟猎奇浏览最怪的 3 款饮料。',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: false,
      space: 'any',
      budget: 'coffee',
      wildness: 2
    },
    baseWeight: 22,
    paper: {
      authors: 'Quoidbach, Berry, Hansenne & Mikolajczak',
      year: 2010,
      journal: 'Personality and Individual Differences',
      title: 'Positive emotion regulation and well-being: Comparing the impact of eight savoring and dampening strategies',
      summary:
        '积极心理学实证比较证实：主动将全部感官注意力聚焦于当下新奇味觉/嗅觉细节的「正念品味（Present-Moment Savoring）」，能迅速打断无聊空虚状态并放大日常微愉悦感。',
      url: 'https://doi.org/10.1016/j.paid.2010.03.048'
    },
    searchTool: '小红书 / 高德地图',
    searchKeywords: '便利店 冷门好喝 奇怪饮料红黑榜测评',
    promptTopic:
      '推荐 6 款在国内常见便利店（罗森/711/全家/普通超市）能买到的“名字或长相很怪、但意外好喝或极具槽点”的小众饮料/零食，并给我一套搞笑版米其林品鉴词模板'
  },
  {
    id: 'idle-wechat-surprise',
    theme: 'idle',
    emoji: '💬',
    shortTitle: '微信下滑3屏突袭老友',
    title: '微信通讯录闭眼往下滑 3 屏，给半年没联系的老友发一条无压力近况碎片',
    circuit: '社会连接奖赏 · 被低估的惊喜效应',
    actionDetail:
      '打开微信通讯录闭眼往下划 3 屏，挑一个半年以上没聊天但以前挺聊得来的朋友——千万别只发干巴巴的“在吗”，直接发一张手边拍的有趣小照片，或者一句：“刚看到XXX突然想起以前咱俩聊过的事，最近过得咋样？”不强求长聊，点到即止。',
    microStep:
      '只打开通讯录翻一翻名字，找 1 个让你嘴角不自觉笑一下的老朋友头像点进朋友圈看一眼。',
    tags: {
      time: ['short'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'any',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 23,
    paper: {
      authors: 'Liu, Rim, Min & Min',
      year: 2022,
      journal: 'Journal of Personality and Social Psychology (SSRN Preprint)',
      title: 'The Surprise of Reaching Out: Appreciated More Than We Think',
      summary:
        '涵盖近 5900 名受试者的 13 项行为实验揭示了一个普遍心理盲区：人们严重低估了许久未联系的朋友收到意外简短问候时的开心与感动程度——联系越出乎意料，对方的积极评价越高！',
      url: 'https://doi.org/10.2139/ssrn.4115683'
    },
    searchTool: '微信搜一搜',
    searchKeywords: '微信搜你们共同去过的地名 / 以前聊过的梗关键词',
    promptTopic:
      '我想给一位半年多没联系的老朋友发条微信寒暄破冰，但不想显得突兀或像借钱发请帖，请帮我写 4 条自然松弛、没有回复压力、带点幽默生活感的开场白模板'
  },
  {
    id: 'idle-wiki-mashup',
    theme: 'idle',
    emoji: '🧬',
    shortTitle: '百科双随机词强行脑洞',
    title: '连抽两个八竿子打不着的百科随机词，花 10 分钟强行发明一个离谱点子',
    circuit: '远距语义联想 · 顿悟控制网络耦合',
    actionDetail:
      '打开维基百科「随机条目」（或科普 App/词典随手翻两页），记下抽到的前两个冷门名词（比如“章鱼神经元”+“旋转木马”）。花 10 分钟看懂它俩是啥，然后强行把它们缝合成一个科幻短篇设定或离谱创业产品写在备忘录里！',
    microStep:
      '不用自己去翻，直接点下方「复制专属 AI Prompt」让 AI 当场给你吐出 2 个超冷门趣味词带你玩脑洞连线！',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid', 'high'],
      lowEnergyFriendly: true,
      space: 'indoor',
      budget: 'free',
      wildness: 3
    },
    baseWeight: 24,
    paper: {
      authors: 'Beaty et al.',
      year: 2018,
      journal: 'Proceedings of the National Academy of Sciences (PNAS)',
      title: 'Robust prediction of individual creative ability from brain functional connectivity',
      summary:
        '哈佛与北卡大学在 PNAS 发表的脑网络研究证实：跨领域远距概念的强行联想能罕见地让大脑「默认模式网络」与「执行控制网络」高频协同工作，产生独特的创造性顿悟快感。',
      url: 'https://doi.org/10.1073/pnas.1713532115'
    },
    searchTool: '浏览器 / 维基百科',
    searchKeywords: 'Wikipedia Special:Random 随机百科冷知识',
    promptTopic:
      '来陪我玩一把「远距概念强行脑洞缝合」游戏：现在立刻随机抽取 2 个分别来自自然科学/历史民俗/冷门艺术的奇妙概念解释给我听，然后引导我用它们组合成一个脑洞大开的发明或短故事'
  },
  {
    id: 'idle-color-awe-walk',
    theme: 'idle',
    emoji: '🎨',
    shortTitle: '锁定单色15分钟寻宝散步',
    title: '出门做一次 15 分钟「单色雷达敬畏散步」，集齐 6 张同色系街角碎片',
    circuit: '小我敬畏效应 · 外部注意锚定',
    actionDetail:
      '不带目的地推门下楼散步 15~20 分钟，出发前随机选定一种少见颜色（比如“薄荷绿”“克莱因蓝”或“橘猫黄”）。一路像寻宝猎人一样抬头看树冠、招牌、窗台花盆或路边小物件，拍满 6 张包含该颜色的细节照拼成一张图。',
    microStep:
      '不想下楼的话，走到阳台或窗边往外看 2 分钟，找出视野里 5 样红色的东西。',
    tags: {
      time: ['short', 'medium'],
      energy: ['mid', 'low', 'high'],
      lowEnergyFriendly: false,
      space: 'outdoor',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 23,
    paper: {
      authors: 'Sturm et al.',
      year: 2020,
      journal: 'Emotion',
      title: 'Big smile, small self: Awe walks promote prosocial positive emotions in older adults',
      summary:
        '加州大学旧金山分校（UCSF）对照干预发现：相比普通走路，带着好奇心主动观察外部微小新奇事物的「敬畏散步（Awe Walk）」能显著减少自我反刍内耗，持续提升日常喜悦感。',
      url: 'https://doi.org/10.1037/emo0000876'
    },
    searchTool: '小红书',
    searchKeywords: '色彩收集散步 Color Walk 街头拼图拍照',
    promptTopic:
      '我准备出门走 20 分钟做一次「Color Walk 色彩寻宝散步」，请帮我随机抽签一个超有电影感的寻宝主题色与观察视角清单，并教我怎么用手机自带相册把拍到的 6 张图拼得很好看'
  },
  {
    id: 'idle-wet-market-flower',
    theme: 'idle',
    emoji: '💐',
    shortTitle: '高德搜菜市场/花鸟市场',
    title: '高德搜附近热闹的农贸菜市场或花鸟鱼虫市场，去认 3 种没见过的植物/蔬果',
    circuit: '微弱社会连接 · 高饱和人间烟火',
    actionDetail:
      '迷茫空虚时最管用的解药就是“扎进热气腾腾的菜市场”！高德搜最近的本地老菜场或花鸟鱼虫市场，去看看水箱里游的鱼、辨认 3 种叫不出名字的奇异蔬菜或盆栽，问摊主一句“老板这个怎么吃/怎么养？”，顺手花几块钱买把小花或时令果子。',
    microStep:
      '打开高德地图搜「花鸟市场」或「菜市场」，看看距离最近的一家步行要几分钟、评论区都在夸哪家摊位。',
    tags: {
      time: ['medium', 'long'],
      energy: ['mid', 'high'],
      lowEnergyFriendly: false,
      space: 'outdoor',
      budget: 'free',
      freeFallback: true,
      wildness: 3
    },
    baseWeight: 22,
    paper: {
      authors: 'Sandstrom & Dunn',
      year: 2014,
      journal: 'Personality and Social Psychology Bulletin',
      title: 'Social Interactions and Well-Being: The Surprising Power of Weak Ties',
      summary:
        '英属哥伦比亚大学实验证明：哪怕只是和摊主、店员发生短短两句真实的「弱连接互动（Weak-Tie Interactions）」与身处鲜活市井场域，也能显著提升当天的社区归属感与主观幸福感。',
      url: 'https://doi.org/10.1177/0146167214529799'
    },
    searchTool: '高德地图 / 大众点评',
    searchKeywords: '花鸟鱼虫市场 农贸菜市场 早市夜市 附近',
    promptTopic:
      '我想去逛本地菜市场或花鸟鱼虫市场散心找乐子，请按当季时令告诉我最近菜场/花市里有哪些好玩少见的宝藏蔬果或几块钱好养活的小植物值得留意'
  },
  {
    id: 'idle-desk-declutter5',
    theme: 'idle',
    emoji: '🧹',
    shortTitle: '桌面12分钟极速扔5件',
    title: '定 12 分钟闹钟，只清理眼前 1 平米桌面/抽屉，果断扔掉或挂闲鱼 5 样杂物',
    circuit: '视觉皮层降噪 · 即时掌控感反馈',
    actionDetail:
      '千万别搞全屋大扫除（容易烂尾）！只锁定你手边这 1 平米书桌或一个最乱的抽屉，开 12 分钟倒计时，像玩消消乐一样揪出 5 件过期小票、空盒子、干掉的笔或半年没碰的鸡肋小物扔掉，擦干净桌面摆上一杯水。',
    microStep:
      '不动身，现在伸手把视线范围内最碍眼的 1 张废纸或空包装袋丢进垃圾桶！',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'indoor',
      budget: 'free',
      wildness: 1
    },
    baseWeight: 20,
    paper: {
      authors: 'Saxbe & Repetti',
      year: 2010,
      journal: 'Personality and Social Psychology Bulletin',
      title: 'No Place Like Home: Home Tours Correlate With Daily Patterns of Mood and Cortisol',
      summary:
        'UCLA 追踪研究发现：居住空间的视觉杂乱度与人体日间皮质醇居高不下及疲惫低落感显著正相关；快速恢复局部物理秩序能立刻向大脑传递「环境可控」的安全信号。',
      url: 'https://doi.org/10.1177/0146167209352864'
    },
    searchTool: '小红书 / 闲鱼',
    searchKeywords: '15分钟桌面极速断舍离 前后对比',
    promptTopic:
      '我现在懒洋洋不想搞大扫除，请给我一套像打游戏闯关一样的「12分钟书桌微断舍离口令」（每3分钟只干一件极小但立刻显整洁的动作）'
  },
  {
    id: 'idle-cyclic-sighing',
    theme: 'idle',
    emoji: '🌬️',
    shortTitle: '斯坦福5分钟生理性叹息',
    title: '瘫着就能做的神经重启：做 5 分钟斯坦福「两短吸一长呼」生理性叹息',
    circuit: '迷走神经制动 · 肺泡CO2快速卸载',
    actionDetail:
      '当你又累又烦什么都不想干时，直接瘫在床或椅子上试这个斯坦福医学院验证的最强生理外挂：先用鼻子吸气到八分满 → 紧接着再快速短吸一小口把肺泡彻底撑开 → 用嘴巴像吹蜡烛一样极慢地长呼气到底。连续做 5 分钟，感受心率肉眼可见慢下来。',
    microStep:
      '不用管 5 分钟，现在看着屏幕立刻跟着做 3 次「鼻吸—再补吸一小口—嘴慢呼气」试试！',
    tags: {
      time: ['short'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'indoor',
      budget: 'free',
      wildness: 1
    },
    baseWeight: 22,
    paper: {
      authors: 'Balban et al.',
      year: 2023,
      journal: 'Cell Reports Medicine',
      title: 'Brief structured respiration practices enhance mood and reduce physiological arousal',
      summary:
        '斯坦福大学 Andrew Huberman 与 David Spiegel 团队在《Cell》子刊发表随机对照试验：每天仅 5 分钟「循环生理性叹息（Cyclic Sighing）」，在提升积极情绪与降低呼吸心率焦躁感上效果显著优于传统正念冥想！',
      url: 'https://doi.org/10.1016/j.xcrm.2022.100895'
    },
    searchTool: 'B站 / 小红书',
    searchKeywords: '斯坦福 生理性叹息 Cyclic Sighing 5分钟跟练',
    promptTopic:
      '请用通俗好懂的神经科学原理解释为什么斯坦福「两短吸一长呼（生理性叹息）」能快速激活副交感神经，并给我一段能看着文字节奏慢速跟练 3 分钟的呼吸引导词'
  },
  {
    id: 'idle-bookstore-page42',
    theme: 'idle',
    emoji: '📖',
    shortTitle: '书店第42页随机占卜',
    title: '去附近书店或图书馆冷门书架，闭眼抽一本书翻到第 42 页做“偶遇阅读”',
    circuit: '信息偶遇机制 · 破茧认知重构',
    actionDetail:
      '高德搜最近的书店或图书馆，故意走到一个你平时绝对不会看的书架（如海洋生物、建筑美学、民俗志或诗集），抽左起第 4 本书直接翻到第 42 页读第一段话。如果觉得有意思就坐下读 20 分钟，体验完全不受推荐算法操控的惊喜偶遇！',
    microStep:
      '宅在家里也能玩平替版：去自己书架抽一本买了还没读完的书，直接翻到第 42 页读 1 分钟！',
    tags: {
      time: ['medium', 'long', 'short'],
      energy: ['mid', 'low', 'high'],
      lowEnergyFriendly: false,
      space: 'outdoor',
      budget: 'free',
      wildness: 3
    },
    baseWeight: 21,
    paper: {
      authors: 'Erdelez',
      year: 1999,
      journal: 'Bulletin of the American Society for Information Science and Technology',
      title: 'Information Encountering: It\'s More Than Just Bumping into Information',
      summary:
        '信息行为学经典的「信息偶遇（Information Encountering / Serendipity）」研究表明：非目标导向的跨界随机浏览能绕开既有认知过滤网，高概率触发意想不到的灵感联结与问题重构。',
      url: 'https://doi.org/10.1002/bult.118'
    },
    searchTool: '高德地图 / 豆瓣',
    searchKeywords: '独立书店 公共图书馆 24小时书房 附近',
    promptTopic:
      '我想体验打破信息茧房的「跨界盲盒阅读」，请从博物学、奇怪人类学、建筑美学、冷门科幻中各推荐 1 本哪怕随便翻开一页都极有趣好读的宝藏神书'
  },
  {
    id: 'idle-bw-cinema-photo',
    theme: 'idle',
    emoji: '📷',
    shortTitle: '手机黑白滤镜拍5张电影感',
    title: '把手机相机切到「黑白模式」，趴在奇怪角度把普通房间拍出 5 张悬疑电影大片',
    circuit: '主动审美取景 · 视觉投入度放大',
    actionDetail:
      '打开手机自带相机的「黑白/单色」滤镜，禁止站着平拍！试试透过半杯水的折射、百叶窗/窗帘缝的光影、或者贴着桌面低角度仰拍家里的水杯、钥匙或窗外树影，拍满 5 张像黑白文艺片剧照一样的照片。',
    microStep:
      '现在直接打开手机相机滑到「单色/黑白滤镜」，对着手边的水杯或键盘拍 1 张特写看看反差质感！',
    tags: {
      time: ['short'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'indoor',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 21,
    paper: {
      authors: 'Diehl, Zauberman & Barasch',
      year: 2016,
      journal: 'Journal of Personality and Social Psychology',
      title: 'How taking photos increases enjoyment of experiences',
      summary:
        '宾夕法尼亚大学沃顿商学院 9 项对照实验发现：带着取景构图意图去主动拍照（Active Photo-taking），会显著增强个体对当下场景的视觉注意力投入（Engagement），让原本乏味的环境重获新鲜趣味。',
      url: 'https://doi.org/10.1037/pspa0000055'
    },
    searchTool: '小红书',
    searchKeywords: '手机黑白摄影 居家光影构图 电影感小技巧',
    promptTopic:
      '我现在宅在普通房间里，想用手机自带相机的黑白滤镜拍出 5 张极有故事感和电影张力的照片，请教我 5 个零门槛但出片率极高的奇特机位与用光鬼点子'
  },
  {
    id: 'idle-fridge-alchemy',
    theme: 'idle',
    emoji: '🍹',
    shortTitle: '冰箱边角料5分钟特调',
    title: '用家里的茶包/牛奶/水果边角料，动手鼓捣一杯高颜值「5分钟邪修特调」',
    circuit: '日常微创造力 · 次日蓬勃感激活',
    actionDetail:
      '打开冰箱或零食柜看看有什么现成原料（茶包、咖啡液、牛奶、气泡水、柠檬、饼干或吐司），不点外卖，自己动手兑一杯分层冰博克特调或焦糖黄油烤吐司，找家里最好看的玻璃杯装好拍张定妆照再享用。',
    microStep:
      '先走到冰箱前开门看一眼里面剩了哪 3 样喝的或吃的，把名字记下来丢给 AI 配个懒人神仙吃法！',
    tags: {
      time: ['short', 'medium'],
      energy: ['mid', 'low'],
      lowEnergyFriendly: false,
      space: 'indoor',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 20,
    paper: {
      authors: 'Conner, DeYoung & Silvia',
      year: 2018,
      journal: 'The Journal of Positive Psychology',
      title: 'Everyday creative activity as a path to flourishing',
      summary:
        '追踪 658 名参与者的日记研究表明：像自创小食谱、涂鸦、手工这类低门槛「日常微创意活动（Everyday Creative Activity）」，能直接带来显著的积极情绪螺旋与次日心理蓬勃感（Flourishing）。',
      url: 'https://doi.org/10.1080/17439760.2016.1257049'
    },
    searchTool: '小红书',
    searchKeywords: '居家5分钟神仙特调饮品 冰箱边角料懒人料理',
    promptTopic:
      '我想在家用最常见的便利店/冰箱基础原料（比如红茶包、纯牛奶、气泡水、速溶咖啡、鸡蛋或吐司）花 5 分钟搞出一款惊艳的懒人特调饮品或小甜点，请给我 3 个零失败的创意配方'
  },
  {
    id: 'idle-random-streetview',
    theme: 'idle',
    emoji: '🗺️',
    shortTitle: '随机空降世界尽头云逛街',
    title: '打开随机卫星/全景街景地图，空降冰岛峡湾或南美小镇“云压马路” 15 分钟',
    circuit: '空间敬畏体验 · 跨尺度抽离效应',
    actionDetail:
      '足不出户环游地球冷门角落！用浏览器打开随机街景工具（如 MapCrunch / Google Earth / 百度地图全景海外馆），勾选“Stealth 随机传送”，降落在秘鲁山村、法罗群岛或北海道渔港的公路上，顺着箭头往前逛，看看世界另一端的小卖部和猫。',
    microStep:
      '直接在浏览器搜「MapCrunch」点绿色 Go! 按钮，1 秒随机空降地球任意角落！',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'indoor',
      budget: 'free',
      wildness: 3
    },
    baseWeight: 22,
    paper: {
      authors: 'Keltner & Haidt',
      year: 2003,
      journal: 'Cognition and Emotion',
      title: 'Approaching awe, a moral, spiritual, and aesthetic emotion',
      summary:
        '情绪心理学奠基性研究指出：接触宏大地理尺度与陌生文明景观能唤起「敬畏感（Awe）」并扩展认知图式（Cognitive Accommodation），迅速消解困在狭小房间里的精神憋闷感。',
      url: 'https://doi.org/10.1080/02699930302297'
    },
    searchTool: '浏览器',
    searchKeywords: 'MapCrunch Random Street View / Google Earth 奇观漫游',
    promptTopic:
      '我想在电脑/手机上玩「地球卫星与街景地图云探险」，请给我推荐 5 个在卫星地图上看起来极其壮观奇幻、冷门又有故事的真实地球坐标或小镇名字，让我挨个搜过去开眼界'
  },
  {
    id: 'idle-park-sound-radar',
    theme: 'idle',
    emoji: '🌿',
    shortTitle: '去公园摘耳机搜集5种自然声',
    title: '高德搜最近的绿地公园或河边，摘掉耳机坐 15 分钟分辨出 5 种自然声音',
    circuit: '定向注意力恢复 · 亲自然声景修复',
    actionDetail:
      '大脑刷手机累了是因为「定向注意力」耗尽！高德搜最近的一片公园草坪、植物园或河滨步道，过去找张长椅坐下，摘掉耳机，像人形录音机一样捕捉并辨认周围至少 5 种不同层次的声音（风吹树叶摩擦声、两种不同鸟鸣、昆虫或水声）。',
    microStep:
      '先推开窗户把头探出去深呼吸一口气，闭眼听 30 秒窗外最远处的风声或鸟叫声。',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: false,
      space: 'outdoor',
      budget: 'free',
      wildness: 1
    },
    baseWeight: 21,
    paper: {
      authors: 'Berman, Jonides & Kaplan',
      year: 2008,
      journal: 'Psychological Science',
      title: 'The Cognitive Benefits of Interacting With Nature',
      summary:
        '密歇根大学经典认知实验（注意力恢复理论 ART）证明：相比在繁华闹市或刷屏，接触自然树木绿地环境仅数十分钟，就能显著恢复大脑工作记忆表现与枯竭的定向注意力。',
      url: 'https://doi.org/10.1111/j.1467-9280.2008.02225.x'
    },
    searchTool: '高德地图',
    searchKeywords: '口袋公园 植物园 滨江步道 绿地 附近',
    promptTopic:
      '我准备去附近的城市公园做 20 分钟不看手机的「自然感官充电」，请根据注意力恢复理论（ART）教我 3 个好玩不枯燥的自然观察小游戏（比如辨认树冠形状或声音地图）'
  },
  {
    id: 'idle-blind-contour-draw',
    theme: 'idle',
    emoji: '🖍️',
    shortTitle: '左手闭眼盲画一笔涂鸦',
    title: '拿张纸用「非惯用手」或「眼睛不看纸盲画」，一笔画出面前的水杯或自画像',
    circuit: '前额叶自我审查关闭 · 皮质醇减压',
    actionDetail:
      '不会画画的人玩这个反而最爽！找张便签纸或手机备忘录画笔，眼睛死死盯着面前的水杯、拖鞋或镜子里的自己，**全程绝对不准低头看纸且笔尖不能离开纸面**，一笔画完再低头看——那种毕加索附体般的荒诞线条绝对让你当场笑出声！',
    microStep:
      '现在打开手机备忘录点「画笔」，用左手花 20 秒一笔不抬画一只猫，越丑越算赢！',
    tags: {
      time: ['short'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'indoor',
      budget: 'free',
      wildness: 3
    },
    baseWeight: 21,
    paper: {
      authors: 'Kaimal, Ray & Muniz',
      year: 2016,
      journal: 'Art Therapy',
      title: 'Reduction of Cortisol Levels and Participants\' Responses Following Art Making',
      summary:
        '德雷塞尔大学测量唾液激素证实：自由艺术涂鸦能显著降低 75% 受试者的皮质醇水平，且减压幅度与你“会不会画画”毫无关系——盲画恰好能彻底关掉大脑怕画丑的评判焦虑！',
      url: 'https://doi.org/10.1080/07421656.2016.1166832'
    },
    searchTool: '小红书',
    searchKeywords: '盲画轮廓 Blind Contour Drawing 一笔画荒诞速写',
    promptTopic:
      '给我出 3 个超好笑、零绘画基础也能立刻玩的「反完美主义荒诞涂鸦小游戏」（类似盲画轮廓和左手速写），让我在纸上乱画 10 分钟就能彻底解压'
  },
  {
    id: 'idle-music-rx-portal',
    theme: 'idle',
    emoji: '🎧',
    shortTitle: '按心境开一张科学听歌处方',
    title: '戴上耳机做一次「音乐神经学精准调频」：用特定 BPM 与流派改写此刻多巴胺',
    circuit: '听觉奖赏通路 · 情绪节律夹带',
    actionDetail:
      '不知道干嘛时，让精确匹配的声波先接管大脑！你可以直接搜一首 **120 BPM 的法式放克（Parcels《Tieduprightnow》）** 唤醒身体，或听 **坂本龙一《Aqua》** 安抚焦躁——更可以直接点击下方按钮切入我们的**「循证听歌处方子转盘」**抽出完整曲目清单！',
    microStep:
      '直接点弹窗底部的「🎧 跳去循证听歌转盘细选」，从 12 张硬核音乐处方卡里专抽一张！',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid', 'high'],
      lowEnergyFriendly: true,
      space: 'any',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 22,
    musicLinkable: true,
    paper: {
      authors: 'Salimpoor et al.',
      year: 2011,
      journal: 'Nature Neuroscience',
      title: 'Anatomically distinct dopamine release during anticipation and experience of peak emotion to music',
      summary:
        '《Nature Neuroscience》经典脑成像研究证实，契合心理节律与审美预期的音乐能直接诱发大脑纹状体内源性多巴胺释放，是最快速且零副作用的情绪状态切换开关。',
      url: 'https://doi.org/10.1038/nn.2726'
    },
    searchTool: '音乐 App',
    searchKeywords: 'Parcels Tieduprightnow / 坂本龙一 Aqua / Nujabes',
    promptTopic:
      '请担任我的私人音乐神经学DJ，结合我此刻的时间、电量与心情状态，给我开一张包含 5 首具体歌曲（注明曲风、BPM感与推荐理由）的精准听歌处方'
  }
];
