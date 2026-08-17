/** 站点内容 —— 整理自实验室建设情况总结报告（2025.02）、2025 年度运行总结报告，以及旧站公开资料。 */

export const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`

export const SITE = {
  name: "云南省大湄公河次区域气象灾害与气候资源重点实验室",
  shortName: "云南省大湄公河次区域气象灾害与气候资源重点实验室",
  enName:
    "Yunnan Key Laboratory of Meteorological Disasters and Climate Resources in the Greater Mekong Subregion",
  enShort: "MetMek",
  host: "云南大学",
  coBuild: ["云南大学（依托单位）", "云南省气候中心", "成都信息工程大学"],
  address: "云南省昆明市呈贡区呈贡大学城 · 云南大学地球科学学院",
  postcode: "650500",
};

export const FRIENDLY_LINKS = {
  coBuild: [
    { name: "云南大学", href: "https://www.ynu.edu.cn" },
    { name: "云南省气候中心", href: "http://yn.cma.gov.cn/bmgk_137/zsjg/" },
    { name: "成都信息工程大学", href: "https://www.cuit.edu.cn" },
  ],
  partners: [
    { name: "中国气象局", href: "https://www.cma.gov.cn" },
    { name: "云南省气象局", href: "http://yn.cma.gov.cn/" },
    { name: "南京信息工程大学", href: "https://www.nuist.edu.cn" },
    { name: "中国气象科学研究院", href: "https://www.camscma.cn" },
    { name: "中国科学院大气物理研究所", href: "http://www.iap.ac.cn" },
  ],
};

export const NAV = [
  { id: "home", label: "首页", en: "Home" },
  { id: "research", label: "研究方向", en: "Research" },
  { id: "team", label: "科研团队", en: "Team" },
  { id: "organization", label: "组织框架", en: "Structure" },
  { id: "achievements", label: "科研成果", en: "Achievements" },
  { id: "service", label: "社会服务", en: "Service" },
  { id: "news", label: "学术动态", en: "News" },
];

export const MISSION = {
  statement: "筑牢西南气象灾害防线，探究高原气候变化规律。",
  body: "实验室于 2023 年获批筹建，2025 年通过建设期验收并转入长期建设。以服务国家「一带一路」倡议与云南省战略定位为目标，依托云南大学，联合云南省气候中心、成都信息工程大学，立足云南、辐射大湄公河次区域，围绕气候动力学、气候资源与气象灾害防灾减灾开展综合研究。",
  detail:
    "面向气象防灾减灾、生态安全与清洁能源等重大需求，实验室整合共建单位科研团队与平台设备优势，坚持教育科技人才一体推进，着力建设与国家赋予云南战略定位相匹配的大气科学研究中心与人才培养基地。",
};

export const HERO_STATS = [
  { value: "2023", label: "获批筹建", note: "云南省科技厅" },
  { value: "2025", label: "通过建设期验收", note: "转入长期建设" },
  { value: "65", label: "项目组主要成员", note: "三家单位共建" },
  { value: "80+", label: "标注论文", note: "总影响因子超 320" },
];

export const INTROS = {
  research:
    "学术委员会确认三大方向：灾害性天气与气候动力学、气候资源开发与利用、气象灾害与防灾减灾，系统支撑区域气候安全与绿色发展。",
  team: "项目组主要成员 65 人：高级职称 46 人、中级 19 人；云南大学 31 人、云南省气候中心 21 人、成都信息工程大学 13 人。",
  organization:
    "实行实验室主任负责制，建立主任—学术委员会—管理委员会三级治理，三家单位共建共管。学术委员会主任委员 1 人、副主任委员 5 人、委员 14 人（含院士 3 人）。",
  achievements:
    "建设期内在包括 Nature Geoscience 在内的高质量国际期刊发表论文 80 余篇，总影响因子超过 320；新增科研项目 41 项、经费 4500 余万元；1 项成果入选 2024 中国气候研究重大进展。",
  service:
    "实验室参与研发并投入业务运行的快速同化、气候综合服务、农业气象与次季节预测等系统，并将科研成果转化为防灾减灾与区域发展的现实应用。",
  news: "建设进展、业务培训、学术会议与开放交流，依据实验室建设总结报告、年度运行总结及云南大学新闻网相关报道整理。",
};

export interface Direction {
  num: string;
  title: string;
  en: string;
  desc: string;
  topics: string[];
}

export const DIRECTIONS: Direction[] = [
  {
    num: "01",
    title: "灾害性天气、气候动力学",
    en: "Disastrous Weather & Climate Dynamics",
    desc: "研究灾害性天气精细化结构、气候异常机理、东亚与印度夏季风相互作用，以及海温、积雪、海冰等外源强迫的协同影响。",
    topics: ["高精度资料集与极端事件库", "地形—下垫面—环流耦合机理", "季风与海洋、积雪、海冰强迫"],
  },
  {
    num: "02",
    title: "气候资源开发与利用",
    en: "Climate Resource Development & Utilization",
    desc: "评估风能、太阳能资源与高原特色农业气候资源，结合降尺度与 GIS 识别开发潜力，支撑清洁能源与产业布局。",
    topics: ["风光资源时空变化与成因", "降尺度与 GIS 开发潜力评价", "特色作物气候适宜性区划"],
  },
  {
    num: "03",
    title: "气象灾害与防灾减灾",
    en: "Meteorological Disasters & Disaster Prevention",
    desc: "研发低纬高原区域海气耦合模式与监测预警技术，融合释用与机器学习，服务山地防灾减灾与「1262」精细化预报。",
    topics: ["低纬高原区域海气耦合模式", "灾害预测预警业务平台", "山地水循环与地质灾害预警"],
  },
];

export interface Member {
  name: string;
  role: string;
  title: string;
  note: string;
  org: string;
  profileUrl?: string;
}

export const LEADERS: Member[] = [
  {
    name: "杨若文",
    role: "实验室主任",
    title: "教授 · 博士生导师",
    note: "教育部「长江学者」特聘教授，云南省「云岭学者」「杰青」；中国气象局横断山区灾害性天气研究中心学术委员会委员。",
    org: "云南大学",
    profileUrl: assetUrl("yrw/index.html"),
  },
  {
    name: "李蒙",
    role: "实验室副主任",
    title: "正研级高级工程师",
    note: "中国气象局气象高层次科技创新人才计划首席气象专家，实验室学术委员会委员。",
    org: "云南省气候中心",
  },
  {
    name: "王会军",
    role: "学术委员会主任",
    title: "中国科学院院士 · 教授",
    note: "首届学术委员会主任委员。2023 年 7 月为重点实验室揭牌，指导实验室建设方向。",
    org: "学术委员会",
  },
];

export const PILLARS: Member[] = [
  { name: "曹杰", role: "学术委员会委员", title: "教授", note: "项目组主要成员", org: "云南大学" },
  { name: "陈文", role: "学术委员会副主任委员", title: "教授", note: "项目组主要成员", org: "云南大学" },
  { name: "赵勇", role: "学术骨干", title: "教授", note: "项目组主要成员", org: "成都信息工程大学" },
  { name: "袁俊鹏", role: "学术骨干", title: "教授", note: "项目组主要成员", org: "云南大学" },
  { name: "华维", role: "学术骨干", title: "教授", note: "项目组主要成员", org: "成都信息工程大学" },
  { name: "尤卫红", role: "学术骨干", title: "教授", note: "项目组主要成员", org: "云南大学" },
  { name: "黄玮", role: "学术骨干", title: "教授级高级工程师", note: "项目组主要成员", org: "云南省气候中心" },
  { name: "胡雪琼", role: "学术骨干", title: "教授级高级工程师", note: "项目组主要成员", org: "云南省气候中心" },
  { name: "王鹏云", role: "学术骨干", title: "教授级高级工程师", note: "项目组主要成员", org: "云南省气候中心" },
];

export interface TeamDirectoryMember {
  name: string;
  title: string;
  unit: "云南大学" | "云南省气候中心" | "成都信息工程大学";
  email: string;
  profileUrl?: string;
}

export const TEAM_MEMBERS: TeamDirectoryMember[] = [
  { name: "杨若文", title: "教授", unit: "云南大学", email: "yangruowen@ynu.edu.cn", profileUrl: assetUrl("yrw/index.html") },
  { name: "曹杰", title: "教授", unit: "云南大学", email: "caoj@ynu.edu.cn" },
  { name: "李蒙", title: "教授级高级工程师", unit: "云南省气候中心", email: "limeng5945@sina.com" },
  { name: "赵勇", title: "教授", unit: "成都信息工程大学", email: "zhaoy608@cuit.edu.cn" },
  { name: "陈文", title: "教授", unit: "云南大学", email: "chenw@mail.iap.ac.cn" },
  { name: "黄玮", title: "教授级高级工程师", unit: "云南省气候中心", email: "hweimao12@163.com" },
  { name: "袁俊鹏", title: "教授", unit: "云南大学", email: "jpyuan@ynu.edu.cn" },
  { name: "胡雪琼", title: "教授级高级工程师", unit: "云南省气候中心", email: "435221713@qq.com" },
  { name: "华维", title: "教授", unit: "成都信息工程大学", email: "huawei@cuit.edu.cn" },
  { name: "尤卫红", title: "教授", unit: "云南大学", email: "youwh@sina.com" },
  { name: "王鹏云", title: "教授级高级工程师", unit: "云南省气候中心", email: "157430258@qq.com" },
  { name: "朱勇", title: "教授级高级工程师", unit: "云南省气候中心", email: "Windzy78@163.com" },
  { name: "杨启东", title: "副教授", unit: "云南大学", email: "yangqd@ynu.edu.cn" },
  { name: "苏秦", title: "副教授", unit: "云南大学", email: "suqin@ynu.edu.cn" },
  { name: "杨亚力", title: "副教授", unit: "云南大学", email: "ylyang@ynu.edu.cn" },
  { name: "蔡磊", title: "副教授", unit: "云南大学", email: "lcai@ynu.edu.cn" },
  { name: "桂术", title: "副教授", unit: "云南大学", email: "guishu@ynu.edu.cn" },
  { name: "赵荻", title: "副教授", unit: "云南大学", email: "dzhao@ynu.edu.cn" },
  { name: "陈兵", title: "副教授", unit: "云南大学", email: "chenbing@ynu.edu.cn" },
  { name: "冯涛", title: "副教授", unit: "云南大学", email: "taofeng@ynu.edu.cn" },
  { name: "査进林", title: "副教授", unit: "云南大学", email: "zhajl@ynu.edu.cn" },
  { name: "李璠", title: "高级工程师", unit: "云南大学", email: "lifan@ynu.edu.cn" },
  { name: "赵恺辉", title: "副教授", unit: "云南大学", email: "khzhao@ynu.edu.cn" },
  { name: "张静唯", title: "副教授", unit: "云南大学", email: "jwzhang@ynu.edu.cn" },
  { name: "刘光鑫", title: "副教授", unit: "云南大学", email: "njuliuguangxin@gmail.com" },
  { name: "常有礼", title: "副教授", unit: "云南大学", email: "ylchang@ynu.edu.cn" },
  { name: "金莉莉", title: "副教授", unit: "云南大学", email: "jinlili1984@126.com" },
  { name: "王颢樾", title: "副教授", unit: "云南大学", email: "wanghaoyue22@ynu.edu.cn" },
  { name: "杨鹏武", title: "高级工程师", unit: "云南省气候中心", email: "yndxy0111@126.com" },
  { name: "周建琴", title: "高级工程师", unit: "云南省气候中心", email: "24095528@qq.com" },
  { name: "范立张", title: "高级工程师", unit: "云南省气候中心", email: "ynccwind@163.com" },
  { name: "鲁韦坤", title: "高级工程师", unit: "云南省气候中心", email: "luweikun@hotmail.com" },
  { name: "张明达", title: "高级工程师", unit: "云南省气候中心", email: "rockerdada@163.com" },
  { name: "徐虹", title: "高级工程师", unit: "云南省气候中心", email: "Hongxu.yn@126.com" },
  { name: "张茂松", title: "高级工程师", unit: "云南省气候中心", email: "YNZMS@163.com" },
  { name: "杨晓鹏", title: "高级工程师", unit: "云南省气候中心", email: "16593180@qq.com" },
  { name: "金燕", title: "高级工程师", unit: "云南省气候中心", email: "apple_jjyy25@163.com" },
  { name: "张加云", title: "高级工程师", unit: "云南省气候中心", email: "36913878@qq.com" },
  { name: "吉文娟", title: "高级工程师", unit: "云南省气候中心", email: "153177628@qq.com" },
  { name: "林志强", title: "高级工程师", unit: "成都信息工程大学", email: "linzq@cuit.edu.cn" },
  { name: "李金建", title: "高级工程师", unit: "成都信息工程大学", email: "ljj@cuit.edu.cn" },
  { name: "葛非", title: "副教授", unit: "成都信息工程大学", email: "figo@cuit.edu.cn" },
  { name: "李扬", title: "副教授", unit: "成都信息工程大学", email: "liyang0711@cuit.edu.cn" },
  { name: "郑佳锋", title: "副教授", unit: "成都信息工程大学", email: "zjf1988@cuit.edu.cn" },
  { name: "周欣", title: "副教授", unit: "成都信息工程大学", email: "zhouxin18@cuit.edu.cn" },
  { name: "陈樟", title: "副教授", unit: "成都信息工程大学", email: "chenzhang@cuit.edu.cn" },
  { name: "杨宇", title: "讲师", unit: "云南大学", email: "yangyu@mail.ynu.edu.cn" },
  { name: "樊雯璇", title: "讲师", unit: "云南大学", email: "fanwenxuan@ynu.edu" },
  { name: "张晓", title: "工程师", unit: "云南大学", email: "zhangxiao@lasg.iap.ac.cn" },
  { name: "李粤华", title: "讲师", unit: "云南大学", email: "yuehuali@ynu.edu.cn" },
  { name: "赵靖川", title: "讲师", unit: "云南大学", email: "zhaojc@ynu.edu.cn" },
  { name: "夏兰", title: "讲师", unit: "云南大学", email: "lanxia@ynu.edu.cn" },
  { name: "郭漪然", title: "讲师", unit: "云南大学", email: "guoyiran@ynu.edu.cn" },
  { name: "严欣", title: "讲师", unit: "云南大学", email: "yanx36@ynu.edu.cn" },
  { name: "鲁崇明", title: "讲师", unit: "云南大学", email: "luchongming@ynu.edu.cn" },
  { name: "孙珊珊", title: "讲师", unit: "云南大学", email: "suns@ynu.edu.cn" },
  { name: "程晋昕", title: "工程师", unit: "云南省气候中心", email: "chjxnuist@163.com" },
  { name: "李蕊", title: "工程师", unit: "云南省气候中心", email: "liruiyncc@163.com" },
  { name: "何雨岑", title: "工程师", unit: "云南省气候中心", email: "xiaoqinzi_hyq@126.com" },
  { name: "罗蒙", title: "工程师", unit: "云南省气候中心", email: "mrluolang@126.com" },
  { name: "马思源", title: "工程师", unit: "云南省气候中心", email: "masiyuan_c@163.com" },
  { name: "张少波", title: "讲师", unit: "成都信息工程大学", email: "zsb@cuit.edu.cn" },
  { name: "吴小飞", title: "讲师", unit: "成都信息工程大学", email: "wuxf@cuit.edu.cn" },
  { name: "胡芩", title: "讲师", unit: "成都信息工程大学", email: "hq@cuit.edu.cn" },
  { name: "陈杨瑞雪", title: "讲师", unit: "成都信息工程大学", email: "ruixue@cuit.edu.cn" },
];

export const TEAM_UNITS = ["全部", "云南大学", "云南省气候中心", "成都信息工程大学"] as const;

export const TEAM_FACTS = [
  { value: "65", unit: "人", label: "项目组主要成员" },
  { value: "46", unit: "人", label: "高级职称" },
  { value: "19", unit: "人", label: "中级职称" },
  { value: "3", unit: "家", label: "共建单位" },
];

export interface CommitteeMember {
  name: string;
  title: string;
  role: "主任委员" | "副主任委员" | "委员";
}

export const ACADEMIC_COMMITTEE: CommitteeMember[] = [
  { name: "王会军", title: "中国科学院院士，教授", role: "主任委员" },
  { name: "戴永久", title: "中国科学院院士，教授", role: "副主任委员" },
  { name: "黄建平", title: "中国科学院院士，教授", role: "副主任委员" },
  { name: "胡永云", title: "教授", role: "副主任委员" },
  { name: "杨修群", title: "教授", role: "副主任委员" },
  { name: "陈文", title: "教授", role: "副主任委员" },
  { name: "费建芳", title: "教授", role: "委员" },
  { name: "罗勇", title: "教授", role: "委员" },
  { name: "温之平", title: "教授", role: "委员" },
  { name: "孙建奇", title: "研究员", role: "委员" },
  { name: "段晚锁", title: "研究员", role: "委员" },
  { name: "曹杰", title: "教授", role: "委员" },
  { name: "张宇", title: "教授", role: "委员" },
  { name: "王林", title: "研究员", role: "委员" },
  { name: "田立德", title: "研究员", role: "委员" },
  { name: "贾晓静", title: "教授", role: "委员" },
  { name: "孟宪红", title: "研究员", role: "委员" },
  { name: "李蒙", title: "正研级高工", role: "委员" },
  { name: "郑小童", title: "教授", role: "委员" },
  { name: "胡斯乐图", title: "研究员", role: "委员" },
];

export const ORG_CHART = {
  top: { name: "学术委员会", note: "主任委员：王会军 院士" },
  mid: { name: "实验室主任 · 副主任", note: "主任：杨若文 教授 / 副主任：李蒙 正研级高工" },
  rooms: [
    { name: "灾害性天气与气候动力学", note: "方向 01" },
    { name: "气候资源开发与利用", note: "方向 02" },
    { name: "气象灾害与防灾减灾", note: "方向 03" },
  ],
  office: { name: "综合办公室", note: "开放课题 · 对外合作 · 日常运行" },
  base: ["云南大学（依托单位）", "云南省气候中心（共建）", "成都信息工程大学（共建）"],
};

export const HIGHLIGHTS = [
  {
    tag: "Nature Geoscience · 2024",
    title: "内部气候变率放大了近期蒙古高原的显著增暖",
    desc: "Cai Q., Chen W. 等 · 建设期 Nature 系列代表性成果",
    href: "https://doi.org/10.1038/s41561-024-01377-6",
  },
  {
    tag: "npj Climate and Atmospheric Science · 2024",
    title: "增暖气候背景下北太平洋涛动对 ENSO 发展影响的增强",
    desc: "Chen S., Chen W., Xie S.-P. 等 · 海气相互作用与 ENSO",
    href: "https://doi.org/10.1038/s41612-024-00615-3",
  },
  {
    tag: "npj Climate and Atmospheric Science · 2024",
    title: "气候变化下雨林加速退化对热带碳汇的改变",
    desc: "Nath D., Nath R., Chen W. · 生态系统响应与碳循环",
    href: "https://doi.org/10.1038/s41612-024-00793-0",
  },
  {
    tag: "Environmental Research Letters · 2024",
    title: "2022—2023 年中国西南持续性极端干旱的归因分析",
    desc: "Ma T., Chen W., Cai Q. 等 · 极端干旱成因与归因",
    href: "https://doi.org/10.1088/1748-9326/ad8171",
  },
  {
    tag: "Geophysical Research Letters · 2024",
    title: "重新审视太平洋—日本型与印度夏季风降水的联系",
    desc: "Hu P., Chen W., Yang R. 等 · 中科院一区 · 季风系统相互作用",
    href: "https://doi.org/10.1029/2023GL106982",
  },
  {
    tag: "Climate Dynamics · 2025",
    title: "东南亚低纬高原雨季开始期的客观定义及其与春旱的关系",
    desc: "Wang J., Hu P., Chen W., Yang R. 等 · 低纬高原雨季与春旱",
    href: "https://doi.org/10.1007/s00382-024-07502-w",
  },
];

export const ACHIEVE_STATS = [
  { value: 80, suffix: "+", label: "建设期标注论文" },
  { value: 41, suffix: "项", label: "新增科研项目" },
  { value: 4500, suffix: "万元", label: "新增科研经费" },
  { value: 3, suffix: "篇", label: "Nature 系列期刊" },
];

export const ACHIEVE_NOTE =
  "1 项成果入选 2024 中国气候研究重大进展；获云南省技术进步二等奖 1 项。获批气象专业博士点，博士后站升国家级；国家级一流课程 1 门、省级 2 门，全国气象教学名师 2 人。引进高层次人才 16 人。";

export const SERVICES = [
  {
    num: "S.01",
    title: "气候诊断指数进入国家与省级业务",
    desc: "团队定义西太平洋副热带高压西伸、南亚高压中心活动指数，已用于国家气候中心及云南省气象局气候诊断与监测业务，并融入云南省气候中心气候预测业务预警系统。",
    meta: "业务技术转化",
  },
  {
    num: "S.02",
    title: "区域快速同化系统服务「1262」联动",
    desc: "受云南省气象台委托建成区域快速同化（6 小时）系统并业务化运行：1 公里分辨率、12 分钟循环同化，运行于「云岭 1 号」。2024 年夏季小雨、暴雨预报评分优于国内同类系统。",
    meta: "数值预报业务",
  },
  {
    num: "S.03",
    title: "风能太阳能资源评估与绿色能源服务",
    desc: "形成全省 5 公里分辨率风光资源月预测产品并定期发布；建立光伏开发气候适宜性评价。云南中西南部约 45% 区域光伏开发气候适宜性较好。",
    meta: "气候资源开发",
  },
  {
    num: "S.04",
    title: "高原特色农业气象服务与产学研合作",
    desc: "与风电企业、普洱茶与咖啡种植基地、云南中烟等单位合作，开展烤烟、茶叶、甘蔗、橡胶、咖啡等特色作物气象监测、适宜性与灾害风险区划。",
    meta: "农业气象服务",
  },
  {
    num: "S.05",
    title: "技术培训、教学开放与资源共享",
    desc: "联合开展高分辨率数值模式培训；仪器设备与观测场、会商室面向本硕教学与科研开放，年授课 200 余人次。开放课题近 10 项，揭榜挂帅 2 项。",
    meta: "开放共享服务",
  },
  {
    num: "S.06",
    title: "面向南亚东南亚的科技合作",
    desc: "参与中国—东盟应对气候变化国家合作研讨会并作主题报告；与东南亚科研机构开展季风与极端气候灾害合作研究，服务面向南亚东南亚辐射中心与「一带一路」建设。",
    meta: "区域合作服务",
  },
];

export interface ServiceSystem {
  id: string;
  name: string;
  owner: string;
  desc: string;
  specs: string[];
  image: string;
}

export const SERVICE_SYSTEMS: ServiceSystem[] = [
  {
    id: "sys-rapid",
    name: "云南省区域快速同化（6 小时）系统",
    owner: "云南省气象台委托建设 · 业务化运行",
    desc: "融合省内雷达拼图，提供本地化高分辨率 6 小时数值预报。",
    specs: [
      "1 km 分辨率，12 分钟循环同化，「云岭 1 号」超算运行",
      "预报产品专线传输省气象局，日 4 次 36 小时预报",
    ],
    image: assetUrl("images/sys-climate-prediction.jpg"),
  },
  {
    id: "sys-climate",
    name: "云南智能化气候综合业务服务系统",
    owner: "云南省气候中心 · 业务运行",
    desc: "气候资源评估、变化影响预估及干旱、暴雨、冷害等灾害监测与风险预估。",
    specs: ["集成监测、预测、气候变化与「双碳」、灾害风险等模块", "支撑防灾减灾与应急管理预报预警业务"],
    image: assetUrl("images/sys-climate-service.jpg"),
  },
  {
    id: "sys-agri",
    name: "云南高原特色农业气象业务服务系统 V1.0",
    owner: "云南省气候中心 · 业务运行",
    desc: "网格化农业气象监测与预报，服务特色作物生育期与灾害监测。",
    specs: ["生育期、土壤湿度与气温监测预测", "水稻抽扬期低温、霜冻等灾害精细化监测"],
    image: assetUrl("images/sys-agri-service.jpg"),
  },
  {
    id: "sys-subseasonal",
    name: "次季节—季节多模式产品释用预测系统 V1.0",
    owner: "云南省气候中心 · 业务运行",
    desc: "次季节至季节尺度多模式产品集成释用，支撑短期气候预测。",
    specs: ["面向业务化短期气候预测"],
    image: assetUrl("images/sys-subseasonal.jpg"),
  },
];

export interface NewsItem {
  id: string;
  date: string;
  category: "通知公告" | "实验室动态" | "学术会议" | "学术报告";
  title: string;
  desc: string;
  paragraphs: string[];
  image?: string;
  imageCaption?: string;
}

export const NEWS: NewsItem[] = [
  {
    id: "news-model-training-2026",
    date: "2026.02",
    category: "学术报告",
    title: "云南大学主办云南区域快速同化短临天气预报系统建设项目培训研讨会",
    desc: "「云南区域快速同化短临天气预报系统建设」项目第二次常态化培训研讨会在云南大学地球科学学院召开。会议由云南大学主办，面向省内 7 家气象单位 20 余位业务骨干开展培训，推动快速同化系统在云南省短临天气预报业务中的高效应用。",
    paragraphs: [
      "近日，「云南区域快速同化短临天气预报系统建设」项目第二次常态化培训研讨会在云南大学地球科学学院召开。本次会议由云南大学主办，旨在扎实推进该天气预报系统建设项目实施，深化云南大学与各级气象单位的科研业务合作，提升云南省灾害性天气预警能力，促进大气科学学科的产学研融合发展。",
      "会上，由云南大学、中国气象局广州热带海洋气象研究所及云南省气象局多位专家学者组成的科技创新团队，对来自云南省气象台、大理州气象局、昆明市气象局、玉溪市气象局、防灾中心等 7 家单位的 20 余位科技部门负责人与一线业务预报员开展培训。",
      "会议聚焦「技术落地、业务赋能、学科发展」三大目标，围绕 2025 年度区域快速同化系统在检验评估中暴露的相关问题，从模式物理过程参数化、雷达资料同化、陆面模式参数化及模式二次优化等多个层面展开深入交流。会议重点演示了基于「云岭 1 号」超算平台进行强降水个例回报的全链条流程，并设置青年学者与研究生实操环节。",
      "与会专家详细介绍了该预报系统的技术架构、运行机制、物理过程、资料同化及陆面参数化等重点技术，以及系统在降水预报中的评估效果。该快速同化系统攻克了复杂地形下雷达资料快速同化等核心技术，有效支撑云南省「1262」精细化预报与响应联动机制，为提前 6 小时精准锁定强降水落区提供关键科技支撑。",
    ],
    image: assetUrl("images/news-model-training-2026.png"),
    imageCaption: "云南区域快速同化短临天气预报系统建设项目培训研讨会现场",
  },
  {
    id: "news-acceptance-2025",
    date: "2025",
    category: "通知公告",
    title: "实验室通过建设期验收，转入长期建设阶段",
    desc: "实验室于 2023 年获批筹建，2025 年顺利通过建设期验收，转为长期建设阶段。建设期内在组织架构、运行机制、科学研究、经济社会服务、开放共享、人才引育等方面取得阶段性进展。",
    paragraphs: [
      "云南省大湄公河次区域气象灾害与气候资源重点实验室于 2023 年获批筹建，以服务国家「一带一路」倡议和云南省「三大战略定位」建设为目标，以云南大学为依托单位，整合云南省气候中心、成都信息工程大学的科研团队与平台设备资源，围绕气候动力学、气候资源、气象灾害与防灾减灾三个层面开展综合研究。",
      "经过两年建设，实验室圆满完成任务书中的既定任务与核心建设指标：组建了以三位院士领衔的学术委员会并出台实验室管理办法；在包括 Nature Geoscience 在内的高质量国际期刊发表论文 80 余篇，总影响因子超过 320，1 项科研成果被评为 2024 中国气候研究重大进展之一；新增国家自然科学基金 19 项、省级科研项目 21 项，争取科研经费 4500 余万元。",
      "2025 年，实验室顺利通过建设期验收，转为长期建设阶段，在人才引育、平台建设与开放共享等方面继续推进。",
    ],
    image: assetUrl("images/lab-group-photo.jpg"),
    imageCaption: "实验室首届学术委员会会议与会代表合影",
  },
  {
    id: "news-tengchong-2024",
    date: "2024.12",
    category: "学术会议",
    title: "承办腾冲科学家论坛「双碳路径下气象高质量发展」分论坛",
    desc: "2024 年 12 月，实验室依托单位作为承办方之一协助承办第 3 届腾冲科学家论坛青年科学家论坛地学分论坛，云南大学大气科学系独立承办「双碳路径下气象高质量发展」分论坛。",
    paragraphs: [
      "该分论坛邀请了国内大气科学领域的资深专家和气象行业部门负责人，围绕双碳路径下气象高质量发展问题，以及如何进一步加快和优化大气科学学科建设、气象专业学位点建设与发展进行充分研讨。",
      "与会专家的意见为大气科学学科和气象专业学位点未来在双碳路径下的规划建设理清了思路，通过汲取经验、凝聚共识，为后续高质量发展奠定基础。",
    ],
    image: assetUrl("images/lab-academic-talk.jpg"),
    imageCaption: "实验室学术活动现场报告",
  },
  {
    id: "news-rapid-assimilation-2024",
    date: "2024",
    category: "实验室动态",
    title: "云南省区域快速同化系统建成并投入业务化运行",
    desc: "实验室受云南省气象台委托，联合中国气象局广东热带海洋气象研究所组建模式研发骨干团队，成功搭建云南省区域快速同化（6 小时）系统并投入业务化运行，填补了自主研发模式在本区域 6 小时模式预报的技术空白。",
    paragraphs: [
      "该系统针对云南省汛期短时强降水和地形复杂多变的特点，配合云南省雷达拼图数据，实现时间间隔为 12 分钟的高时空分辨率快速循环同化，提供空间分辨率 1 公里的多要素精细化天气预报，并每天 4 次提供时效 36 小时的预报。",
      "系统运行于云南大学先进计算中心「云岭 1 号」超级计算机，每隔 12 分钟通过网络专线向云南省气象局传输云南省及周边区域多要素气象预报数据。这使云南省及周边区域首次拥有了高时空分辨率、多气象预报要素、具备二次开发优化能力的本地化数值预报平台。",
      "在 2024 年云南省夏季降水的业务化预报中，该系统小雨和暴雨的预报评分均显著高于国内其他数值预报系统，可为地震、山地滑坡和泥石流等潜在地质灾害背景下的短时局地强降水过程提供预报支撑，服务云南「1262」精细化预报与响应联动机制。",
    ],
    image: assetUrl("images/news-rapid-assimilation.png"),
    imageCaption: "云南省区域快速同化系统降水预报业务界面",
  },
  {
    id: "news-degree-programs-2024",
    date: "2024",
    category: "通知公告",
    title: "依托单位获批气象专业博士学位授权点与国家级博士后流动站",
    desc: "实验室主要组成的云南大学大气科学学科于 2023 年获批国家级大气科学博士后科研流动站，2024 年获批气象专业博士学位授权点，教育科技人才一体化推进学科专业发展。",
    paragraphs: [
      "建设期内，实验室支撑依托单位云南大学获批首批气象学专业博士点，省级博士后流动站升级为国家级博士后流动站，大气科学专业入选省级 A 类专业，大气科学学科获批省级一流学科。",
      "人才培养方面，实验室建设期间共新进博士后 11 名，培养博士 22 名、硕士 67 名。研究生获批校级及以上科创项目 4 项，获国家奖学金 2 人次、云南省政府奖学金 5 人次，1 人获得 2024 年度中国科协青年人才托举工程博士生专项计划资助。",
    ],
  },
  {
    id: "news-asean-2023",
    date: "2023.11",
    category: "学术会议",
    title: "实验室成员在中国—东盟应对气候变化国家合作研讨会作主题报告",
    desc: "2023 年 11 月，由云南省科技厅、东盟秘书处主办，云南大学协办的中国—东盟应对气候变化国家合作研讨会在昆明召开。实验室成员应邀代表中方作题为「近几十年东亚极端干旱热点区域及其可能成因」的主题报告。",
    paragraphs: [
      "会上，实验室成员作为中方嘉宾代表出席圆桌会议，阐述了相关领域科学家对于应对气候变化所作的贡献，并就科研成果如何更好地运用于气候变化应对政策制定与其他代表进行了讨论。",
      "会后，与会代表参观了实验室大气环境观测场，实验室引进人才刘辉志教授进行了导引和讲解。",
    ],
    image: assetUrl("images/news-asean-2023.png"),
    imageCaption: "实验室成员在中国—东盟应对气候变化国家合作研讨会作主题报告",
  },
  {
    id: "news-launch-2023",
    date: "2023.07",
    category: "实验室动态",
    title: "实验室揭牌仪式暨首届学术委员会第一次会议在昆明举行",
    desc: "2023 年 7 月，云南省大湄公河次区域气象灾害与气候资源重点实验室揭牌仪式暨首届学术委员会第一次会议在昆明举行。学术委员会主任王会军院士为重点实验室揭牌。",
    paragraphs: [
      "学术委员会全体成员、重点实验室参与单位相关处室负责人及学术骨干参加会议。会上，重点实验室主任杨若文向首届学术委员会委员就实验室建设情况和规划进行了汇报。",
      "学术委员会成员肯定了实验室建设之初拟定的「大湄公河次区域灾害性天气与气候动力学」「气候资源开发与利用」「气象灾害与防灾减灾」三个研究方向及其主要研究内容，并对实验室下一步建设工作进行了指导。",
      "学术委员会主任王会军院士指出，重点实验室立足云南独特的区位优势和地理特点，研究领域特色鲜明，希望把实验室打造成我国大气科学研究的一个重要阵地，在国家大气科学学科建设、气象防灾减灾以及应对气候变化等方面做出贡献。云南省气象局副局长黄玮表示，云南省气象局及其下属云南省气候中心作为共建单位，将积极发挥优势，将实验室打造成为重要科技创新平台。",
    ],
    image: assetUrl("images/lab-plaque-2023.jpg"),
    imageCaption: "实验室揭牌仪式",
  },
  {
    id: "news-yunshan-forum",
    date: "2023",
    category: "学术报告",
    title: "「大气科学云山论坛」系列报告持续开展",
    desc: "实验室开设「大气科学云山论坛」系列报告，不定期邀请大气科学行业专家开展专题讲座和报告，讲座向全体师生开放，成为受欢迎的学术交流平台。建设期内累计开展学术交流 20 余次，邀请 50 余位国内外著名专家访问实验室。",
    paragraphs: [
      "实验室已与中国科学院大气物理研究所大气科学和地球流体力学数值模拟国家重点实验室、中国海洋大学物理海洋教育部重点实验室、南京信息工程大学气象灾害教育部重点实验室、兰州大学半干旱气候变化教育部重点实验室等国家级及省部级重点实验室开展长期密切合作交流。",
      "实验室与中国科学院大气物理研究所大气科学和地球流体力学数值模拟国家重点实验室多次联合承办国际学术会议，实验室成员也以大会特邀报告、分组报告及墙报等形式参加对方学术年会。项目组成员前往多所大学、研究机构和气象领域重要国际会议开展学术交流。",
    ],
    image: assetUrl("images/yunshan-forum-talk.jpg"),
    imageCaption: "「大气科学云山论坛」学术报告现场",
  },
];
