/**
 * 从研招网院校库 CSV（与研途考研同源数据）构建完整院校库
 * 数据源: https://github.com/xx025/YanX/blob/main/assets/院校库.csv
 */
const fs = require('fs')
const path = require('path')

const CSV_PATH = path.join(__dirname, 'yzw-schools.csv')
const RICH_PATH = path.join(__dirname, '../utils/universities/rich-overrides.js')
const OUT_PATH = path.join(__dirname, '../utils/universities/data.js')

const { RICH_BY_NAME, FALLBACK_UNIVERSITIES } = require(RICH_PATH)

function inferType(name, affiliation) {
  if (/师范/.test(name)) return '师范'
  if (/医|卫生|药/.test(name)) return '医学'
  if (/财经|经济|商|贸易/.test(name)) return '财经'
  if (/农业|农林|林业|畜牧/.test(name)) return '农业'
  if (/石油|石化|化工/.test(name)) return '石油化工'
  if (/电力|电工/.test(name)) return '电力'
  if (/民航|航空|飞行/.test(name)) return '民航'
  if (/交通|铁道|铁路/.test(name)) return '交通'
  if (/政法|警察|公安|司法/.test(name)) return '政法'
  if (/艺术|音乐|美术|电影|传媒|传媒/.test(name)) return '艺术传媒'
  if (/体育/.test(name)) return '体育'
  if (/民族/.test(name)) return '民族'
  if (/外国语|语言/.test(name)) return '外语'
  if (/海洋|海事/.test(name)) return '海洋'
  if (/矿业|地质|石油/.test(name)) return '地矿'
  if (/建筑/.test(name)) return '建筑'
  if (/轻工|纺织/.test(name)) return '轻工'
  if (/水利/.test(name)) return '水利'
  if (/邮电|通信|电子科技|信息/.test(name)) return '信息'
  if (/科技|工业|理工|工程/.test(name)) return '理工'
  if (affiliation === '解放军') return '军校'
  if (affiliation === '公安部') return '公安'
  if (/党校/.test(name)) return '党校'
  if (/科学院|社科院|研究所/.test(name)) return '科研院所'
  return '综合'
}

function inferTier(row) {
  if (row.IS985 === '1') return '985'
  if (row.IS211 === '1') return '211'
  if (row['双一流'] === '1') return '双一流'
  const rich = RICH_BY_NAME[row.name]
  if (rich && rich.tier === '行业特色') return '行业特色'
  return '普通'
}

function inferTags(row, type) {
  const tags = []
  if (row.IS985 === '1') tags.push('985')
  if (row.IS211 === '1') tags.push('211')
  if (row['双一流'] === '1') tags.push('双一流')
  if (row['研究生院'] === '1') tags.push('有研究生院')
  if (row['自划线院校'] === '1') tags.push('自主划线')
  if (row['博士点'] === '1' || row['博士点']) tags.push('博士点')
  if (row.AB === 'B') tags.push('B区院校')
  if (type === '军校') tags.push('军校', '包分配')
  if (type === '公安') tags.push('公安类', '入警率高')
  if (type === '师范' && ['北京师范大学', '华东师范大学', '华中师范大学', '东北师范大学', '陕西师范大学', '西南大学'].includes(row.name)) {
    tags.push('公费师范')
  }
  if (row['院校隶属'] && row['院校隶属'] !== '教育部' && row['院校隶属'] !== '北京市' && row['院校隶属'] !== row['所在地']) {
    tags.push(`隶属${row['院校隶属']}`)
  }
  return tags
}

