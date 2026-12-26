// 每个模式返回 [震动类型 'long' | 'short' | null, 到下一拍的毫秒数]
// 手感不理想时，优先改这里的毫秒数
const seq = list => i => list[i % list.length]
const ramp = i => {
  const p = i % 24
  return [p > 17 ? 'long' : 'short', Math.max(120, 620 - p * 24)]
}

export const MODES = [
  { name: '恒动', desc: '持续不断', next: () => ['long', 600] },
  { name: '脉冲', desc: '一停一动', next: seq([['long', 900], [null, 500]]) },
  { name: '波浪', desc: '快慢起伏', next: i => ['short', 160 + Math.abs((i % 16) - 8) * 55] },
  { name: '渐强', desc: '层层递进', next: ramp },
  { name: '心跳', desc: '咚咚，咚咚', next: seq([['short', 180], ['long', 800]]) },
  { name: '三连', desc: '短短短长', next: seq([['short', 160], ['short', 160], ['short', 260], ['long', 1100]]) },
  { name: '盲盒', desc: '猜不到下一拍', next: () => [Math.random() < 0.6 ? 'short' : 'long', 150 + Math.floor(Math.random() * 750)] },
  { name: '甩动', desc: '甩得越快震得越快', shake: true },
  { name: '自定义', desc: '敲出你的节奏', custom: true }
]
