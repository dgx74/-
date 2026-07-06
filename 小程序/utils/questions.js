const EDUCATION_OPTIONS = [
  { value: 'high_school', label: '高中/中专' },
  { value: 'college', label: '大专' },
  { value: 'bachelor', label: '本科' },
  { value: 'master', label: '硕士' },
  { value: 'phd', label: '博士' }
]

const MAJOR_OPTIONS = [
  { value: 'engineering', label: '工科/计算机' },
  { value: 'science', label: '理科' },
  { value: 'liberal_arts', label: '文科/人文' },
  { value: 'business', label: '经管/金融' },
  { value: 'medicine', label: '医学/护理' },
  { value: 'education', label: '教育/师范' },
  { value: 'art', label: '艺术/设计' },
  { value: 'law', label: '法学' },
  { value: 'agriculture', label: '农学/其他' },
  { value: 'other', label: '其他' }
]

const STATUS_OPTIONS = [
  { value: 'student', label: '在校学生' },
  { value: 'fresh_grad', label: '应届毕业生' },
  { value: 'unemployed', label: '待业/求职中' },
  { value: 'employed_unsatisfied', label: '在职但想换' },
  { value: 'employed_exploring', label: '在职探索方向' }
]

const CITY_OPTIONS = [
  { value: 'tier1', label: '一线城市' },
  { value: 'tier2', label: '二线城市' },
  { value: 'tier3', label: '三线及以下' },
  { value: 'hometown', label: '留在家乡' }
]

const PERSONALITY_OPTIONS = [
  { value: 'introvert', label: '内向沉稳' },
  { value: 'extrovert', label: '外向活泼' },
  { value: 'ambivert', label: '内外均衡' }
]

const SKILL_OPTIONS = [
  { value: 'programming', label: '编程/技术' },
  { value: 'writing', label: '写作/文案' },
  { value: 'design', label: '设计/美术' },
  { value: 'communication', label: '沟通/演讲' },
  { value: 'analysis', label: '数据分析' },
  { value: 'management', label: '管理/组织' },
  { value: 'hands_on', label: '动手/实操' },
  { value: 'language', label: '外语能力' },
  { value: 'sales', label: '销售谈判' },
  { value: 'research', label: '研究/学术' },
  { value: 'certificate', label: '专业证书' },
  { value: 'none', label: '暂无突出技能' }
]

const FAMILY_WEALTH_OPTIONS = [
  { value: 'poor', label: '较困难' },
  { value: 'average', label: '普通水平' },
  { value: 'comfortable', label: '小康宽裕' },
  { value: 'wealthy', label: '较为富裕' }
]

const HOUSING_OPTIONS = [
  { value: 'yes', label: '已有房产' },
  { value: 'partial', label: '父母可助力' },
  { value: 'no', label: '完全靠自己' }
]

const FRIEND_CIRCLE_OPTIONS = [
  { value: 'narrow', label: '圈子较小' },
  { value: 'normal', label: '正常社交' },
  { value: 'wide', label: '人脉较广' },
  { value: 'elite', label: '有高质量人脉' }
]

const MENTOR_OPTIONS = [
  { value: 'yes', label: '有贵人指点' },
  { value: 'partial', label: '偶尔有人帮' },
  { value: 'no', label: '基本靠自己' }
]

const FAMILY_EXPECTATION_OPTIONS = [
  { value: 'stable', label: '稳定体面就好' },
  { value: 'high_income', label: '高收入成功' },
  { value: 'freedom', label: '自由开心就好' },
  { value: 'traditional', label: '考编考公上岸' },
  { value: 'none', label: '没有明确要求' }
]

const LIFE_GOAL_OPTIONS = [
  { value: 'wealth', label: '财富积累' },
  { value: 'stability', label: '稳定安全' },
  { value: 'achievement', label: '事业成就' },
  { value: 'freedom', label: '时间自由' },
  { value: 'impact', label: '社会影响力' },
  { value: 'family', label: '家庭幸福' },
  { value: 'growth', label: '自我成长' }
]

