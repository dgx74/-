// 本科专业库（本科 / 硕士 / 博士阶段适用）
const BACHELOR_CATALOG = [
  { value: 'cs', label: '计算机科学与技术', category: 'engineering' },
  { value: 'software', label: '软件工程', category: 'engineering' },
  { value: 'ai', label: '人工智能', category: 'engineering' },
  { value: 'data_science', label: '数据科学与大数据', category: 'engineering' },
  { value: 'network', label: '网络工程', category: 'engineering' },
  { value: 'iot', label: '物联网工程', category: 'engineering' },
  { value: 'info_security', label: '信息安全', category: 'engineering' },
  { value: 'ee', label: '电子信息工程', category: 'engineering' },
  { value: 'communication', label: '通信工程', category: 'engineering' },
  { value: 'auto', label: '自动化', category: 'engineering' },
  { value: 'mechanical', label: '机械工程', category: 'engineering' },
  { value: 'vehicle', label: '车辆工程', category: 'engineering' },
  { value: 'civil', label: '土木工程', category: 'engineering' },
  { value: 'architecture_eng', label: '建筑学', category: 'engineering' },
  { value: 'chemical_eng', label: '化学工程与工艺', category: 'engineering' },
  { value: 'materials', label: '材料科学与工程', category: 'engineering' },
  { value: 'electrical', label: '电气工程及其自动化', category: 'engineering' },
  { value: 'energy', label: '能源与动力工程', category: 'engineering' },
  { value: 'aerospace', label: '航空航天工程', category: 'engineering' },
  { value: 'biomedical_eng', label: '生物医学工程', category: 'engineering' },
  { value: 'environment_eng', label: '环境工程', category: 'engineering' },
  { value: 'mining', label: '采矿工程/矿业', category: 'engineering' },
  { value: 'petroleum_eng', label: '石油工程', category: 'engineering' },
  { value: 'food_eng', label: '食品科学与工程', category: 'engineering' },
  { value: 'transport', label: '交通运输/交通工程', category: 'engineering' },
  { value: 'math', label: '数学与应用数学', category: 'science' },
  { value: 'physics', label: '物理学', category: 'science' },
  { value: 'chemistry', label: '化学', category: 'science' },
  { value: 'biology', label: '生物科学', category: 'science' },
  { value: 'statistics', label: '统计学', category: 'science' },
  { value: 'geography', label: '地理科学', category: 'science' },
  { value: 'psychology_sci', label: '心理学（理学）', category: 'science' },
  { value: 'economics', label: '经济学', category: 'business' },
  { value: 'finance', label: '金融学', category: 'business' },
  { value: 'accounting', label: '会计学', category: 'business' },
  { value: 'audit', label: '审计学', category: 'business' },
  { value: 'financial_mgmt', label: '财务管理', category: 'business' },
  { value: 'international_trade', label: '国际经济与贸易', category: 'business' },
  { value: 'marketing', label: '市场营销', category: 'business' },
  { value: 'hr', label: '人力资源管理', category: 'business' },
  { value: 'logistics_mgmt', label: '物流管理', category: 'business' },
  { value: 'ecommerce', label: '电子商务', category: 'business' },
  { value: 'business_admin', label: '工商管理', category: 'business' },
  { value: 'public_admin', label: '行政管理', category: 'business' },
  { value: 'clinical_medicine', label: '临床医学', category: 'medicine' },
  { value: 'nursing', label: '护理学', category: 'medicine' },
  { value: 'pharmacy', label: '药学', category: 'medicine' },
  { value: 'tcm', label: '中医学', category: 'medicine' },
  { value: 'stomatology', label: '口腔医学', category: 'medicine' },
  { value: 'medical_imaging', label: '医学影像学', category: 'medicine' },
  { value: 'rehabilitation', label: '康复治疗学', category: 'medicine' },
  { value: 'education', label: '教育学', category: 'education' },
  { value: 'preschool_ed', label: '学前教育', category: 'education' },
  { value: 'primary_ed', label: '小学教育', category: 'education' },
  { value: 'law', label: '法学', category: 'law' },
  { value: 'social_work', label: '社会工作', category: 'law' },
  { value: 'chinese', label: '汉语言文学', category: 'liberal_arts' },
  { value: 'history', label: '历史学', category: 'liberal_arts' },
  { value: 'journalism', label: '新闻学', category: 'liberal_arts' },
  { value: 'english', label: '英语', category: 'liberal_arts' },
  { value: 'translation', label: '翻译', category: 'liberal_arts' },
  { value: 'visual_design', label: '视觉传达设计', category: 'art' },
  { value: 'env_design', label: '环境设计', category: 'art' },
  { value: 'animation', label: '动画/数字媒体艺术', category: 'art' },
  { value: 'agronomy', label: '农学', category: 'agriculture' },
  { value: 'other_bachelor', label: '其他本科专业', category: 'other' }
]

