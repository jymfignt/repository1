export type ChoiceEffect = {
  stats?: {
    skill?: number;
    creativity?: number;
    network?: number;
    wealth?: number;
    wellbeing?: number;
    integrity?: number;
    risk?: number;
  };
  flags?: {
    hasStartup?: boolean;
    hasCorporateJob?: boolean;
    hasCreativeWork?: boolean;
    hasFamily?: boolean;
    hasMentor?: boolean;
    hasBurnout?: boolean;
    hasEthicalDilemma?: boolean;
    hasMajorFailure?: boolean;
    hasMajorSuccess?: boolean;
    hasSecretKnowledge?: boolean;
  };
};

export type Choice = { text: string; next: string; effects?: ChoiceEffect };
export type Node = { id: string; text: string; choices: Choice[]; ending?: { name: string; epilogue: string } };
export type Character = { name: string; description: string; energy: number; creativity: number };

export const character: Character = {
  name: "林淼",
  description: "刚毕业的你,既想稳定也向往自由。",
  energy: 40,
  creativity: 58
};

export const story: Node[] = [
  // 开始
  { id: "start", text: "你刚刚大学毕业,面对迷茫的未来。房间里只有一台旧电脑和一杯冷掉的咖啡。", choices: [
    { text: "打开招聘网站,投简历", next: "jobsearch1", effects: { stats: { skill: 5, network: 3, wellbeing: -2 } } },
    { text: "去咖啡馆写小说", next: "writer1", effects: { stats: { creativity: 8, wellbeing: 3, wealth: -1 }, flags: { hasCreativeWork: true } } },
    { text: "试着自己创业", next: "entrepreneur1" },
    { text: "躺着刷短视频", next: "slacker1", effects: { stats: { wellbeing: 2, creativity: -3, skill: -1 } } }
  ] },

  // 求职线
  { id: "jobsearch1", text: "你投出了几十份简历，终于收到了面试通知。", choices: [
    { text: "精心准备", next: "jobsearch2", effects: { stats: { skill: 8, wellbeing: -3 } } },
    { text: "随便应付", next: "fail1", effects: { stats: { skill: 2, wellbeing: 1 } } }
  ] },
  { id: "jobsearch2", text: "面试当天，你表现得很自信。面试官露出了赞许的笑容。", choices: [
    { text: "接受 offer", next: "career1", effects: { stats: { wealth: 10, network: 5, wellbeing: 3 }, flags: { hasCorporateJob: true } } },
    { text: "拒绝，另寻机会", next: "writer1", effects: { stats: { creativity: 5, risk: 3 } } }
  ] },
  { id: "career1", text: "你进入了一家大公司。虽然压力大，但你逐渐适应并获得晋升机会。", choices: [
    { text: "全力以赴", next: "goodend_career", effects: { stats: { skill: 10, wealth: 15, wellbeing: -8, risk: 5 }, flags: { hasMajorSuccess: true, hasBurnout: true } } },
    { text: "考虑转行", next: "writer2", effects: { stats: { creativity: 8, wellbeing: 5 } } },
    { text: "接手跨部门项目，竞聘管理层", next: "career_management", effects: {
      stats: { skill: 40, network: 45, wealth: 45, wellbeing: -5 }, flags: { hasMajorSuccess: true }
    } },
    { text: "连续加班，硬扛项目危机", next: "burnout_career", effects: {
      stats: { skill: 30, wealth: 25, wellbeing: -32 }, flags: { hasBurnout: true }
    } },
    { text: "调任稳定岗位，多陪家人", next: "career_family", effects: {
      stats: { wellbeing: 15, wealth: 25 }, flags: { hasFamily: true }
    } },
    { text: "接受导师建议，公开纠正项目造假", next: "career_ethics", effects: {
      stats: { network: 35, integrity: 7 }, flags: { hasMentor: true, hasEthicalDilemma: true }
    } },
    { text: "稳步进修，给工作和生活留出空间", next: "career_balance", effects: {
      stats: { skill: 12, wealth: 22, wellbeing: 5 }
    } },
    { text: "婉拒晋升，靠长期储蓄过安稳生活", next: "career_quiet", effects: {
      stats: { wealth: 32, wellbeing: 15 }
    } }
  ] },
  { id: "goodend_career", text: "项目终于交付。下班时，你看见同事还在讨论下一轮分工。这几年积累的成绩和为此付出的时间，都留在了这间办公室里。", choices: [],
    ending: { name: "职业线好结局", epilogue: "你成为了团队核心，事业稳定，生活安定。" } },

  { id: "burnout_career", text: "你赶完了项目，却不得不停下工作，认真面对透支的身体。", choices: [] },

  { id: "career_management", text: "你协调了三个部门，终于把争执多时的项目交付出去。评审会上，你第一次以团队负责人的身份陈述结果。", choices: [] },
  { id: "career_family", text: "你换到下班时间更稳定的部门。搬完办公桌那天，你赶上了家里的晚饭，发现这种准时赴约的日子已经久违。", choices: [] },
  { id: "career_ethics", text: "导师陪你核对了原始数据。你在会上说明报表是怎么被改动的，随后和团队一起重做报告，留下了完整的更正记录。", choices: [] },
  { id: "career_balance", text: "你工作日按时收尾，每周留两个晚上进修，也留出时间和朋友见面。几个月后，你把新学的方法用在了日常工作里。", choices: [] },
  { id: "career_quiet", text: "你婉拒了管理岗，继续做熟悉的工作。每月工资到账，你照旧存下一笔钱，其余时间用来散步和读书。", choices: [] },

  // 作家线
  { id: "writer1", text: "你开始写小说，但最初的点击量寥寥。", choices: [
    { text: "坚持更新", next: "writer2" },
    { text: "心灰意冷", next: "slacker2" }
  ] },
  { id: "writer2", text: "你的作品渐渐有了读者，甚至收到了出版社的邀约。", choices: [
    { text: "签约出版", next: "writer3" },
    { text: "保持独立创作", next: "writer4" },
    { text: "参加跨界驻留，跟同行一起打磨新作品", next: "writer_residency", effects: {
      stats: { skill: 40, creativity: 15, network: 30 }
    } }
  ] },
  { id: "writer3", text: "你的作品出版后广受好评，你成为新锐作家。", choices: [
    { text: "继续创作", next: "goodend_writer", effects: {
      stats: { creativity: 35 }, flags: { hasMajorSuccess: true }
    } }
  ] },
  { id: "writer4", text: "你坚持自我风格，虽然收入不稳定，但拥有了一批忠实读者。", choices: [
    { text: "追求更高成就", next: "goodend_writer" },
    { text: "追查读者来信里的匿名手稿", next: "manuscript_letter" }
  ] },
  { id: "goodend_writer", text: "你在书桌前合上手稿，把修改过的那一页重新夹好。窗外的咖啡馆准备打烊，你已经在想下一篇要写什么。", choices: [],
    ending: { name: "作家线好结局", epilogue: "你实现了梦想，获得了精神自由与创作成就。" } },

  { id: "writer_residency", text: "驻留结束前，你和插画师、编辑办了一场小型试读会。作品还有地方要改，但有人已经约你一起做下一本。", choices: [] },
  { id: "manuscript_letter", text: "手稿夹在读者来信里，页角写着旧图书馆的索书号。你借到原稿，发现其中一页被裁掉了；来信附的恰好是那页的抄本。两份材料边缘的批注指向同一本借阅簿。", choices: [
    { text: "对照借阅簿，找出被涂去的名字", next: "manuscript_discovery", effects: {
      stats: { creativity: 25 }, flags: { hasSecretKnowledge: true }
    } },
    { text: "把手稿交还馆员，继续写自己的作品", next: "goodend_writer" }
  ] },
  { id: "manuscript_discovery", text: "你从旧借阅单上辨认出了被涂去的名字。那人也出现在手稿记录的一起失踪案里，日期比公开报道早了整整三天。临走前，你把两份材料分开藏好，决定先弄清谁在改写这段记录。", choices: [] },

  // 创业线
  { id: "entrepreneur1", text: "你决定创业，但缺乏资金和经验。", choices: [
    { text: "寻找投资人", next: "entrepreneur2", effects: { stats: { network: 8, risk: 10, wealth: -5 }, flags: { hasStartup: true } } },
    { text: "从小本生意开始", next: "entrepreneur3", effects: { stats: { risk: 5, wealth: -3, skill: 3 }, flags: { hasStartup: true } } },
    { text: "先打工积累经验", next: "jobsearch1", effects: { stats: { skill: 8, network: 5, risk: -3 } } }
  ] },
  { id: "entrepreneur2", text: "你开始寻找投资人，但大多数人都对你的想法持怀疑态度。", choices: [
    { text: "坚持不懈地推销", next: "entrepreneur4" },
    { text: "调整商业模式", next: "entrepreneur3" },
    { text: "暂时放弃创业", next: "writer1" }
  ] },
  { id: "entrepreneur3", text: "你从小本生意开始，开了一家小店铺。虽然辛苦，但慢慢有了起色。", choices: [
    { text: "扩大经营规模", next: "entrepreneur5" },
    { text: "保持现状", next: "entrepreneur6" },
    { text: "转型做其他生意", next: "entrepreneur2" }
  ] },
  { id: "entrepreneur4", text: "你的坚持打动了投资人，获得了第一轮融资。", choices: [
    { text: "快速发展业务", next: "entrepreneur7" },
    { text: "谨慎扩张", next: "entrepreneur5" }
  ] },
  { id: "entrepreneur5", text: "你的生意越做越大，开始考虑上市的可能性。", choices: [
    { text: "准备IPO", next: "entrepreneur8", effects: { stats: { network: 8, risk: 7 } } },
    { text: "继续稳步发展", next: "goodend_entrepreneur" }
  ] },
  { id: "entrepreneur6", text: "你选择保持现状，过着相对稳定的生活。", choices: [
    { text: "继续当前生活", next: "goodend_entrepreneur_small" },
    { text: "寻找新机会", next: "entrepreneur2" }
  ] },
  { id: "entrepreneur7", text: "公司快速发展，你成为了行业的新星企业家。", choices: [
    { text: "追求更大成就", next: "entrepreneur8" },
    { text: "享受成功果实", next: "goodend_entrepreneur" }
  ] },
  { id: "entrepreneur8", text: "你的公司成功上市，你成为了亿万富翁。", choices: [
    { text: "继续创业新项目", next: "goodend_entrepreneur_legend", effects: {
      stats: { wealth: 70, network: 25, risk: 25 }, flags: { hasMajorSuccess: true }
    } },
    { text: "转向投资领域", next: "goodend_entrepreneur" }
  ] },
  { id: "goodend_entrepreneur", text: "新门店开业那天，你回到最初租下的店面。账本上的第一笔收入还在，旁边已添了几页员工名单。", choices: [],
    ending: { name: "创业线好结局", epilogue: "你成功创业，实现了财务自由，成为了受人尊敬的企业家。" } },
  { id: "goodend_entrepreneur_small", text: "打烊后，你把钥匙交给老员工，沿着熟悉的街道走回家。店明天照常开门，你今晚能准时吃饭。", choices: [],
    ending: { name: "创业线小成就结局", epilogue: "虽然规模不大，但你拥有自己的事业，生活充实而满足。" } },
  { id: "goodend_entrepreneur_legend", text: "敲钟之后，你回到办公室，在白纸上写下新项目要解决的第一个问题。这一次，团队已经在等你开会。", choices: [],
    ending: { name: "创业线传奇结局", epilogue: "你成为了创业传奇，多次成功创业，改变了整个行业。" } },

  // 躺平线
  { id: "slacker1", text: "你选择了自由自在的生活，暂时没有工作。", choices: [
    { text: "打游戏放松", next: "slacker2" },
    { text: "偶尔兼职", next: "slacker3" }
  ] },
  { id: "slacker2", text: "日子一天天过去，你开始感到焦虑和迷茫。", choices: [
    { text: "尝试改变", next: "jobsearch1" },
    { text: "继续颓废", next: "badend_slacker" }
  ] },
  { id: "slacker3", text: "兼职收入勉强维持生活，但你觉得缺乏目标。", choices: [
    { text: "转为全职努力", next: "jobsearch2" },
    { text: "维持现状", next: "badend_slacker" }
  ] },
  { id: "badend_slacker", text: "你把手机扣在桌上，屋里一下安静下来。窗外有人下班回家，你坐了一会儿，回想这些年是怎么过来的。", choices: [],
    ending: { name: "躺平线坏结局", epilogue: "你逐渐失去了方向，生活被动，心中充满空虚。" } },

  // 失败结局
  { id: "fail1", text: "你没有认真对待面试，最终被淘汰。", choices: [
    { text: "重新振作", next: "jobsearch1" },
    { text: "放弃", next: "slacker2" }
  ] }
];

export function getStoryEnding(node: Node) {
  if (node.choices.length || !node.ending) return null;
  return { id: node.id, ...node.ending, rarity: 'common' };
}

export function getSavedSceneId(
  nodeId: string,
  previousNodeId: string | undefined,
  lastChoice: Choice | undefined,
  hasSecretKnowledge: boolean
): string {
  if (!lastChoice || lastChoice.next !== nodeId) return nodeId;
  const previous = story.find(node => node.id === previousNodeId);
  const destination = previous?.choices.find(choice => choice.text === lastChoice.text)?.next;
  if (destination === 'manuscript_letter' && nodeId === 'goodend_writer' && hasSecretKnowledge) {
    return 'manuscript_discovery';
  }
  return destination ?? nodeId;
}
