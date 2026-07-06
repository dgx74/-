const { CAREERS } = require('./careers')
const { analyzeInnerOS, innerOSCareerBonus, innerOSTrajectoryBoost } = require('./innerOS')
const { analyzeUniversity, universityCareerBonus, getUniversityReasons } = require('./universities/index')

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v))
}

function scale(val, def) {
  return clamp((val || def) / 5, 0, 1)
}

function wealthScale(val) {
  const map = { poor: 0.15, average: 0.4, comfortable: 0.7, wealthy: 0.95 }
  return map[val] || 0.4
}

function circleScale(val) {
  const map = { narrow: 0.2, normal: 0.5, wide: 0.75, elite: 0.95 }
  return map[val] || 0.5
}

function mentorScale(val) {
  const map = { yes: 0.9, partial: 0.5, no: 0.15 }
  return map[val] || 0.15
}

function housingScale(val) {
  const map = { yes: 0.95, partial: 0.6, no: 0.2 }
  return map[val] || 0.2
}

function buildUserTraits(p) {
  const introvert = p.personality === 'introvert' ? 0.8 : p.personality === 'extrovert' ? 0.2 : 0.5
  return {
    stability: scale(p.stabilityPreference, 3),
    income: scale(p.incomePreference, 3),
    risk: scale(p.riskTolerance, 3),
    patience: scale(p.patience, 3),
    creativity: scale(p.creativity, 3),
    competitiveness: scale(p.competitiveness, 3),
    independence: scale(p.independence, 3),
    learning: scale(p.learningAbility, 3),
    execution: Math.max(scale(p.execution, 3), scale(p.closedLoop, 3)),
    eq: scale(p.emotionalIQ, 3),
    stamina: scale(p.physicalStamina, 3),
    ambition: scale(p.ambition, 3),
    wealth: wealthScale(p.familyWealth),
    familySupport: scale(p.familySupport, 3),
    housing: housingScale(p.hasHousing),
    social: Math.max(scale(p.socialResource, 3), circleScale(p.friendCircle)),
    mentor: mentorScale(p.hasMentor),
    introvert,
    extrovert: 1 - introvert
  }
}

function traitMatchScore(userTraits, careerTraits) {
  const keys = Object.keys(careerTraits)
  let sum = 0
  keys.forEach(key => {
    const u = userTraits[key] !== undefined ? userTraits[key] : 0.5
    const c = careerTraits[key]
    const diff = 1 - Math.abs(u - c)
    sum += diff * c
  })
  const totalWeight = keys.reduce((s, k) => s + careerTraits[k], 0)
  return totalWeight > 0 ? (sum / totalWeight) * 100 : 50
}

function eduBonus(careerId, p) {
  const edu = p.education
  const bonuses = {
    civil_service: { bachelor: 15, master: 18, phd: 10, college: -5, high_school: -20 },
    graduate_study: { bachelor: 25, college: 10, master: -15, phd: -30 },
    internet_tech: { bachelor: 12, master: 15, engineering: 0 },
    ai_emerging: { master: 18, bachelor: 12, phd: 20 },
    academic_research: { master: 15, phd: 25, bachelor: 5 },
    skilled_trade: { high_school: 15, college: 12, bachelor: -10, master: -20 },
    healthcare: { bachelor: 20, master: 15 },
    law_legal: { bachelor: 15, master: 18 },
    finance: { bachelor: 12, master: 15 }
  }
  const b = bonuses[careerId]
  return b ? (b[edu] || 0) : 0
}

function majorBonus(careerId, p) {
  const m = p.major
  const map = {
    civil_service: { law: 12, liberal_arts: 10, education: 8, business: 6 },
    internet_tech: { engineering: 25, science: 12, art: 8 },
    ai_emerging: { engineering: 28, science: 18 },
    healthcare: { medicine: 35 },
    education: { education: 30, liberal_arts: 10 },
    law_legal: { law: 30 },
    finance: { business: 22 },
    academic_research: { science: 18, engineering: 15, medicine: 15 },
    manufacturing: { engineering: 20, science: 10 },
    media_content: { art: 18, liberal_arts: 12 },
    e_commerce: { business: 12, art: 10 }
  }
  const b = map[careerId]
  return b ? (b[m] || 0) : 0
}

