const { UNIVERSITIES, PROVINCES, TOTAL_COUNT } = require('./data')
const { GUARANTEED_PROGRAMS } = require('./guaranteed')

const TIER_SCORE = { '985': 95, '211': 82, '双一流': 78, '行业特色': 80, '省重点': 68, '普通': 45, '高职': 30, '高中': 15 }

function getUniversity(id) {
  return UNIVERSITIES.find(u => u.id === id) || null
}

function getByProvince(province) {
  if (!province || province === '全国') return UNIVERSITIES
  return UNIVERSITIES.filter(u => u.province === province || u.province === '全国')
}

function searchUniversities(keyword, province) {
  let list = getByProvince(province)
  if (!keyword || !keyword.trim()) return list
  const kw = keyword.trim().toLowerCase()
  return list.filter(u =>
    u.name.toLowerCase().includes(kw) ||
    (u.code && String(u.code).includes(kw)) ||
    (u.tags && u.tags.some(t => t.toLowerCase().includes(kw))) ||
    (u.type && u.type.toLowerCase().includes(kw)) ||
    (u.affiliation && u.affiliation.includes(kw))
  )
}

function getFeaturedMajor(uni, majorKey) {
  if (!uni || !uni.featured) return null
  return uni.featured.find(f => f.k === majorKey) || null
}

function getGuaranteedForUni(uniId, majorKey) {
  return GUARANTEED_PROGRAMS.filter(g =>
    g.uniId === uniId && g.majors.includes(majorKey)
  )
}

function analyzeUniversity(profile) {
  const uni = getUniversity(profile.universityId)
  if (!uni) return null

  const majorKey = profile.major
  const majorName = profile.majorName || ''
  const featured = getFeaturedMajor(uni, majorKey)
  const guaranteed = getGuaranteedForUni(uni.id, majorKey)
  const tierScore = TIER_SCORE[uni.tier] || 50

  let majorMatchScore = 50
  let majorMatchLabel = '专业与院校关联一般'
  if (featured) {
    majorMatchScore = featured.s
    if (featured.s >= 90) majorMatchLabel = '该校王牌专业，行业认可度极高'
    else if (featured.s >= 80) majorMatchLabel = '该校优势专业，就业有显著加成'
    else if (featured.s >= 70) majorMatchLabel = '该校重点专业，有一定优势'
    else majorMatchLabel = '该校有此专业但非优势方向'
  } else if (uni.featured && uni.featured.length > 0) {
    majorMatchScore = 40
    majorMatchLabel = '你的专业非该校优势方向，院校品牌加成有限'
  }

  const advantages = []
  const risks = []

  if (uni.is985 || uni.tier === '985') advantages.push('985院校背书，选调生/名企校招门槛优势明显')
  else if (uni.is211 || uni.tier === '211') advantages.push('211院校，体制内和大型企业认可度高')
  else if (uni.isDoubleFirst) advantages.push('双一流院校，就业市场认可度高')
  else if (uni.tier === '行业特色') advantages.push(`行业特色院校（${uni.type}），垂直领域就业极稳`)

  if (uni.hasGraduate) advantages.push('设有研究生院，学历深造通道畅通')
  if (uni.region === 'B') advantages.push('B区院校，考研/考公竞争压力相对较小')

  if (featured && featured.s >= 85) {
    advantages.push(`「${featured.n}」是该校王牌，对口行业高度认可`)
  }

  if (guaranteed.length > 0) {
    guaranteed.forEach(g => {
      advantages.push(`🔒 ${g.type}：${g.desc}`)
    })
  }

  if (uni.tags) {
    uni.tags.forEach(t => {
      if (t.includes('包分配') || t.includes('公费师范') || t.includes('入警')) {
        advantages.push(`标签「${t}」意味着极高的就业确定性`)
      }
    })
  }

  if (!featured && uni.tier !== '普通' && uni.tier !== '高职') {
    risks.push('专业与院校优势不匹配，建议向该校强势学科方向靠拢或考研换赛道')
  }
  if (uni.tier === '普通' || uni.tier === '高职') {
    risks.push('院校层次一般，需靠内因四维（技能/执行力）弥补学历短板')
  }
  if (guaranteed.length === 0 && ['军校', '民航', '电力', '石油', '铁路'].some(k => (uni.type || '').includes(k) === false && uni.tags && !uni.tags.some(t => t.includes('包分配')))) {
    // only if industry school without package
  }

  const careerBoost = {}
  if (uni.affinity) {
    Object.keys(uni.affinity).forEach(k => { careerBoost[k] = uni.affinity[k] })
  }
  guaranteed.forEach(g => {
    g.careers.forEach(c => {
      careerBoost[c] = (careerBoost[c] || 0) + Math.round(g.boost / 2)
    })
  })
  if (featured && featured.s >= 80) {
    careerBoost._majorBoost = Math.round((featured.s - 70) / 3)
  }

  const overallUniScore = Math.round(tierScore * 0.4 + majorMatchScore * 0.45 + (guaranteed.length > 0 ? 15 : 0))

  return {
    id: uni.id,
    name: uni.name,
    province: uni.province,
    tier: uni.tier,
    type: uni.type,
    tags: uni.tags || [],
    tierScore,
    majorMatchScore,
    majorMatchLabel,
    majorName,
    featuredMajor: featured ? featured.n : null,
    guaranteed,
    hasPackage: guaranteed.length > 0,
    advantages,
    risks,
    careerBoost,
    overallUniScore,
    summary: buildUniSummary(uni, featured, guaranteed, majorMatchLabel, majorName)
  }
}