// 高职专科专业库（大专阶段，偏应用技能）
const COLLEGE_CATALOG = [
  { value: 'c_cs_app', label: '计算机应用技术', category: 'engineering', keywords: ['计算机', '电脑'] },
  { value: 'c_software_tech', label: '软件技术', category: 'engineering', keywords: ['软件', '编程'] },
  { value: 'c_network_tech', label: '计算机网络技术', category: 'engineering', keywords: ['网络', '运维'] },
  { value: 'c_bigdata_tech', label: '大数据技术', category: 'engineering', keywords: ['大数据'] },
  { value: 'c_ai_tech', label: '人工智能技术应用', category: 'engineering', keywords: ['人工智能', 'AI'] },
  { value: 'c_iot_tech', label: '物联网应用技术', category: 'engineering', keywords: ['物联网'] },
  { value: 'c_ecommerce_tech', label: '电子商务技术', category: 'engineering', keywords: ['电商'] },
  { value: 'c_cnc', label: '数控技术', category: 'engineering', keywords: ['数控', 'CNC'] },
  { value: 'c_mech_integrated', label: '机电一体化技术', category: 'engineering', keywords: ['机电'] },
  { value: 'c_mold', label: '模具设计与制造', category: 'engineering', keywords: ['模具'] },
  { value: 'c_electrical_auto', label: '电气自动化技术', category: 'engineering', keywords: ['电气', '自动化'] },
  { value: 'c_power_auto', label: '电力系统自动化技术', category: 'engineering', keywords: ['电力'] },
  { value: 'c_new_energy_auto', label: '新能源汽车技术', category: 'engineering', keywords: ['新能源', '汽车'] },
  { value: 'c_auto_repair', label: '汽车检测与维修技术', category: 'engineering', keywords: ['汽修', '汽车维修'] },
  { value: 'c_building', label: '建筑工程技术', category: 'engineering', keywords: ['建筑', '施工'] },
  { value: 'c_cost_engineering', label: '工程造价', category: 'engineering', keywords: ['造价', '预算'] },
  { value: 'c_decoration', label: '建筑装饰工程技术', category: 'engineering', keywords: ['装饰', '装修'] },
  { value: 'c_municipal', label: '市政工程技术', category: 'engineering', keywords: ['市政'] },
  { value: 'c_accounting', label: '大数据与会计', category: 'business', keywords: ['会计', '财会', '财务'] },
  { value: 'c_finance_mgmt', label: '金融管理', category: 'business', keywords: ['金融'] },
  { value: 'c_business_mgmt', label: '工商企业管理', category: 'business', keywords: ['工商', '企业管理'] },
  { value: 'c_marketing', label: '市场营销', category: 'business', keywords: ['营销', '市场'] },
  { value: 'c_ecommerce', label: '电子商务', category: 'business', keywords: ['电商', '网店'] },
  { value: 'c_logistics', label: '物流管理', category: 'business', keywords: ['物流', '快递'] },
  { value: 'c_hr', label: '人力资源管理', category: 'business', keywords: ['人力', 'HR'] },
  { value: 'c_tourism', label: '旅游管理', category: 'business', keywords: ['旅游'] },
  { value: 'c_hotel', label: '酒店管理与数字化运营', category: 'business', keywords: ['酒店', '酒店管理'] },
  { value: 'c_nursing', label: '护理', category: 'medicine', keywords: ['护理', '护士'] },
  { value: 'c_midwifery', label: '助产', category: 'medicine', keywords: ['助产'] },
  { value: 'c_pharmacy', label: '药学', category: 'medicine', keywords: ['药学', '药剂'] },
  { value: 'c_medical_lab', label: '医学检验技术', category: 'medicine', keywords: ['检验', '化验'] },
  { value: 'c_rehab_tech', label: '康复治疗技术', category: 'medicine', keywords: ['康复'] },
  { value: 'c_preschool', label: '学前教育', category: 'education', keywords: ['学前', '幼师', '幼教'] },
  { value: 'c_primary_ed', label: '小学教育', category: 'education', keywords: ['小教'] },
  { value: 'c_law_affairs', label: '法律事务', category: 'law', keywords: ['法律', '法务'] },
  { value: 'c_secretary', label: '文秘/行政管理', category: 'liberal_arts', keywords: ['文秘', '行政'] },
  { value: 'c_english', label: '商务英语/应用英语', category: 'liberal_arts', keywords: ['英语'] },
  { value: 'c_japanese', label: '应用日语', category: 'liberal_arts', keywords: ['日语'] },
  { value: 'c_animation', label: '动漫制作技术', category: 'art', keywords: ['动漫', '动画'] },
  { value: 'c_visual_design', label: '视觉传达设计', category: 'art', keywords: ['设计', '平面设计'] },
  { value: 'c_interior', label: '室内艺术设计', category: 'art', keywords: ['室内', '室内设计'] },
  { value: 'c_fashion', label: '服装设计与工艺', category: 'art', keywords: ['服装', '时装'] },
  { value: 'c_cooking', label: '烹饪工艺与营养', category: 'art', keywords: ['烹饪', '厨师', '餐饮'] },
  { value: 'c_beauty', label: '美容美体/形象设计', category: 'art', keywords: ['美容', '美发', '化妆'] },
  { value: 'c_railway', label: '高速铁路客运乘务', category: 'engineering', keywords: ['高铁', '乘务', '铁路'] },
  { value: 'c_aviation', label: '空中乘务', category: 'business', keywords: ['空乘', '航空'] },
  { value: 'c_fire', label: '消防工程技术', category: 'engineering', keywords: ['消防'] },
  { value: 'c_welding', label: '焊接技术与自动化', category: 'engineering', keywords: ['焊接', '焊工'] },
  { value: 'c_agriculture_tech', label: '现代农业技术', category: 'agriculture', keywords: ['农业', '农学'] },
  { value: 'c_gardening', label: '园林技术', category: 'agriculture', keywords: ['园林', '园艺'] },
  { value: 'c_veterinary', label: '兽医/动物医学', category: 'agriculture', keywords: ['兽医', '动物医学'] },
  { value: 'c_police', label: '警务/安保管理', category: 'law', keywords: ['警务', '安保', '保安'] },
  { value: 'c_early_childhood', label: '早期教育', category: 'education', keywords: ['早教'] },
  { value: 'c_other', label: '其他专科专业', category: 'other' }
]