function skillBonus(careerId, p) {
  const s = p.skills || []
  const map = {
    internet_tech: { programming: 25, analysis: 12 },
    ai_emerging: { programming: 28, research: 15, analysis: 12 },
    sales_marketing: { communication: 22, sales: 20 },
    media_content: { writing: 18, design: 15 },
    e_commerce: { communication: 12, sales: 15, design: 10 },
    freelance: { design: 15, programming: 12, writing: 12 },
    finance: { certificate: 18, analysis: 12 },
    law_legal: { certificate: 15, writing: 10 },
    skilled_trade: { hands_on: 28 },
    education: { communication: 15, writing: 8 },
    corporate_general: { communication: 12, management: 10, writing: 8 }
  }
  const b = map[careerId] || {}
  let score = 0
  s.forEach(sk => { if (b[sk]) score += b[sk] })
  return Math.min(score, 30)
}

function contextBonus(careerId, p) {
  let score = 0
  const traits = buildUserTraits(p)

  if (['civil_service', 'public_institution', 'state_owned'].includes(careerId)) {
    if (p.examIntention && p.examIntention.includes('civil')) score += 20
    if (p.examIntention && p.examIntention.includes('institution')) score += 15
    if (p.familyExpectation === 'traditional') score += 12
    if (traits.wealth < 0.4 && traits.stability > 0.6) score += 10
    if (p.age > 32) score -= 12
  }

  if (careerId === 'graduate_study') {
    if (p.examIntention && p.examIntention.includes('graduate')) score += 25
    if (traits.wealth > 0.5 && traits.familySupport > 0.6) score += 15
    if (p.financialPressure >= 4) score -= 15
    if (p.age > 28) score -= 18
  }

  if (careerId === 'freelance') {
    if (traits.wealth > 0.6) score += 18
    if (traits.housing > 0.6) score += 12
    if (p.financialPressure >= 4) score -= 20
    if (traits.mentor > 0.7) score += 10
  }

  if (careerId === 'gig_economy') {
    if (p.financialPressure >= 4) score += 25
    if (p.status === 'unemployed') score += 20
    if (traits.execution < 0.4) score += 8
    if (traits.ambition > 0.6) score -= 15
  }

  if (['internet_tech', 'ai_emerging'].includes(careerId)) {
    if (p.city === 'tier1') score += 10
    if (traits.learning > 0.7) score += 12
    if (p.age > 35) score -= 10
  }

  if (careerId === 'sales_marketing') {
    if (traits.extrovert > 0.6) score += 15
    if (traits.eq > 0.7) score += 12
  }

  if (careerId === 'foreign_company') {
    if ((p.skills || []).includes('language')) score += 15
    if (p.education === 'bachelor' || p.education === 'master') score += 8
  }

  if (careerId === 'state_owned') {
    if (traits.social > 0.6) score += 12
    if (traits.mentor > 0.6) score += 10
  }

  return score
}

function scoreCareer(career, p, innerOS, uniAnalysis) {
  const userTraits = buildUserTraits(p)
  let score = traitMatchScore(userTraits, career.traits) * 0.45
  score += eduBonus(career.id, p)
  score += majorBonus(career.id, p)
  score += skillBonus(career.id, p)
  score += contextBonus(career.id, p)
  if (innerOS) score += innerOSCareerBonus(career.id, p, innerOS)
  if (uniAnalysis) score += universityCareerBonus(career.id, uniAnalysis)
  return clamp(Math.round(score), 0, 99)
}

