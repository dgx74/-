const CAREERS = [
  {
    id: 'civil_service', name: '公务员', category: '体制内', icon: '🏛️',
    description: '各级政府机关行政岗位，稳定性极强',
    avgSalary: '6k-15k', competition: '极高', growth: '稳定缓慢',
    traits: { stability: 1, income: 0.4, risk: 0.1, patience: 0.95, learning: 0.5, execution: 0.6, eq: 0.7, ambition: 0.4, social: 0.6 }
  },
  {
    id: 'public_institution', name: '事业单位', category: '体制内', icon: '🏥',
    description: '教育、医疗、科研等事业单位编制岗位',
    avgSalary: '5k-12k', competition: '高', growth: '稳定',
    traits: { stability: 0.9, income: 0.4, risk: 0.15, patience: 0.8, learning: 0.6, execution: 0.6, eq: 0.6, ambition: 0.4, social: 0.5 }
  },
  {
    id: 'state_owned', name: '国企/央企', category: '体制内', icon: '🏭',
    description: '大型国有企业，稳定与薪资兼顾',
    avgSalary: '7k-18k', competition: '高', growth: '平稳',
    traits: { stability: 0.85, income: 0.55, risk: 0.2, patience: 0.7, learning: 0.55, execution: 0.65, eq: 0.65, ambition: 0.5, social: 0.6 }
  },
  {
    id: 'graduate_study', name: '考研深造', category: '学业提升', icon: '📚',
    description: '攻读硕士/博士，提升学历竞争力',
    avgSalary: '暂缓就业', competition: '高', growth: '长期利好',
    traits: { stability: 0.5, income: 0.3, risk: 0.35, patience: 0.9, learning: 0.95, execution: 0.7, eq: 0.4, ambition: 0.6, social: 0.3 }
  },
  {
    id: 'academic_research', name: '学术研究', category: '学业提升', icon: '🔬',
    description: '高校、研究所从事学术研究',
    avgSalary: '8k-20k', competition: '极高', growth: '慢但深',
    traits: { stability: 0.6, income: 0.45, risk: 0.3, patience: 0.95, learning: 1, execution: 0.6, eq: 0.35, ambition: 0.55, social: 0.3 }
  },
  {
    id: 'internet_tech', name: '互联网/科技', category: '数字时代', icon: '💻',
    description: '产品、开发、运营、数据分析等',
    avgSalary: '10k-35k', competition: '极高', growth: '波动大',
    traits: { stability: 0.3, income: 0.85, risk: 0.6, patience: 0.5, learning: 0.85, execution: 0.75, eq: 0.5, ambition: 0.8, social: 0.4 }
  },
  {
    id: 'ai_emerging', name: 'AI/新兴科技', category: '数字时代', icon: '🤖',
    description: '人工智能、大模型、前沿科技领域',
    avgSalary: '15k-50k', competition: '极高', growth: '爆发期',
    traits: { stability: 0.25, income: 0.9, risk: 0.7, patience: 0.6, learning: 0.95, execution: 0.8, eq: 0.4, ambition: 0.85, social: 0.35 }
  },
  {
    id: 'corporate_general', name: '传统企业/文职', category: '企业就业', icon: '🏢',
    description: '行政、人事、财务、市场等通用岗位',
    avgSalary: '5k-12k', competition: '中', growth: '平稳',
    traits: { stability: 0.65, income: 0.5, risk: 0.25, patience: 0.6, learning: 0.5, execution: 0.6, eq: 0.65, ambition: 0.45, social: 0.55 }
  },
  {
    id: 'foreign_company', name: '外资企业', category: '企业就业', icon: '🌐',
    description: '外企管理培训生、专业岗位',
    avgSalary: '10k-25k', competition: '高', growth: '规范成长',
    traits: { stability: 0.55, income: 0.75, risk: 0.35, patience: 0.6, learning: 0.7, execution: 0.7, eq: 0.7, ambition: 0.7, social: 0.6 }
  },
  {
    id: 'sales_marketing', name: '销售/市场', category: '企业就业', icon: '📈',
    description: '销售代表、BD、品牌推广等',
    avgSalary: '6k-30k+', competition: '中', growth: '看业绩',
    traits: { stability: 0.35, income: 0.8, risk: 0.5, patience: 0.4, learning: 0.5, execution: 0.8, eq: 0.85, ambition: 0.85, social: 0.8 }
  },
  {
    id: 'finance', name: '金融/财会', category: '专业服务', icon: '💰',
    description: '银行、证券、会计、审计、投行',
    avgSalary: '8k-30k', competition: '高', growth: '看周期',
    traits: { stability: 0.55, income: 0.8, risk: 0.45, patience: 0.65, learning: 0.75, execution: 0.7, eq: 0.6, ambition: 0.75, social: 0.65 }
  },
  {
    id: 'law_legal', name: '法律/司法', category: '专业服务', icon: '⚖️',
    description: '律师、法务、司法辅助等',
    avgSalary: '8k-40k', competition: '高', growth: '经验驱动',
    traits: { stability: 0.6, income: 0.7, risk: 0.35, patience: 0.75, learning: 0.8, execution: 0.65, eq: 0.6, ambition: 0.7, social: 0.55 }
  },
  {
    id: 'healthcare', name: '医疗健康', category: '专业服务', icon: '⚕️',
    description: '医生、护士、药剂、健康管理',
    avgSalary: '6k-25k', competition: '中', growth: '长期向好',
    traits: { stability: 0.75, income: 0.6, risk: 0.2, patience: 0.8, learning: 0.8, execution: 0.7, eq: 0.65, ambition: 0.5, social: 0.45 }
  },
  {
    id: 'education', name: '教育培训', category: '专业服务', icon: '🎓',
    description: '教师、培训师、教辅、职业教育',
    avgSalary: '5k-18k', competition: '中高', growth: '政策敏感',
    traits: { stability: 0.7, income: 0.45, risk: 0.25, patience: 0.85, learning: 0.6, execution: 0.6, eq: 0.75, ambition: 0.4, social: 0.6 }
  },
  {
    id: 'media_content', name: '自媒体/内容创作', category: '数字时代', icon: '📱',
    description: '短视频、写作、播客、知识博主',
    avgSalary: '不稳定', competition: '中', growth: '头部效应',
    traits: { stability: 0.2, income: 0.7, risk: 0.75, patience: 0.5, learning: 0.6, execution: 0.7, eq: 0.6, ambition: 0.7, social: 0.55 }
  },
  {
    id: 'e_commerce', name: '电商/直播', category: '数字时代', icon: '🛒',
    description: '电商运营、直播带货、跨境电商',
    avgSalary: '6k-50k+', competition: '高', growth: '快速变化',
    traits: { stability: 0.25, income: 0.85, risk: 0.65, patience: 0.45, learning: 0.55, execution: 0.85, eq: 0.7, ambition: 0.8, social: 0.65 }
  },
  {
    id: 'freelance', name: '自由职业/创业', category: '自主经营', icon: '🚀',
    description: '创业、合伙、独立工作室',
    avgSalary: '极不稳定', competition: '中', growth: '高风险高回报',
    traits: { stability: 0.15, income: 0.75, risk: 0.9, patience: 0.55, learning: 0.65, execution: 0.85, eq: 0.55, ambition: 0.9, social: 0.5 }
  },
  {
    id: 'skilled_trade', name: '技能型蓝领', category: '技能就业', icon: '🔧',
    description: '电工、汽修、装修、高级技工',
    avgSalary: '6k-18k', competition: '低', growth: '稳定需求',
    traits: { stability: 0.6, income: 0.55, risk: 0.25, patience: 0.6, learning: 0.4, execution: 0.8, eq: 0.4, ambition: 0.4, social: 0.3 }
  },
  {
    id: 'manufacturing', name: '制造业/工程师', category: '实体产业', icon: '⚙️',
    description: '工厂技术、生产管理、品质工程',
    avgSalary: '6k-16k', competition: '中', growth: '平稳',
    traits: { stability: 0.7, income: 0.5, risk: 0.25, patience: 0.65, learning: 0.6, execution: 0.75, eq: 0.45, ambition: 0.45, social: 0.35 }
  },
  {
    id: 'logistics', name: '物流/供应链', category: '实体产业', icon: '🚚',
    description: '物流管理、仓储、供应链协调',
    avgSalary: '5k-15k', competition: '中', growth: '稳定',
    traits: { stability: 0.55, income: 0.45, risk: 0.3, patience: 0.55, learning: 0.45, execution: 0.75, eq: 0.5, ambition: 0.4, social: 0.4 }
  },
  {
    id: 'real_estate', name: '房地产/建筑', category: '实体产业', icon: '🏗️',
    description: '房产销售、建筑管理、工程造价',
    avgSalary: '5k-25k', competition: '中', growth: '周期性强',
    traits: { stability: 0.4, income: 0.7, risk: 0.55, patience: 0.45, learning: 0.45, execution: 0.7, eq: 0.7, ambition: 0.7, social: 0.65 }
  },
  {
    id: 'hospitality', name: '餐饮/旅游/服务', category: '服务业', icon: '🍽️',
    description: '餐饮管理、酒店管理、旅游服务',
    avgSalary: '4k-15k', competition: '中', growth: '平稳',
    traits: { stability: 0.45, income: 0.5, risk: 0.4, patience: 0.5, learning: 0.4, execution: 0.7, eq: 0.75, ambition: 0.45, social: 0.6 }
  },
  {
    id: 'nursing_care', name: '养老/护理', category: '服务业', icon: '🤝',
    description: '养老护理、家政、康复辅助',
    avgSalary: '5k-12k', competition: '低', growth: '需求增长',
    traits: { stability: 0.65, income: 0.4, risk: 0.2, patience: 0.8, learning: 0.45, execution: 0.65, eq: 0.7, ambition: 0.3, social: 0.45 }
  },
  {
    id: 'gig_economy', name: '灵活用工/过渡', category: '过渡选择', icon: '🛵',
    description: '外卖、快递、网约车，适合短期过渡',
    avgSalary: '5k-10k', competition: '低', growth: '有限',
    traits: { stability: 0.1, income: 0.35, risk: 0.3, patience: 0.2, learning: 0.2, execution: 0.5, eq: 0.3, ambition: 0.2, social: 0.2 }
  }
]

module.exports = { CAREERS }
