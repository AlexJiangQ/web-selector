// 主题 03（彩蛋子转盘）：循证听歌处方库（12 条经 Crossref 校验真实 DOI 的音乐神经科学/心理学处方）

export const MUSIC_ACTIONS = [
  {
    id: 'music-iso-bridge',
    theme: 'music',
    emoji: '🌊',
    shortTitle: 'ISO同频情绪摆渡',
    title: 'ISO 同质情绪三阶歌单：先共情接住低落，再阶梯式提亮心境',
    circuit: '音乐治疗同质原则 · 渐进唤醒回路',
    actionDetail:
      '当你闷闷不乐或空虚时，硬听欢快神曲反而会产生排斥感！请按「三阶过渡法」连听 15 分钟：① 慢板共情接住情绪（坂本龙一《Aqua》或 Ólafur Arnalds《Saman》）→ ② 中速微光器乐松动心境（久石让《Summer》或 Toe《Goodbye》）→ ③ 温暖轻律动提亮（山下达郎《Sparkle》或 Khruangbin《Time (You and I)》）。',
    microStep:
      '连排三首歌都嫌累？现在只打开音乐 App 搜「坂本龙一 Aqua」点播放，闭上眼听完前 90 秒钢琴声就好。',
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
      authors: 'Heiderscheit & Madson',
      year: 2015,
      journal: 'Music Therapy Perspectives',
      title: 'Use of the Iso Principle as a Central Method in Mood Management: A Music Psychotherapy Clinical Case Study',
      summary:
        '音乐治疗核心「同质原则（ISO Principle）」证实：先播放与听众当下情绪频率一致的音乐建立心理安全共鸣，再逐步改变节奏（BPM）与调式引向目标状态，情绪改善效果远优于直接强行播放喜庆音乐。',
      url: 'https://doi.org/10.1093/mtp/miu042'
    },
    searchTool: '网易云音乐 / QQ音乐 / Spotify / Apple Music',
    searchKeywords: '坂本龙一 Aqua / Ólafur Arnalds Saman / Khruangbin',
    promptTopic:
      '根据音乐治疗的 ISO 同质原则（从共情低落逐步过渡到轻快松弛），结合我平时偏好的语言或流派，为我定制一份 5 首歌组成的「情绪摆渡阶梯歌单」，注明每首歌的过渡作用'
  },
  {
    id: 'music-groove-120bpm',
    theme: 'music',
    emoji: '🕺',
    shortTitle: '120BPM律动起搏器',
    title: '120~128 BPM 高律动 Nu-Disco/Funk：专治瘫在沙发/床上起不来',
    circuit: '基底神经节 · 听觉运动耦合回路',
    actionDetail:
      '行动力卡死时，别靠意志力硬撑，直接用节奏“劫持”运动皮层！戴上耳机放 120~128 BPM 的高律动（High-Groove）单曲：推荐直接搜 Parcels《Tieduprightnow》、Daft Punk《Give Life Back to Music》或 Earth, Wind & Fire《September》。第一首允许瘫着晃脚尖，第二首鼓点一进顺势站起来穿鞋或洗把脸。',
    microStep:
      '不用逼自己立刻起床，先在音乐软件点开《Tieduprightnow》，手指跟着贝斯线敲四下就算成功启动。',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid', 'high'],
      lowEnergyFriendly: true,
      space: 'any',
      budget: 'free',
      wildness: 1
    },
    baseWeight: 25,
    paper: {
      authors: 'Janata, Tomic & Haberman',
      year: 2012,
      journal: 'Journal of Experimental Psychology: General',
      title: 'Sensorimotor coupling in music and the psychology of the groove',
      summary:
        '实验心理学研究证实，「高律动感（High-Groove）」音乐会自动诱发大脑听觉皮层与运动系统之间的感觉—运动耦合（Sensorimotor Coupling），在不消耗意志力的情况下产生“身体想跟着动起来”的生理助推力。',
      url: 'https://doi.org/10.1037/a0024208'
    },
    searchTool: '音乐 App',
    searchKeywords: 'Parcels Tieduprightnow / Daft Punk Give Life Back to Music',
    promptTopic:
      '推荐 8 首 118~128 BPM、贝斯线极其丝滑抓耳的高律动感（High-Groove）Funk / Nu-Disco / City Pop 歌曲，帮我克服启动困难立刻从沙发上动起来'
  },
  {
    id: 'music-lofi-postrock',
    theme: 'music',
    emoji: '🛡️',
    shortTitle: '无词后摇/Jazzhop护盾',
    title: '65~80 BPM 无歌词 Jazzhop / 器乐后摇：给胡思乱想套上隔音罩',
    circuit: '语音回路保护 · 专注心流屏障',
    actionDetail:
      '脑子乱糟糟静不下心看书或理思路时，播放无人声的爵士嘻哈（Jazzhop）或温柔器乐后摇：强烈推荐 Nujabes《Aruarian Dance》、Tycho《Awake》专辑或 Explosions in the Sky《Your Hand in Mine》。音量调至 40%（刚好盖住环境杂音），当成脑内白噪音结界。',
    microStep:
      '先搜「Nujabes Aruarian Dance」开启单曲循环，把手机扣过去远离视线 5 分钟。',
    tags: {
      time: ['medium', 'long', 'short'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'indoor',
      budget: 'free',
      wildness: 1
    },
    baseWeight: 22,
    paper: {
      authors: 'Perham & Currie',
      year: 2014,
      journal: 'Applied Cognitive Psychology',
      title: 'Does listening to preferred music improve reading comprehension performance?',
      summary:
        '认知心理学实验表明：带歌词的流行歌会抢占工作记忆中的「语音回路（Phonological Loop）」从而降低阅读与思考效率；而无歌词的结构化器乐能维持适度觉醒且零语义干扰。',
      url: 'https://doi.org/10.1002/acp.2994'
    },
    searchTool: '音乐 App / B站',
    searchKeywords: 'Nujabes Aruarian Dance / Tycho Awake 纯音乐歌单',
    promptTopic:
      '帮我搭配一份适合深度思考或阅读时听的 45 分钟无歌词纯器乐歌单（融合 Nujabes 风格的 Jazzhop 与温暖不吵闹的器乐后摇），给出具体曲目名与专辑出处'
  },
  {
    id: 'music-frisson-chills',
    theme: 'music',
    emoji: '⚡',
    shortTitle: '颅内战栗史诗声场',
    title: '体验一次“鸡皮疙瘩（Frisson）”多巴胺冲顶：闭眼精听巨幅渐强神曲',
    circuit: '腹侧纹状体 · 音乐战栗内源多巴胺',
    actionDetail:
      '当你感觉整个人麻木无聊时，戴上双耳耳机调高一格音量，关灯或闭眼，完整不快进地听完一首拥有史诗级动态渐强（Crescendo）的作品：推荐 Hans Zimmer《Cornfield Chase》（星际穿越）、Sigur Rós《Hoppípolla》或 Max Richter《On the Nature of Daylight》，捕捉脊背发麻的瞬间。',
    microStep:
      '插上耳机搜《Cornfield Chase》，只要求自己前 2 分 06 秒绝不切歌、不看屏幕。',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid', 'high'],
      lowEnergyFriendly: true,
      space: 'any',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 23,
    paper: {
      authors: 'Salimpoor et al.',
      year: 2011,
      journal: 'Nature Neuroscience',
      title: 'Anatomically distinct dopamine release during anticipation and experience of peak emotion to music',
      summary:
        '麦吉尔大学利用 PET 与 fMRI 脑成像揭示：音乐铺垫悬念至高潮释放引发「音乐战栗/鸡皮疙瘩（Frisson）」时，大脑尾状核与伏隔核会真实分泌内源性多巴胺，直接点亮深层快感回路。',
      url: 'https://doi.org/10.1038/nn.2726'
    },
    searchTool: '音乐 App',
    searchKeywords: 'Hans Zimmer Cornfield Chase / Sigur Rós Hoppípolla',
    promptTopic:
      '推荐 6 首最容易触发心理学上「音乐战栗/鸡皮疙瘩（Musical Frisson）」的史诗渐强曲目（涵盖电影配乐、后摇与交响电子），并告诉我每首歌大概在几分几秒迎来高潮爆发点'
  },
  {
    id: 'music-bossa-cafe',
    theme: 'music',
    emoji: '☕',
    shortTitle: '1960s巴西Bossa爵士',
    title: '外放 1964 经典巴西 Bossa Nova 专辑，把房间一秒变成里约海风咖啡馆',
    circuit: '副交感舒张 · 神经化学松弛效应',
    actionDetail:
      '嫌房间死气沉沉又懒得出门？直接搜爵士史上最松弛的传奇专辑——Stan Getz & João Gilberto《Getz/Gilberto》（从第一首《The Girl from Ipanema》开始外放），用手机音箱或蓝牙音响公放出来，给自己倒杯冰水或热茶，瞬间拥有慵懒午后度假氛围。',
    microStep:
      '打开音乐软件搜「The Girl from Ipanema Getz」，点开外放，不用戴耳机。',
    tags: {
      time: ['medium', 'long', 'short'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'indoor',
      budget: 'free',
      wildness: 1
    },
    baseWeight: 21,
    paper: {
      authors: 'Chanda & Levitin',
      year: 2013,
      journal: 'Trends in Cognitive Sciences',
      title: 'The neurochemistry of music',
      summary:
        '音乐神经化学综述指出：舒缓摇摆节拍的原声音乐能显著下调下丘脑—垂体—肾上腺（HPA）轴应激反应，降低皮质醇并提升免疫球蛋白 A（SIgA），营造安全松弛的微环境。',
      url: 'https://doi.org/10.1016/j.tics.2013.02.007'
    },
    searchTool: '音乐 App',
    searchKeywords: 'Getz/Gilberto 专辑 / The Girl from Ipanema / 小野丽莎',
    promptTopic:
      '推荐 5 张像《Getz/Gilberto》一样适合宅家外放、一秒把卧室变成阳光街角咖啡馆的经典 Bossa Nova 或 Cool Jazz 专辑，并用一句话形容每张专辑的画面感'
  },
  {
    id: 'music-livehouse-vinyl',
    theme: 'music',
    emoji: '🎷',
    shortTitle: '盲淘黑胶店/小现场',
    title: '高德搜附近的黑胶唱片店/爵士吧/Livehouse，去听一次真实的空气震动',
    circuit: '杏仁核实时夹带 · 现场声场同步',
    actionDetail:
      '跳出手机小喇叭！打开高德地图或「秀动 App」搜附近的独立黑胶唱片行、小爵士吧或今晚几十块钱的本地乐队小现场。去唱片店挑一张“完全不认识乐队但封面超酷”的唱片试听，或站在现场感受贝斯低频穿透胸腔的真实震感。',
    microStep:
      '先在高德地图搜「黑胶唱片」或「爵士吧」，看看同城原来藏着哪些有意思的音乐角落。',
    tags: {
      time: ['long', 'medium'],
      energy: ['mid', 'high'],
      lowEnergyFriendly: false,
      space: 'outdoor',
      budget: 'coffee',
      wildness: 3
    },
    baseWeight: 22,
    paper: {
      authors: 'Trost et al.',
      year: 2024,
      journal: 'Proceedings of the National Academy of Sciences (PNAS)',
      title: 'Live music stimulates the affective brain and emotionally entrains listeners in real time',
      summary:
        '苏黎世大学 2024 年发表于 PNAS 的脑成像研究证实：现场音乐演出相比录制音频能显著激发更强烈、更持久的杏仁核与听觉情绪网络动态耦合，带来不可替代的真实生命连接感。',
      url: 'https://doi.org/10.1073/pnas.2316306121'
    },
    searchTool: '高德地图 / 秀动 App / 大众点评',
    searchKeywords: '黑胶唱片店 音像店 爵士吧 Livehouse 附近',
    promptTopic:
      '我准备第一次一个人去逛独立黑胶唱片店或小型爵士吧/Livehouse，给我一份不怯场的新手体验指南（包括怎么试听、怎么挑不踩雷的冷门场次以及点单礼仪）'
  },
  {
    id: 'music-exotic-blindbox',
    theme: 'music',
    emoji: '🌍',
    shortTitle: '异域陌生语种音乐盲盒',
    title: '打破算法茧房：连听 3 首完全听不懂歌词的跨大洲奇幻律动',
    circuit: '预测编码惊喜 · 倒U型审美奖赏',
    actionDetail:
      '流媒体算法每天都在喂你相似的歌！现在主动做一次听觉越狱，任选下面一种奇特异域流派听 3 首：① 撒哈拉沙漠图阿雷格游牧布鲁斯（Tinariwen《Sastanàqqàm》）；② 土耳其 70 年代安纳托利亚迷幻放克（Altın Gün《Goca Dünya》）；③ 古巴哈瓦那老爷爷俱乐部（Buena Vista Social Club《Chan Chan》）。',
    microStep:
      '直接复制「Buena Vista Social Club Chan Chan」去音乐软件搜出来点播放，感受第一声木吉他响起的异国阳光。',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid', 'high'],
      lowEnergyFriendly: true,
      space: 'any',
      budget: 'free',
      wildness: 3
    },
    baseWeight: 24,
    paper: {
      authors: 'Gold et al.',
      year: 2019,
      journal: 'The Journal of Neuroscience',
      title: 'Predictability and Uncertainty in the Pleasure of Music: A Reward for Learning?',
      summary:
        '神经美学研究揭示大脑对音乐的愉悦度遵循「预测误差倒U型曲线」：当音乐既有可捕捉的节奏骨架、又打破熟悉的文化套路带来新奇预测误差时，大脑的学习奖赏信号最强烈。',
      url: 'https://doi.org/10.1523/jneurosci.0428-19.2019'
    },
    searchTool: '音乐 App',
    searchKeywords: 'Tinariwen Sastanàqqàm / Altın Gün Goca Dünya / Chan Chan',
    promptTopic:
      '带我跳出华语和欧美流行算法茧房，给我推荐 5 个极具特色的世界音乐冷门流派（如沙漠布鲁斯、非洲节拍 Afrobeat、安纳托利亚迷幻摇滚等），每个流派给 2 首最抓耳的入门代表作'
  },
  {
    id: 'music-walking-soundtrack',
    theme: 'music',
    emoji: '🎬',
    shortTitle: '电影主角出门原声带',
    title: '戴耳机出门快走 20 分钟，给自己配一套《白日梦想家》电影主角原声带',
    circuit: '步频节律同步 · 叙事主体感提升',
    actionDetail:
      '戴上耳机（户外开启通透模式注意车辆）推门走上街，播放极具公路大片推进感的独立摇滚歌单：首推 José González《Step Out》（白日梦想家插曲）、M83《Midnight City》、David Bowie《Heroes》或落日飞车《My Jinji》，把迎面走过的街景当成你主演电影的开场长镜头！',
    microStep:
      '先站在窗边或玄关穿上鞋，点开《Step Out》，等副歌鼓点冲出来的那一秒推门下楼。',
    tags: {
      time: ['short', 'medium'],
      energy: ['mid', 'high'],
      lowEnergyFriendly: false,
      space: 'outdoor',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 23,
    paper: {
      authors: 'Fritz et al.',
      year: 2013,
      journal: 'Proceedings of the National Academy of Sciences (PNAS)',
      title: 'Musical agency reduces perceived exertion during strenuous physical performance',
      summary:
        'PNAS 实验研究发现，富有律动推进感与主动参与感的音乐能显著降低身体活动时的主观疲劳感知（RPE），并通过内啡肽与情绪投射让普通步行变成高愉悦体验。',
      url: 'https://doi.org/10.1073/pnas.1217252110'
    },
    searchTool: '音乐 App',
    searchKeywords: 'José González Step Out / M83 Midnight City / 白日梦想家原声带',
    promptTopic:
      '我要戴着耳机在城市街头散步/快走 25 分钟，帮我编排一份“一秒变成公路电影主角”的高画面感歌单（8首歌，按起承转合排序，包含《白日梦想家》那种开阔振奋的气质）'
  },
  {
    id: 'music-reminiscence-bump',
    theme: 'music',
    emoji: '📼',
    shortTitle: '16岁青春记忆金曲胶囊',
    title: '精准回溯你「14~19岁」那几年的单曲循环，激活大脑怀旧连续性回路',
    circuit: '音乐记忆隆起 · 自我连续性修复',
    actionDetail:
      '心算一下你 15~18 岁对应的是哪一年（比如 2015 或 2018 年），去音乐软件搜「XXXX年 年度金曲」或翻到你歌单最底部的老歌，挑 3 首当年在晚自习/放学路上听过无数遍、但最近两年没碰过的歌认真听完，找回那个还没被焦虑淹没的自己。',
    microStep:
      '在音乐软件搜索框输入你读高中那年的年份 +「热歌榜」，随便点开第一首眼熟的歌。',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'any',
      budget: 'free',
      wildness: 1
    },
    baseWeight: 21,
    paper: {
      authors: 'Jakubowski et al.',
      year: 2020,
      journal: 'Music & Science',
      title: 'A Cross-Sectional Study of Reminiscence Bumps for Music-Related Memories in Adulthood',
      summary:
        '跨年龄段实证研究表明：人类对 14~20 岁青春期听过的音乐拥有极强的「自传体记忆隆起（Reminiscence Bump）」，适度唤起音乐怀旧能显著增强自我连续性（Self-Continuity）与社会归属感，抵御当下的迷茫空虚。',
      url: 'https://doi.org/10.1177/2059204320965058'
    },
    searchTool: '音乐 App',
    searchKeywords: '2014-2019 青春怀旧金曲榜 / 高中时代单曲循环',
    promptTopic:
      '帮我盘点一份能瞬间唤醒青春记忆的经典时代金曲线索清单（请先问我或按 00后/95后 青春期大约 2012-2019 年的华语与欧美校园耳机神曲各列 6 首），带我做一次温暖的音乐考古'
  },
  {
    id: 'music-plantasia-1976',
    theme: 'music',
    emoji: '🪴',
    shortTitle: '1976写给植物听的合成器',
    title: '脑洞冷门神专：播放 1976 年专门写给绿植听的《Plantasia》晒太阳发呆',
    circuit: '默认模式网络 · 积极走神孵化',
    actionDetail:
      '音乐史上有一张极其可爱又脑洞大开的传奇专辑：1976 年电子乐先驱 Mort Garson 用早期 Moog 合成器专门写给室内植物生长听的《Mother Earth\'s Plantasia》（当年买盆栽才送这张黑胶！）。搜出来点开第一首《Plantasia》，听着像露珠和阳光泡泡一样的复古电子音色，顺手给桌上的绿植浇口水或瘫着神游 15 分钟。',
    microStep:
      '去音乐 App 或 B 站搜「Mother Earth\'s Plantasia」，听前 60 秒超治愈的复古合成器泡泡音。',
    tags: {
      time: ['short', 'medium'],
      energy: ['low', 'mid'],
      lowEnergyFriendly: true,
      space: 'indoor',
      budget: 'free',
      wildness: 3
    },
    baseWeight: 24,
    paper: {
      authors: 'Taruffi et al.',
      year: 2017,
      journal: 'Scientific Reports',
      title: 'Effects of Sad and Happy Music on Mind-Wandering and the Default Mode Network',
      summary:
        '柏林自由大学 fMRI 研究显示，温和、低侵入性的器乐声景能良性调节大脑默认模式网络（DMN），引导产生富有想象力与自我滋养价值的「积极走神（Positive Mind-Wandering）」。',
      url: 'https://doi.org/10.1038/s41598-017-14849-0'
    },
    searchTool: '音乐 App / B站',
    searchKeywords: 'Mort Garson Mother Earth\'s Plantasia',
    promptTopic:
      '我很喜欢 Mort Garson 1976 年《Mother Earth\'s Plantasia》这种脑洞奇特、温暖复古又治愈的冷门概念专辑，请再给我推荐 5 张音乐史上背景故事超有趣、听感奇妙的冷门宝藏专辑'
  },
  {
    id: 'music-catharsis-rock',
    theme: 'music',
    emoji: '🎸',
    shortTitle: '高燃摇滚合法排空憋闷',
    title: '心里憋闷别硬装平静：用 2 首高能量摇滚/朋克完成“合法怒气转换”',
    circuit: '情绪安全宣泄 · 唤醒回落稳态',
    actionDetail:
      '如果心里堵着一股莫名的烦躁或委屈，听轻音乐只会让你更烦！关好房门戴上耳机，放 2 首高能量另类摇滚/后朋克（推荐：万能青年旅店《杀死那个石家庄人》后半段小号轰鸣、新裤子《你要跳舞吗》、Muse《Knights of Cydonia》或 Linkin Park《Numb》），允许自己跟着空气打鼓或无声嘶吼 8 分钟把浊气彻底排空。',
    microStep:
      '搜出《你要跳舞吗》或《Numb》，直接拖到副歌最炸的那一段听 1 分钟。',
    tags: {
      time: ['short'],
      energy: ['mid', 'high', 'low'],
      lowEnergyFriendly: false,
      space: 'indoor',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 20,
    paper: {
      authors: 'Sharman & Dingle',
      year: 2015,
      journal: 'Frontiers in Human Neuroscience',
      title: 'Extreme Metal Music and Anger Processing',
      summary:
        '昆士兰大学对照实验打破了“激烈音乐让人更暴躁”的误区：受试者在烦躁状态下聆听自选的高能量摇滚/金属乐后，不仅没有增加攻击性，反而心率平稳回落、敌意显著下降、活力与积极情绪显著回升。',
      url: 'https://doi.org/10.3389/fnhum.2015.00272'
    },
    searchTool: '音乐 App',
    searchKeywords: '万能青年旅店 杀死那个石家庄人 / Muse Knights of Cydonia / 新裤子',
    promptTopic:
      '我现在心里有点莫名烦躁憋闷，不想听软绵绵的催眠曲，请参考音乐心理学的安全情绪宣泄机制，给我推荐 6 首前奏克制铺垫、后半段爆发力极强超解气的摇滚或独立乐队神曲'
  },
  {
    id: 'music-ambient-eno',
    theme: 'music',
    emoji: '☁️',
    shortTitle: '极简环境乐脑雾冲洗',
    title: '闭眼躺平 12 分钟：用 Brian Eno《机场音乐》慢周期钢琴冲刷过载大脑',
    circuit: '心血管呼吸同步 · 心率变异性HRV提升',
    actionDetail:
      '刷太多短视频导致脑雾沉重时，平躺或靠在椅背上，播放环境音乐鼻祖 Brian Eno 1978 年的传世名作《Ambient 1: Music for Airports》（点开第一轨《1/1》）。不要去寻找副歌，让每隔几秒才缓缓落下的极简钢琴延音带着你的呼吸自然变慢。',
    microStep:
      '搜「Brian Eno Music for Airports 1/1」点开播放，把手机屏幕朝下扣在胸口或桌面上闭眼听 10 次呼吸。',
    tags: {
      time: ['short', 'medium'],
      energy: ['low'],
      lowEnergyFriendly: true,
      space: 'indoor',
      budget: 'free',
      wildness: 2
    },
    baseWeight: 22,
    paper: {
      authors: 'Bernardi, Porta & Sleight',
      year: 2006,
      journal: 'Heart',
      title: 'Cardiovascular, cerebrovascular, and respiratory changes induced by different types of music in musicians and non-musicians: the importance of silence',
      summary:
        '发表于医学期刊《Heart》的生理学实验发现：慢速乐句与留白（约合每分钟 6 次慢呼吸周期）的极简/古典器乐能诱导心血管、脑血流与呼吸节律产生共振同步，显著提升副交感张力与心率变异性（HRV）。',
      url: 'https://doi.org/10.1136/hrt.2005.064600'
    },
    searchTool: '音乐 App',
    searchKeywords: 'Brian Eno Music for Airports 1/1',
    promptTopic:
      '我最近信息过载大脑很累，想体验像 Brian Eno《Music for Airports》这样极简、留白、能降低心率冲刷脑雾的环境音乐（Ambient Music），请给我推荐 5 张大师级代表作与最佳聆听姿势'
  }
];