function analyzePersonality(p) {
  const t = buildUserTraits(p)
  const types = []

  if (t.stability > 0.65 && t.risk < 0.4) types.push({ name: '稳健守成型', desc: '追求安全感，适合体制内和稳定岗位' })
  if (t.risk > 0.65 && t.ambition > 0.65) types.push({ name: '进取冒险型', desc: '敢于折腾，适合创业、销售、新兴行业' })
  if (t.creativity > 0.65) types.push({ name: '创意表达型', desc: '有想法、重表达，适合内容、设计、自媒体' })
  if (t.eq > 0.65 && t.extrovert > 0.55) types.push({ name: '社交驱动型', desc: '擅长与人相处，适合销售、公关、管理' })
  if (t.learning > 0.7 && t.introvert > 0.55) types.push({ name: '深度专研型', desc: '能静下心钻研，适合技术、学术、专业服务' })
  if (t.execution > 0.7 && t.patience < 0.5) types.push({ name: '务实行动型', desc: '行动力强的实干派，适合运营、电商、执行岗' })
  if (t.competitiveness < 0.35 && t.ambition < 0.4) types.push({ name: '佛系随缘型', desc: '心态平和，需找到压力适中的环境' })

  if (types.length === 0) types.push({ name: '综合均衡型', desc: '各方面均衡发展，适应性较强' })

  const dimensions = [
    { name: '稳定性偏好', value: Math.round(t.stability * 100), color: '#1a56db' },
    { name: '冒险精神', value: Math.round(t.risk * 100), color: '#ef4444' },
    { name: '学习力', value: Math.round(t.learning * 100), color: '#8b5cf6' },
    { name: '执行力', value: Math.round(t.execution * 100), color: '#10b981' },
    { name: '情商社交', value: Math.round(t.eq * 100), color: '#f59e0b' },
    { name: '事业野心', value: Math.round(t.ambition * 100), color: '#06b6d4' }
  ]

  const resources = [
    { name: '家境底子', value: Math.round(t.wealth * 100), label: wealthLabel(p.familyWealth) },
    { name: '家庭支持', value: Math.round(t.familySupport * 100), label: '' },
    { name: '人脉资源', value: Math.round(t.social * 100), label: '' },
    { name: '贵人助力', value: Math.round(t.mentor * 100), label: '' }
  ]

  return {
    primaryType: types[0],
    allTypes: types.slice(0, 3),
    dimensions,
    resources,
    summary: buildPersonalitySummary(p, t, types[0])
  }
}

function wealthLabel(w) {
  const map = { poor: '需靠自己打拼', average: '普通工薪家庭', comfortable: '有一定底气', wealthy: '资源较充裕' }
  return map[w] || ''
}

function buildPersonalitySummary(p, t, primaryType) {
  const parts = [`你是一个「${primaryType.name}」的人。`]

  if (t.learning > 0.7) parts.push('学习能力强是你的核心优势。')
  else if (t.learning < 0.35) parts.push('建议走实践积累路线，而非纯学术路径。')

  if (t.execution > 0.7) parts.push('执行力突出，能把想法落地。')
  else if (t.execution < 0.35) parts.push('执行力偏弱，需警惕"想多做少"。')

  if (t.wealth < 0.35 && p.financialPressure >= 4) {
    parts.push('家境一般+经济压力大，短期内需优先解决收入问题。')
  } else if (t.wealth > 0.65) {
    parts.push('家境给了你更多试错空间，可考虑长期布局。')
  }

  if (t.social > 0.7 || t.mentor > 0.7) parts.push('你的人脉和贵人资源是隐形加速器。')
  else if (t.social < 0.3) parts.push('社交圈偏窄，主动拓展人脉会打开更多可能。')

  return parts.join('')
}

function generateReasons(career, p, score, uniAnalysis) {
  const t = buildUserTraits(p)
  const reasons = []

  if (uniAnalysis) {
    const uniReasons = getUniversityReasons(uniAnalysis, career.id)
    uniReasons.forEach(r => reasons.push(r))
  }

  const traitKeys = Object.keys(career.traits)
  traitKeys.forEach(key => {
    const u = t[key] !== undefined ? t[key] : 0.5
    const c = career.traits[key]
    if (c > 0.6 && u > 0.55 && Math.abs(u - c) < 0.25) {
      const labels = {
        stability: '稳定性偏好与岗位高度吻合',
        income: '收入期望匹配该行业薪资空间',
        risk: '你的风险偏好适合这个方向',
        patience: '耐心程度适合这个行业的节奏',
        learning: '学习能力足以支撑这个方向',
        execution: '执行力能支撑这个岗位的要求',
        eq: '情商社交能力是这个方向的加分项',
        ambition: '事业野心与该方向的成长空间匹配'
      }
      if (labels[key]) reasons.push(labels[key])
    }
  })

  if (p.examIntention && p.examIntention.includes('civil') && career.id === 'civil_service') {
    reasons.push('你已明确有考公意向')
  }
  if (p.examIntention && p.examIntention.includes('graduate') && career.id === 'graduate_study') {
    reasons.push('考研深造符合你的规划意向')
  }
  if ((p.skills || []).includes('programming') && ['internet_tech', 'ai_emerging'].includes(career.id)) {
    reasons.push('编程技能直接对口')
  }
  if (t.mentor > 0.7 && ['state_owned', 'finance', 'civil_service'].includes(career.id)) {
    reasons.push('人脉资源在该领域能发挥重要作用')
  }
  if (t.wealth < 0.35 && ['civil_service', 'public_institution', 'education'].includes(career.id)) {
    reasons.push('稳定路线能缓解经济压力')
  }

  if (reasons.length === 0) {
    reasons.push('综合12维画像分析，该方向与你有一定契合度')
    if (score >= 65) reasons.push('多维度匹配度较高')
  }

  return [...new Set(reasons)].slice(0, 5)
}

