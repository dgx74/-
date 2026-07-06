function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v))
}

function scale(val, def) {
  return clamp((val || def) / 5, 0, 1)
}

function level(score) {
  if (score >= 80) return '优秀'
  if (score >= 65) return '良好'
  if (score >= 45) return '一般'
  return '薄弱'
}

function levelColor(score) {
  if (score >= 80) return '#10b981'
  if (score >= 65) return '#1a56db'
  if (score >= 45) return '#f59e0b'
  return '#ef4444'
}

function cognitionPrediction(score) {
  if (score >= 75) return '你能刺破表象看本质，未来大概率不会被消费主义和无效焦虑收割，认知优势会持续拉开差距。'
  if (score >= 50) return '认知能力中等，偶尔会被情绪和热点带偏，需要建立固定的信息过滤习惯。'
  return '容易被表象和焦虑驱动决策，未来很可能在信息洪流中迷失方向，这是最需要补强的维度。'
}

function antifragilePrediction(score) {
  if (score >= 75) return '系统稳定性强，挫折对你来说是升级契机，未来大概率能在混乱中触底反弹。'
  if (score >= 50) return '抗打击能力一般，遇到重大挫折可能会停滞一段时间，但最终能恢复。'
  return '情绪系统较脆弱，第一次重大挫折就可能让你出局——这是未来最大的生存风险。'
}

function skillPrediction(score, standardization) {
  if (score >= 75) return '你的技能非标且复杂，AI和外包难以替代，劳动力市场议价权较高。'
  if (score >= 50) return '技能有一定壁垒，但部分工作可被工具替代，需要持续加深专业深度。'
  if (standardization === 'high') return '技能偏标准化，容易被AI和外包替代——基本盘不够稳，急需建立技术壁垒。'
  return '硬技能薄弱，未来在劳动力市场的议价权很低，建议尽快积累不可替代的能力。'
}

function executionPrediction(score) {
  if (score >= 75) return '你能快速走通「需求→学习→产品→变现」闭环，这是未来竞争中最狠的护城河。'
  if (score >= 50) return '有想法也能做一些，但闭环经常卡在中间环节，需要刻意练习端到端交付。'
  return '典型的眼高手低风险——认知和行动脱节，未来大概率反复错过机会窗口。'
}