function inferAffinity(tier, type) {
  const a = { corporate_general: 5 }
  if (tier === '985') {
    a.civil_service = 14; a.academic_research = 12; a.finance = 8
  } else if (tier === '211') {
    a.civil_service = 10; a.state_owned = 8
  } else if (tier === '双一流') {
    a.civil_service = 8; a.public_institution = 6
  }
  const typeMap = {
    '师范': { education: 18, public_institution: 12 },
    '医学': { healthcare: 18, public_institution: 8 },
    '财经': { finance: 16, corporate_general: 8 },
    '理工': { internet_tech: 10, manufacturing: 10, state_owned: 8 },
    '信息': { internet_tech: 18, ai_emerging: 12, state_owned: 10 },
    '电力': { state_owned: 20, manufacturing: 8 },
    '石油石油化工': { state_owned: 18, manufacturing: 8 },
    '石油化工': { state_owned: 18, manufacturing: 8 },
    '交通': { state_owned: 15, logistics: 12 },
    '民航': { state_owned: 18, logistics: 10 },
    '政法': { law_legal: 15, civil_service: 15 },
    '公安': { civil_service: 25 },
    '军校': { civil_service: 20, state_owned: 20, healthcare: 10 },
    '农业': { public_institution: 8, academic_research: 8 },
    '艺术传媒': { media_content: 15, freelance: 10 },
    '外语': { foreign_company: 12, civil_service: 10, education: 8 },
    '海洋': { logistics: 10, academic_research: 8 },
    '建筑': { real_estate: 12, state_owned: 10 }
  }
  if (typeMap[type]) Object.assign(a, typeMap[type])
  return a
}

function parseCsv(text) {
  const lines = text.trim().split('\n')
  const headers = lines[0].split(',')
  return lines.slice(1).map(line => {
    const parts = line.split(',')
    const row = {}
    headers.forEach((h, i) => { row[h.trim()] = (parts[i] || '').trim() })
    row.name = row['院校名称']
    row.province = row['所在地']
    return row
  }).filter(r => r.name)
}

function mergeUniversity(row) {
  const rich = RICH_BY_NAME[row.name] || {}
  const type = rich.type || inferType(row.name, row['院校隶属'])
  const tier = rich.tier || inferTier(row)
  const tags = rich.tags || inferTags(row, type)
  const featured = rich.featured || []
  const affinity = rich.affinity || inferAffinity(tier, type)

  return {
    id: rich.id || `yzw_${row['院校代码']}`,
    code: row['院校代码'],
    name: row.name,
    province: row.province,
    tier,
    type,
    tags: [...new Set(tags)],
    affiliation: row['院校隶属'],
    region: row.AB,
    hasGraduate: row['研究生院'] === '1',
    is985: row.IS985 === '1',
    is211: row.IS211 === '1',
    isDoubleFirst: row['双一流'] === '1',
    featured,
    affinity
  }
}

function main() {
  const csv = fs.readFileSync(CSV_PATH, 'utf8')
  const rows = parseCsv(csv)
  const universities = rows.map(mergeUniversity)

  // 去重（按院校代码）
  const seen = new Set()
  const unique = universities.filter(u => {
    if (seen.has(u.code)) return false
    seen.add(u.code)
    return true
  })

  unique.push(...FALLBACK_UNIVERSITIES)

  const provinces = [...new Set(unique.map(u => u.province).filter(p => p && p !== '全国'))].sort()

  const out = `// 全国院校库 - 源自研招网(${unique.length - FALLBACK_UNIVERSITIES.length}所) + 人工特色标注
// 数据来源: 研招网院校库 https://yz.chsi.com.cn/sch/ (同研途考研等平台的底层数据源)
// 重新生成: node scripts/build-universities.js
const UNIVERSITIES = ${JSON.stringify(unique, null, 0)}

const PROVINCES = ${JSON.stringify(['全国', ...provinces], null, 0)}

module.exports = { UNIVERSITIES, PROVINCES, TOTAL_COUNT: ${unique.length - FALLBACK_UNIVERSITIES.length} }
`

  fs.writeFileSync(OUT_PATH, out, 'utf8')
  console.log(`Generated ${unique.length} universities (${unique.length - FALLBACK_UNIVERSITIES.length} from 研招网)`)
}

main()