function predictTrajectory(p, topCareer, innerOS) {
  const t = buildUserTraits(p)
  const base = topCareer.score
  const name = topCareer.name

  const osBoost = innerOS ? innerOSTrajectoryBoost(innerOS) : 0
  const successBoost = (t.execution - 0.5) * 10 + (t.learning - 0.5) * 8 + (t.mentor - 0.3) * 8 + osBoost
  const riskPenalty = (t.risk - 0.5) * 5 + (p.financialPressure - 3) * 3
  if (innerOS && innerOS.survivalRate < 40) riskPenalty += 8

  const prob1y = clamp(Math.round(base * 0.6 + successBoost - riskPenalty * 0.3), 15, 90)
  const prob3y = clamp(Math.round(base * 0.75 + successBoost * 1.2 - riskPenalty * 0.5), 20, 92)
  const prob5y = clamp(Math.round(base * 0.85 + successBoost * 1.5 - riskPenalty * 0.7), 25, 95)
  const prob10y = clamp(Math.round(base * 0.7 + successBoost - riskPenalty), 15, 88)

  const salary1y = estimateSalary(topCareer, p, 1)
  const salary3y = estimateSalary(topCareer, p, 3)
  const salary5y = estimateSalary(topCareer, p, 5)
  const salary10y = estimateSalary(topCareer, p, 10)

  const timeline = [
    {
      year: '1年后',
      probability: prob1y,
      salary: salary1y,
      narrative: narrative1y(name, p, topCareer, prob1y)
    },
    {
      year: '3年后',
      probability: prob3y,
      salary: salary3y,
      narrative: narrative3y(name, p, topCareer, prob3y)
    },
    {
      year: '5年后',
      probability: prob5y,
      salary: salary5y,
      narrative: narrative5y(name, p, topCareer, prob5y)
    },
    {
      year: '10年后',
      probability: prob10y,
      salary: salary10y,
      narrative: narrative10y(name, p, topCareer, prob10y)
    }
  ]

  return {
    timeline,
    overallConfidence: clamp(Math.round((prob3y + prob5y) / 2), 20, 90),
    keyFactor: topFactor(p, t)
  }
}

function estimateSalary(career, p, years) {
  const t = buildUserTraits(p)
  const cityMul = { tier1: 1.3, tier2: 1.1, tier3: 0.9, hometown: 0.85 }
  const mul = cityMul[p.city] || 1
  const growth = 1 + years * (t.ambition > 0.6 ? 0.12 : 0.08) * (t.execution > 0.6 ? 1.1 : 0.9)

  const base = {
    civil_service: 8, public_institution: 7, state_owned: 10, graduate_study: 0,
    internet_tech: 15, ai_emerging: 22, sales_marketing: 12, finance: 14,
    freelance: 10, gig_economy: 6, skilled_trade: 9, education: 8,
    healthcare: 10, media_content: 8, e_commerce: 12
  }
  const b = base[career.id] || 8
  if (b === 0) return years <= 3 ? '暂缓就业' : `${Math.round(12 * mul * growth)}k+`

  const low = Math.round(b * mul * growth * 0.8)
  const high = Math.round(b * mul * growth * 1.6)
  return `${low}k-${high}k`
}

function narrative1y(name, p, career, prob) {
  if (career.id === 'graduate_study') return `大概率在备考或读研准备阶段，上岸概率约 ${prob}%`
  if (career.id === 'gig_economy') return `约 ${prob}% 概率仍在灵活用工，建议设定过渡期上限`
  if (prob >= 70) return `约 ${prob}% 概率已进入${name}领域，处于入行适应期`
  return `约 ${prob}% 概率开始切入${name}，可能经历1-2次试错`
}

function narrative3y(name, p, career, prob) {
  if (prob >= 75) return `约 ${prob}% 概率在${name}站稳脚跟，具备独立工作能力`
  if (prob >= 50) return `约 ${prob}% 概率在${name}方向，可能经历1次转型或跳槽`
  return `约 ${prob}% 概率仍在探索，需警惕方向漂移`
}