function analyzeInnerOS(p) {
  const cognitionScore = Math.round(((scale(p.cognition, 3) + scale(p.infoFilter, 3)) / 2) * 100)
  const antifragileScore = Math.round(((scale(p.antifragility, 3) + scale(p.emotionalCore, 3)) / 2) * 100)
  const replaceMap = { high: 20, medium: 50, low: 85 }
  const stdScore = replaceMap[p.skillStandardization] || 50
  const irreplaceScore = Math.round(stdScore * 0.45 + scale(p.skillDepth, 3) * 100 * 0.55)
  const executionScore = Math.round(((scale(p.closedLoop, 3) + scale(p.resultOriented, 3)) / 2) * 100)

  const dimensions = [
    {
      id: 'cognition',
      name: '认知维度',
      subtitle: '大脑算法 · 信息过滤系统',
      icon: '🧠',
      score: cognitionScore,
      level: level(cognitionScore),
      color: levelColor(cognitionScore),
      essence: '你如何理解世界运行的真实规律，能否过滤无效焦虑和消费主义噪音。',
      prediction: cognitionPrediction(cognitionScore)
    },
    {
      id: 'antifragile',
      name: '反脆弱性',
      subtitle: '情绪内核 · 系统稳定性',
      icon: '🛡️',
      score: antifragileScore,
      level: level(antifragileScore),
      color: levelColor(antifragileScore),
      essence: '面对挫折、失业、失败时，你的系统是崩溃内耗，还是从混乱中升级。',
      prediction: antifragilePrediction(antifragileScore)
    },
    {
      id: 'irreplaceable',
      name: '硬通货技能',
      subtitle: '物理算力 · 不可替代性',
      icon: '⚡',
      score: irreplaceScore,
      level: level(irreplaceScore),
      color: levelColor(irreplaceScore),
      essence: '你的专业能力、学历背书、技术壁垒——是标准化易替代，还是非标且复杂。',
      prediction: skillPrediction(irreplaceScore, p.skillStandardization)
    },
    {
      id: 'execution',
      name: '执行力闭环',
      subtitle: '输出功率 · 利益闭环能力',
      icon: '🔥',
      score: executionScore,
      level: level(executionScore),
      color: levelColor(executionScore),
      essence: '从「想」到「做」并拿到「结果」——能否走通需求→学习→产品→变现。',
      prediction: executionPrediction(executionScore)
    }
  ]

  const survivalRate = Math.round(antifragileScore * 0.4 + irreplaceScore * 0.35 + executionScore * 0.25)
  const acceleration = Math.round(cognitionScore * 0.35 + executionScore * 0.4 + irreplaceScore * 0.25)
  const floor = Math.round(irreplaceScore * 0.5 + antifragileScore * 0.3 + cognitionScore * 0.2)
  const overallScore = Math.round((survivalRate + acceleration + floor) / 3)

  const sorted = [...dimensions].sort((a, b) => a.score - b.score)
  const bottleneck = sorted[0]
  const accelerator = sorted[sorted.length - 1]

  let verdict = ''
  if (overallScore >= 70) {
    verdict = '你的内因操作系统整体偏强，船体稳固、舵手有力，在同样的宏观环境下大概率能乘风破浪。'
  } else if (overallScore >= 50) {
    verdict = '内因操作系统中等，有亮点也有短板，未来走向取决于你能否补齐最短的那块板。'
  } else {
    verdict = '内因操作系统偏弱，在风浪中容易失速。当务之急不是选方向，而是先加固船体和舵手。'
  }

  return {
    overallScore,
    survivalRate,
    acceleration,
    floor,
    dimensions,
    bottleneck: {
      name: bottleneck.name,
      score: bottleneck.score,
      advice: `最大短板：${bottleneck.name}（${bottleneck.score}分）。${bottleneck.prediction}`
    },
    accelerator: {
      name: accelerator.name,
      score: accelerator.score,
      advice: `核心优势：${accelerator.name}（${accelerator.score}分），这是你未来最应放大的竞争武器。`
    },
    verdict
  }
}

function innerOSCareerBonus(careerId, p, inner) {
  let bonus = 0
  const dims = {}
  inner.dimensions.forEach(d => { dims[d.id] = d.score })

  if (['internet_tech', 'ai_emerging', 'academic_research'].includes(careerId)) {
    if (dims.irreplaceable >= 65) bonus += 12
    if (dims.cognition >= 65) bonus += 8
    if (dims.irreplaceable < 40) bonus -= 15
  }

  if (['freelance', 'e_commerce', 'media_content', 'sales_marketing'].includes(careerId)) {
    if (dims.execution >= 70) bonus += 15
    if (dims.antifragile >= 60) bonus += 8
    if (dims.execution < 40) bonus -= 18
  }

  if (['civil_service', 'public_institution', 'state_owned', 'education', 'healthcare'].includes(careerId)) {
    if (dims.antifragile >= 55 && dims.irreplaceable >= 50) bonus += 10
    if (dims.antifragile < 35) bonus -= 8
  }

  if (careerId === 'graduate_study') {
    if (dims.cognition >= 70 && dims.irreplaceable >= 55) bonus += 12
    if (dims.execution < 40) bonus -= 10
  }

  if (careerId === 'gig_economy') {
    if (inner.overallScore >= 60) bonus -= 20
    if (inner.survivalRate < 40) bonus += 10
  }

  if (['skilled_trade', 'manufacturing'].includes(careerId)) {
    if (dims.irreplaceable >= 55) bonus += 10
    if (dims.execution >= 55) bonus += 6
  }

  return bonus
}

function innerOSTrajectoryBoost(inner) {
  const boost = (inner.acceleration - 50) * 0.15 + (inner.survivalRate - 50) * 0.12
  const penalty = inner.floor < 40 ? (40 - inner.floor) * 0.2 : 0
  return boost - penalty
}

module.exports = {
  analyzeInnerOS,
  innerOSCareerBonus,
  innerOSTrajectoryBoost
}