function buildUniSummary(uni, featured, guaranteed, matchLabel, majorName) {
  const parts = [`你就读于${uni.name}（${uni.tier}·${uni.type}）`]
  if (majorName) parts[0] += `，专业为「${majorName}」`
  parts[0] += '。'
  parts.push(matchLabel + '。')
  if (guaranteed.length > 0) {
    parts.push(`你所学专业享有${guaranteed[0].type}培养机制，未来就业确定性显著高于普通院校。`)
  } else if (featured && featured.s >= 85) {
    parts.push(`作为该校王牌专业毕业生，你在对口领域有天然的校招优势。`)
  }
  return parts.join('')
}

function universityCareerBonus(careerId, uniAnalysis) {
  if (!uniAnalysis) return 0
  let bonus = 0
  if (uniAnalysis.careerBoost[careerId]) bonus += uniAnalysis.careerBoost[careerId]
  if (uniAnalysis.careerBoost._majorBoost) bonus += uniAnalysis.careerBoost._majorBoost
  if (uniAnalysis.hasPackage && ['civil_service', 'state_owned', 'public_institution', 'education', 'healthcare'].includes(careerId)) {
    bonus += 8
  }
  return Math.min(bonus, 30)
}

function getUniversityReasons(uniAnalysis, careerId) {
  if (!uniAnalysis) return []
  const reasons = []
  if (uniAnalysis.careerBoost[careerId] >= 15) {
    reasons.push(`${uniAnalysis.name}毕业生在该领域有显著校招优势`)
  }
  if (uniAnalysis.guaranteed.length > 0) {
    const g = uniAnalysis.guaranteed[0]
    if (g.careers.includes(careerId)) reasons.push(g.desc)
  }
  if (uniAnalysis.featuredMajor && uniAnalysis.majorMatchScore >= 80) {
    reasons.push(`「${uniAnalysis.featuredMajor}」是该校王牌，对口匹配`)
  }
  if (uniAnalysis.tier === '985' && ['civil_service', 'finance', 'foreign_company'].includes(careerId)) {
    reasons.push('985学历背书在该赛道有硬性优势')
  }
  return reasons
}

module.exports = {
  PROVINCES,
  UNIVERSITIES,
  TOTAL_COUNT,
  getUniversity,
  getByProvince,
  searchUniversities,
  analyzeUniversity,
  universityCareerBonus,
  getUniversityReasons
}