function narrative5y(name, p, career, prob) {
  const t = buildUserTraits(p)
  if (prob >= 70 && t.ambition > 0.6) return `约 ${prob}% 概率成为${name}领域骨干，有晋升或带队机会`
  if (prob >= 50) return `约 ${prob}% 概率在${name}稳定发展，收入中等偏上`
  return `约 ${prob}% 概率面临转型压力，需提前布局备选方案`
}

function narrative10y(name, p, career, prob) {
  if (career.id === 'gig_economy') return `若10年仍在灵活用工，职业积累严重不足——这是最需要警惕的路径`
  if (prob >= 65) return `约 ${prob}% 概率在${name}领域有深度积累，成为行业熟手或专家`
  return `约 ${prob}% 概率经历1-2次重大转型，最终方向取决于前5年的积累`
}

function topFactor(p, t) {
  const factors = []
  if (t.execution > 0.7) factors.push({ name: '执行力', impact: '正向', desc: '你的行动力是未来大概率走通的核心保障' })
  if (t.execution < 0.35) factors.push({ name: '执行力', impact: '负向', desc: '执行力不足是最可能让你偏离预测轨道的因素' })
  if (t.learning > 0.7) factors.push({ name: '学习力', impact: '正向', desc: '快速学习能力让你在各方向都有更高天花板' })
  if (t.wealth < 0.35) factors.push({ name: '家境', impact: '负向', desc: '家庭资源有限，选择面会受经济约束' })
  if (t.wealth > 0.7) factors.push({ name: '家境', impact: '正向', desc: '家庭底子给了你更多选择和试错空间' })
  if (t.mentor > 0.7) factors.push({ name: '贵人', impact: '正向', desc: '人脉和贵人可能让你少走3-5年弯路' })
  if (p.financialPressure >= 4) factors.push({ name: '经济压力', impact: '负向', desc: '经济压力可能迫使你选择短期方案而非最优路径' })
  if (t.social < 0.3) factors.push({ name: '社交圈', impact: '负向', desc: '狭窄的社交圈会限制你看到的机会' })
  return factors.slice(0, 4)
}

function generateScenarios(p, topCareers) {
  const best = topCareers[0]
  const t = buildUserTraits(p)

  return [
    {
      type: 'optimistic',
      label: '理想轨迹',
      probability: clamp(best.score - 10, 15, 70),
      title: `${best.name}路上行`,
      desc: t.execution > 0.6
        ? `凭借你的执行力，大概率在3-5年内成为${best.name}领域的稳定从业者，收入稳步上升`
        : `如果能在未来2年内提升执行力，${best.name}方向有较大发展空间`
    },
    {
      type: 'realistic',
      label: '大概率轨迹',
      probability: clamp(best.score, 25, 85),
      title: '最可能发生的未来',
      desc: `综合你的性格、能力、家境和社交资源，未来5年最可能稳定在「${best.name}」及相关领域，经历1-2次调整但最终方向明确`
    },
    {
      type: 'pessimistic',
      label: '风险轨迹',
      probability: clamp(100 - best.score + 15, 15, 60),
      title: '需要警惕的可能',
      desc: p.financialPressure >= 4
        ? '若经济压力持续且缺乏行动，可能被迫选择灵活用工等过渡方案，偏离长期规划'
        : t.execution < 0.4
          ? '若持续"想多做少"，可能在多个方向浅尝辄止，5年后仍迷茫'
          : '若外部环境剧变（行业收缩、政策变化），可能需要一次较大的职业转型'
    }
  ]
}

function generatePathComparison(p, topCareers) {
  const paths = []
  const t = buildUserTraits(p)

  if (p.examIntention && p.examIntention.includes('civil')) {
    const prob = clamp(15 + (p.education === 'bachelor' ? 8 : 0) + t.patience * 10 + t.learning * 8, 10, 35)
    paths.push({ name: '考公', timeline: '1-2年', probability: prob, pros: '稳定、福利、社会认可', cons: '竞争极高、机会成本大' })
  }
  if (p.examIntention && p.examIntention.includes('graduate')) {
    const prob = clamp(25 + t.learning * 15 + (t.wealth > 0.5 ? 10 : 0) - (p.age > 26 ? 10 : 0), 15, 50)
    paths.push({ name: '考研', timeline: '1-3年', probability: prob, pros: '学历提升、延缓就业', cons: '备考成本、毕业仍要找工作' })
  }
  if (p.examIntention && p.examIntention.includes('institution')) {
    paths.push({ name: '考编', timeline: '6-18个月', probability: clamp(12 + t.patience * 8, 10, 30), pros: '事业编稳定', cons: '岗位少、限制多' })
  }
  if (p.examIntention && p.examIntention.includes('abroad')) {
    paths.push({ name: '出国留学', timeline: '1-2年', probability: clamp(20 + t.learning * 12 + t.wealth * 15, 15, 55), pros: '国际视野、学历镀金', cons: '费用高、回国仍需适应' })
  }

  const top = topCareers[0]
  if (top && !['graduate_study'].includes(top.id)) {
    paths.push({
      name: `直接就业·${top.name}`,
      timeline: '3-12个月',
      probability: clamp(top.score * 0.85, 30, 80),
      pros: '快速获得收入和社会经验',
      cons: '初期可能迷茫、需主动规划'
    })
  }

  if (paths.length === 0) {
    paths.push({ name: '直接就业', timeline: '3-12个月', probability: 55, pros: '先入行再择业', cons: '缺乏规划易频繁跳槽' })
  }

  return paths.sort((a, b) => b.probability - a.probability)
}