const MAJOR_CATEGORY_LABELS = {
  engineering: '工学/计算机',
  science: '理学',
  business: '经管/金融',
  medicine: '医学/护理',
  education: '教育/师范',
  law: '法学/社科',
  liberal_arts: '文科/人文',
  art: '艺术/设计',
  agriculture: '农学',
  other: '其他'
}

// 高职专科门类展示（更贴近实操方向）
const COLLEGE_CATEGORY_LABELS = {
  engineering: '工科/制造/IT',
  business: '经管/商贸/服务',
  medicine: '医学/护理/健康',
  education: '教育/幼师',
  law: '法律/警务',
  liberal_arts: '文秘/语言',
  art: '艺术/餐饮/美容',
  agriculture: '农林/兽医',
  other: '其他'
}

const CATEGORY_ORDER = [
  'engineering', 'business', 'medicine', 'education',
  'law', 'liberal_arts', 'art', 'agriculture', 'science', 'other'
]

function getCatalogByEducation(education) {
  if (education === 'college') return COLLEGE_CATALOG
  if (['bachelor', 'master', 'phd'].includes(education)) return BACHELOR_CATALOG
  return []
}

function getMajorCatalogLabel(education) {
  if (education === 'college') return '高职专科专业'
  if (education === 'master' || education === 'phd') return '所学专业（本科/研究生阶段）'
  if (education === 'bachelor') return '本科专业'
  return '专业'
}

function getCategoryLabel(category, education) {
  const map = education === 'college' ? COLLEGE_CATEGORY_LABELS : MAJOR_CATEGORY_LABELS
  return map[category] || category
}

function getCategoryFilterOptions(education) {
  const catalog = getCatalogByEducation(education)
  if (!catalog.length) return []
  const labels = education === 'college' ? COLLEGE_CATEGORY_LABELS : MAJOR_CATEGORY_LABELS
  const present = new Set(catalog.map(m => m.category))
  return CATEGORY_ORDER
    .filter(c => present.has(c))
    .map(c => ({ value: c, label: labels[c] || c }))
}

function getCategoryFilterSublabel(education) {
  return education === 'college' ? '按专业方向筛选' : '按学科门类筛选'
}

function getMajorByValue(value, education) {
  const catalog = getCatalogByEducation(education)
  if (catalog.length) return catalog.find(m => m.value === value) || null
  return BACHELOR_CATALOG.find(m => m.value === value)
    || COLLEGE_CATALOG.find(m => m.value === value)
    || null
}

function majorSearchText(major) {
  const extra = (major.keywords || []).join(' ')
  return `${major.label} ${extra}`.toLowerCase()
}

function searchMajors(keyword, category, education) {
  let list = getCatalogByEducation(education)
  if (!list.length) return []
  if (category) list = list.filter(m => m.category === category)
  if (!keyword || !String(keyword).trim()) return list
  const kw = String(keyword).trim().toLowerCase()
  return list.filter(m => majorSearchText(m).includes(kw))
}

module.exports = {
  BACHELOR_CATALOG,
  COLLEGE_CATALOG,
  MAJOR_CATALOG: BACHELOR_CATALOG,
  MAJOR_CATEGORY_LABELS,
  COLLEGE_CATEGORY_LABELS,
  getCatalogByEducation,
  getMajorCatalogLabel,
  getCategoryLabel,
  getCategoryFilterOptions,
  getCategoryFilterSublabel,
  getMajorByValue,
  searchMajors
}