const EXAM_OPTIONS = [
  { value: 'graduate', label: '考研' },
  { value: 'civil', label: '考公' },
  { value: 'institution', label: '考编' },
  { value: 'abroad', label: '出国留学' },
  { value: 'none', label: '不打算考试' }
]

const RELOCATE_OPTIONS = [
  { value: 'yes', label: '愿意，机会优先' },
  { value: 'conditional', label: '看情况' },
  { value: 'no', label: '不想离开' }
]

const SKILL_STANDARDIZATION_OPTIONS = [
  { value: 'high', label: '偏标准化（易被AI/外包替代）' },
  { value: 'medium', label: '部分可替代' },
  { value: 'low', label: '非标复杂（难替代）' }
]

const STEP_TITLES = [
  { title: '基础档案', desc: '选择你就读的大学——院校特色与包分配专业将直接影响预测' },
  { title: '性格特质', desc: '性格决定你适合什么节奏的工作环境' },
  { title: '内因操作系统', desc: '认知、反脆弱、硬技能、执行力——决定你的底线、存活率与加速度' },
  { title: '能力与技能', desc: '学习力、情商、技能清单——你的硬件配置' },
  { title: '家境与资源', desc: '家庭能给你多少底气，决定你能选的路' },
  { title: '社交与支持', desc: '朋友、贵人、家庭期望——隐形的社会资本' },
  { title: '目标与志向', desc: '你内心真正想要什么，决定未来方向' }
]

const SLIDER_FIELDS = [
  { field: 'riskTolerance', label: '冒险偏好', left: '厌恶风险', right: '乐于冒险' },
  { field: 'patience', label: '耐心程度', left: '急于求成', right: '能长期坚持' },
  { field: 'creativity', label: '创造力', left: '偏执行', right: '脑洞大开' },
  { field: 'competitiveness', label: '竞争意识', left: '随缘佛系', right: '好胜要强' },
  { field: 'independence', label: '独立程度', left: '喜欢团队协作', right: '喜欢单打独斗' },
  { field: 'learningAbility', label: '学习/智力', left: '学习较慢', right: '学东西很快' },
  { field: 'execution', label: '执行力', left: '想多做少', right: '想到就做' },
  { field: 'emotionalIQ', label: '情商/社交', left: '不太擅长社交', right: '很会为人处事' },
  { field: 'physicalStamina', label: '体力耐力', left: '偏脑力型', right: '体力充沛' },
  { field: 'familySupport', label: '家庭支持度', left: '基本靠自己', right: '家庭全力支持' },
  { field: 'socialResource', label: '人脉资源', left: '人脉很少', right: '资源较丰富' },
  { field: 'ambition', label: '事业野心', left: '小富即安', right: '野心勃勃' },
  { field: 'stabilityPreference', label: '稳定偏好', left: '追求高薪', right: '追求稳定' },
  { field: 'incomePreference', label: '收入期望', left: '无所谓', right: '越高越好' },
  { field: 'financialPressure', label: '经济压力', left: '压力小', right: '压力很大' },
  { field: 'willingToOvertime', label: '加班接受度', left: '拒绝加班', right: '可以接受' }
]

module.exports = {
  EDUCATION_OPTIONS,
  MAJOR_OPTIONS,
  STATUS_OPTIONS,
  CITY_OPTIONS,
  PERSONALITY_OPTIONS,
  SKILL_OPTIONS,
  FAMILY_WEALTH_OPTIONS,
  HOUSING_OPTIONS,
  FRIEND_CIRCLE_OPTIONS,
  MENTOR_OPTIONS,
  FAMILY_EXPECTATION_OPTIONS,
  LIFE_GOAL_OPTIONS,
  EXAM_OPTIONS,
  RELOCATE_OPTIONS,
  SKILL_STANDARDIZATION_OPTIONS,
  STEP_TITLES,
  SLIDER_FIELDS
}