function generateActions(careerId) {
  const actions = {
    civil_service: ['研究目标省份近三年报录比', '制定行测/申论备考计划', '关注基层项目和应届专属岗'],
    internet_tech: ['补齐1-2项核心技能栈', '做2个可展示的项目作品', '投递实习/初级岗位积累经验'],
    ai_emerging: ['学习Python和机器学习基础', '关注大模型应用方向', '参与开源项目或AI竞赛'],
    graduate_study: ['确定目标院校和专业', '评估备考时间和资金', '了解毕业后就业去向数据'],
    freelance: ['验证一个最小可行商业模式', '预留6-12个月生活费', '找到1-2个种子客户'],
    sales_marketing: ['选定一个垂直行业深耕', '锻炼谈判和客情能力', '前3个月以积累客户为主'],
    finance: ['考取核心证书（CPA/CFA/从业）', '从基础岗位入行', '关注金融科技交叉机会'],
    media_content: ['确定1个内容垂类', '坚持更新3个月测试反馈', '学习基础运营和变现逻辑'],
    gig_economy: ['设定明确过渡期（不超过6个月）', '同时学习一项可迁移技能', '每天投递正式岗位'],
    skilled_trade: ['选择市场需求大的技能方向', '报名培训并考取资格证', '找师傅带教积累实操'],
    state_owned: ['关注校招和社招官网', '准备行测和专业知识', '利用人脉了解内推机会']
  }
  return actions[careerId] || ['深入了解该行业真实状态', '找3个从业者做职业访谈', '制定90天行动计划并执行']
}

function matchCareers(profile) {
  const innerOS = analyzeInnerOS(profile)
  const uniAnalysis = analyzeUniversity(profile)
  const results = CAREERS.map(career => {
    const score = scoreCareer(career, profile, innerOS, uniAnalysis)
    return {
      ...career,
      score,
      probability: score,
      reasons: generateReasons(career, profile, score, uniAnalysis),
      actions: generateActions(career.id)
    }
  })

  results.sort((a, b) => b.score - a.score)
  const topCareers = results.slice(0, 8)
  const personality = analyzePersonality(profile)
  const trajectory = predictTrajectory(profile, topCareers[0], innerOS)
  const scenarios = generateScenarios(profile, topCareers)
  const pathComparison = generatePathComparison(profile, topCareers)

  const gigScore = results.find(c => c.id === 'gig_economy')
  const showTransitionWarning = gigScore && gigScore.score >= 45 && topCareers[0].id !== 'gig_economy'

  return {
    topCareers,
    allCareers: results,
    innerOS,
    uniAnalysis,
    personality,
    trajectory,
    scenarios,
    pathComparison,
    futureOutlook: {
      year3: trajectory.timeline[1].narrative,
      year5: trajectory.timeline[2].narrative,
      year10: trajectory.timeline[3].narrative,
      risk: scenarios[2].desc
    },
    showTransitionWarning,
    transitionNote: showTransitionWarning
      ? '模型检测到你短期内可能走向灵活用工，强烈建议设定过渡期并并行规划长期方向'
      : null,
    predictionLabel: '基于内因四维+外因资源的多维未来轨迹预测',
    disclaimer: '本预测基于你填写的多维信息，通过算法模型推算概率轨迹，属于半预测性参考，非绝对结论。未来受个人选择、政策、市场等变量影响。'
  }
}

module.exports = { matchCareers, buildUserTraits }
