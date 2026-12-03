import assert from 'node:assert/strict'
import { after, test } from 'node:test'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true, ws: false }, appType: 'custom', optimizeDeps: { noDiscovery: true, include: [] } })
after(() => vite.close())

const { story, getSavedSceneId, getStoryEnding } = await vite.ssrLoadModule('/src/data/story.ts')
const { applyChoiceEffect, defaultPlayerState } = await vite.ssrLoadModule('/src/types/player.ts')
const { endings, getEnding } = await vite.ssrLoadModule('/src/data/endings.ts')
const nodes = new Map(story.map(node => [node.id, node]))

const career = ['打开招聘网站,投简历', '精心准备', '接受 offer']
const writer = ['去咖啡馆写小说', '坚持更新']
const shop = ['试着自己创业', '从小本生意开始']
const ipo = [...shop, '扩大经营规模', '准备IPO']
const slacker = ['躺着刷短视频', '打游戏放松', '继续颓废']

const storyRoutes = {
  goodend_career: [...career, '全力以赴'],
  goodend_writer: [...writer, '签约出版', '继续创作'],
  goodend_entrepreneur: [...shop, '扩大经营规模', '继续稳步发展'],
  goodend_entrepreneur_small: [...shop, '保持现状', '继续当前生活'],
  goodend_entrepreneur_legend: [...ipo, '继续创业新项目'],
  badend_slacker: slacker,
}

const attributeRoutes = {
  entrepreneurial_success: [...ipo, '继续创业新项目'],
  corporate_executive: [...career, '接手跨部门项目，竞聘管理层'],
  burnout: [...career, '连续加班，硬扛项目危机'],
  family_first: [...career, '调任稳定岗位，多陪家人'],
  secret_knowledge: [...writer, '保持独立创作', '追查读者来信里的匿名手稿', '对照借阅簿，找出被涂去的名字'],
  creative_success: [...writer, '签约出版', '继续创作'],
  balanced_life: [...career, '稳步进修，给工作和生活留出空间'],
  ethical_leader: [...career, '接受导师建议，公开纠正项目造假'],
  rising_star: [...writer, '参加跨界驻留，跟同行一起打磨新作品'],
  quiet_success: [...career, '婉拒晋升，靠长期储蓄过安稳生活'],
  default: slacker,
}

function play(choices, { terminal = true } = {}) {
  let state = structuredClone(defaultPlayerState)
  let node = nodes.get(state.path)
  for (const text of choices) {
    const choice = node.choices.find(choice => choice.text === text)
    assert.ok(choice, `Missing choice "${text}" in ${node.id}`)
    state = applyChoiceEffect(state, choice.effects ?? {})
    state.path = choice.next
    state.currentStep++
    node = nodes.get(state.path)
    assert.ok(node, `Missing story node ${state.path}`)
  }
  if (terminal) assert.equal(node.choices.length, 0, `${node.id} is not a terminal scene`)
  return { node, state }
}

test('every declared ending has a test route', () => {
  assert.deepEqual(Object.keys(storyRoutes).sort(), story.flatMap(node => getStoryEnding(node)?.id ?? []).sort())
  assert.deepEqual(Object.keys(attributeRoutes).sort(), [...endings.map(ending => ending.id), 'default'].sort())
  for (const node of story) for (const choice of node.choices) assert.ok(nodes.has(choice.next), choice.next)
})

for (const [id, choices] of Object.entries(storyRoutes)) {
  test(`story ending: ${id}`, () => {
    assert.equal(getStoryEnding(play(choices).node)?.id, id)
  })
}

for (const [id, choices] of Object.entries(attributeRoutes)) {
  test(`attribute ending: ${id}`, () => {
    assert.equal(getEnding(play(choices).state).id, id)
  })
}

test('career alternatives lead to their own scenes without the promotion ending', () => {
  const expectedScenes = {
    corporate_executive: 'career_management',
    family_first: 'career_family',
    ethical_leader: 'career_ethics',
    balanced_life: 'career_balance',
    quiet_success: 'career_quiet'
  }
  for (const [ending, id] of Object.entries(expectedScenes)) {
    const { node } = play(attributeRoutes[ending])
    assert.equal(node.id, id)
    assert.equal(getStoryEnding(node), null)
  }
})

test('the manuscript must be investigated before the secret ending can unlock', () => {
  const letter = attributeRoutes.secret_knowledge.slice(0, -1)
  const { node, state } = play(letter, { terminal: false })
  assert.equal(node.id, 'manuscript_letter')
  assert.equal(state.flags.hasSecretKnowledge, false)
  const returned = play([...letter, '把手稿交还馆员，继续写自己的作品'])
  assert.equal(getStoryEnding(returned.node)?.id, 'goodend_writer')
  assert.notEqual(getEnding(returned.state).id, 'secret_knowledge')
})

test('the shared slacker scene keeps its story ending separate from the scene text', () => {
  const { node } = play(slacker)
  assert.notEqual(node.text, getStoryEnding(node)?.epilogue)
  assert.equal(node.text.includes(getStoryEnding(node).name), false)
})

test('old terminal saves keep the branch and completed manuscript investigation', () => {
  const quietChoice = { text: '婉拒晋升，靠长期储蓄过安稳生活', next: 'goodend_career' }
  assert.equal(getSavedSceneId('goodend_career', 'career1', quietChoice, false), 'career_quiet')
  const manuscript = { text: '追查读者来信里的匿名手稿', next: 'goodend_writer' }
  assert.equal(getSavedSceneId('goodend_writer', 'writer4', manuscript, true), 'manuscript_discovery')
  assert.equal(getSavedSceneId('manuscript_letter', 'writer4', { ...manuscript, next: 'manuscript_letter' }, false), 'manuscript_letter')
})
