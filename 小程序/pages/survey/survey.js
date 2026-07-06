const {
  EDUCATION_OPTIONS, MAJOR_OPTIONS, STATUS_OPTIONS, CITY_OPTIONS,
  PERSONALITY_OPTIONS, SKILL_OPTIONS, FAMILY_WEALTH_OPTIONS, HOUSING_OPTIONS,
  FRIEND_CIRCLE_OPTIONS, MENTOR_OPTIONS, FAMILY_EXPECTATION_OPTIONS,
  LIFE_GOAL_OPTIONS, EXAM_OPTIONS, RELOCATE_OPTIONS, SKILL_STANDARDIZATION_OPTIONS,
  STEP_TITLES
} = require('../../utils/questions')
const { matchCareers } = require('../../utils/matcher')
const { searchMajors, getMajorByValue, getMajorCatalogLabel, getCatalogByEducation, getCategoryLabel, getCategoryFilterOptions, getCategoryFilterSublabel } = require('../../utils/majors/catalog')
const { PROVINCES, searchUniversities, getUniversity, TOTAL_COUNT } = require('../../utils/universities/index')

const DEFAULT_FORM = {
  age: 22,
  education: '',
  major: '',
  majorDetail: '',
  majorName: '',
  universityId: '',
  universityProvince: '',
  status: '',
  city: '',
  personality: '',
  riskTolerance: 3,
  patience: 3,
  creativity: 3,
  competitiveness: 3,
  independence: 3,
  cognition: 3,
  infoFilter: 3,
  antifragility: 3,
  emotionalCore: 3,
  skillStandardization: '',
  skillDepth: 3,
  closedLoop: 3,
  resultOriented: 3,
  learningAbility: 3,
  execution: 3,
  emotionalIQ: 3,
  physicalStamina: 3,
  skills: [],
  familyWealth: '',
  familySupport: 3,
  hasHousing: '',
  socialResource: 3,
  friendCircle: '',
  hasMentor: '',
  familyExpectation: '',
  lifeGoals: [],
  ambition: 3,
  stabilityPreference: 3,
  incomePreference: 3,
  financialPressure: 3,
  examIntention: [],
  willingToRelocate: '',
  willingToOvertime: 3
}

Page({
  data: {
    currentStep: 0,
    totalSteps: 7,
    progress: 14,
    stepInfo: STEP_TITLES[0],
    form: JSON.parse(JSON.stringify(DEFAULT_FORM)),
    educationOptions: EDUCATION_OPTIONS,
    majorOptions: MAJOR_OPTIONS,
    majorCategoryOptions: [],
    majorCategorySublabel: '按学科门类筛选',
    majorList: [],
    majorSearch: '',
    majorCategoryFilter: '',
    selectedMajor: null,
    majorCatalogCount: 0,
    majorCatalogLabel: '专业',
    statusOptions: STATUS_OPTIONS,
    cityOptions: CITY_OPTIONS,
    personalityOptions: PERSONALITY_OPTIONS,
    skillOptions: [],
    familyWealthOptions: FAMILY_WEALTH_OPTIONS,
    housingOptions: HOUSING_OPTIONS,
    friendCircleOptions: FRIEND_CIRCLE_OPTIONS,
    mentorOptions: MENTOR_OPTIONS,
    familyExpectationOptions: FAMILY_EXPECTATION_OPTIONS,
    lifeGoalOptions: [],
    examOptions: [],
    relocateOptions: RELOCATE_OPTIONS,
    skillStandardizationOptions: SKILL_STANDARDIZATION_OPTIONS,
    provinceOptions: PROVINCES.map(p => ({ value: p, label: p })),
    universitySearch: '',
    universityList: [],
    selectedUniversity: null,
    totalUniversityCount: TOTAL_COUNT
  },

  onLoad() {
    this.syncMultiOptions()
    this.refreshUniversityList()
    this.refreshMajorList()
  },

  refreshMajorList(overrides = {}) {
    const form = this.data.form
    const education = form.education
    const majorSearch = overrides.majorSearch !== undefined ? overrides.majorSearch : this.data.majorSearch
    const majorCategoryFilter = overrides.majorCategoryFilter !== undefined
      ? overrides.majorCategoryFilter
      : this.data.majorCategoryFilter
    const catalog = getCatalogByEducation(education)
    const categoryOptions = getCategoryFilterOptions(education)
    const validFilter = categoryOptions.some(o => o.value === majorCategoryFilter) ? majorCategoryFilter : ''
    const list = searchMajors(majorSearch, validFilter || null, education)
      .slice(0, 80)
      .map(m => ({
        value: m.value,
        label: m.label,
        category: m.category,
        categoryLabel: getCategoryLabel(m.category, education)
      }))
    const patch = {
      majorList: list,
      majorCatalogCount: catalog.length,
      majorCatalogLabel: getMajorCatalogLabel(education),
      majorCategoryOptions: categoryOptions,
      majorCategorySublabel: getCategoryFilterSublabel(education)
    }
    if (validFilter !== majorCategoryFilter) patch.majorCategoryFilter = ''
    this.setData(patch)
  },

  onMajorSearch(e) {
    const kw = e.detail.value
    this.setData({ majorSearch: kw })
    this.refreshMajorList({ majorSearch: kw })
  },

  selectMajorCategory(e) {
    const cat = e.currentTarget.dataset.value
    const val = this.data.majorCategoryFilter === cat ? '' : cat
    this.setData({ majorCategoryFilter: val })
    this.refreshMajorList({ majorCategoryFilter: val })
  },

  selectMajor(e) {
    const value = e.currentTarget.dataset.value
    const major = getMajorByValue(value, this.data.form.education)
    if (!major) return
    this.setData({
      'form.major': major.category,
      'form.majorDetail': major.value,
      'form.majorName': major.label,
      selectedMajor: {
        value: major.value,
        label: major.label,
        category: major.category,
        categoryLabel: getCategoryLabel(major.category, this.data.form.education)
      }
    })
  },

  clearMajor() {
    this.setData({
      'form.major': '',
      'form.majorDetail': '',
      'form.majorName': '',
      selectedMajor: null
    })
  },

  refreshUniversityList() {
    const { universitySearch, form } = this.data
    const province = form.universityProvince || ''
    const list = searchUniversities(universitySearch, province)
    this.setData({ universityList: list.slice(0, 100) })
  },

  onUniversitySearch(e) {
    this.setData({ universitySearch: e.detail.value })
    this.refreshUniversityList()
  },

  selectProvince(e) {
    const province = e.currentTarget.dataset.value
    const val = this.data.form.universityProvince === province ? '' : province
    this.setData({ 'form.universityProvince': val })
    this.refreshUniversityList()
  },

  selectUniversity(e) {
    const id = e.currentTarget.dataset.id
    const uni = getUniversity(id)
    this.setData({
      'form.universityId': id,
      selectedUniversity: uni
    })
  },

  clearUniversity() {
    this.setData({ 'form.universityId': '', selectedUniversity: null })
  },

  syncMultiOptions() {
    const { skills, lifeGoals, examIntention } = this.data.form
    const mapSelected = (options, selected) => options.map(i => ({
      value: i.value,
      label: i.label,
      selected: selected.indexOf(i.value) > -1
    }))
    this.setData({
      skillOptions: mapSelected(SKILL_OPTIONS, skills),
      lifeGoalOptions: mapSelected(LIFE_GOAL_OPTIONS, lifeGoals),
      examOptions: mapSelected(EXAM_OPTIONS, examIntention)
    })
  },

  updateProgress() {
    const { currentStep, totalSteps } = this.data
    this.setData({
      progress: Math.round(((currentStep + 1) / totalSteps) * 100),
      stepInfo: STEP_TITLES[currentStep]
    })
  },

  onAgeChange(e) {
    this.setData({ 'form.age': e.detail.value })
  },

  onSliderChange(e) {
    const field = e.currentTarget.dataset.field
    this.setData({ [`form.${field}`]: e.detail.value })
  },

  selectOption(e) {
    const { field, value } = e.currentTarget.dataset
    const update = { [`form.${field}`]: value }
    let educationGroupChanged = false

    if (field === 'education') {
      const prev = this.data.form.education
      const prevGroup = prev === 'college' ? 'college' : (prev === 'high_school' ? 'high_school' : (['bachelor', 'master', 'phd'].includes(prev) ? 'degree' : ''))
      const newGroup = value === 'college' ? 'college' : (value === 'high_school' ? 'high_school' : (['bachelor', 'master', 'phd'].includes(value) ? 'degree' : ''))
      educationGroupChanged = !!(prev && prevGroup !== newGroup)

      if (value === 'college') {
        update['form.universityId'] = 'other_college'
      } else if (value === 'high_school') {
        update['form.universityId'] = 'other_highschool'
        update['form.major'] = 'other'
        update['form.majorDetail'] = 'high_school'
        update['form.majorName'] = '暂无（在读高中/中专）'
      } else if (['bachelor', 'master', 'phd'].includes(value)) {
        const cur = this.data.form.universityId
        if (cur === 'other_college' || cur === 'other_highschool') {
          update['form.universityId'] = ''
        }
      }

      if (educationGroupChanged && value !== 'high_school') {
        update['form.major'] = ''
        update['form.majorDetail'] = ''
        update['form.majorName'] = ''
        update.majorCategoryFilter = ''
        update.majorSearch = ''
      }
    }

    this.setData(update, () => {
      if (field === 'education') {
        const uniId = this.data.form.universityId
        const isHighSchool = value === 'high_school'
        this.setData({
          selectedUniversity: uniId ? getUniversity(uniId) : null,
          selectedMajor: (isHighSchool || educationGroupChanged) ? null : this.data.selectedMajor
        })
        this.refreshUniversityList()
        this.refreshMajorList()
      }
    })
  },

  toggleMulti(e) {
    const { field, value } = e.currentTarget.dataset
    const list = [...this.data.form[field]]
    const index = list.indexOf(value)

    // 仅「暂无突出技能」互斥，其他技能可多选
    if (value === 'none') {
      this.setData({ [`form.${field}`]: index > -1 ? [] : ['none'] }, () => this.syncMultiOptions())
      return
    }

    const noneIdx = list.indexOf('none')
    if (noneIdx > -1) list.splice(noneIdx, 1)

    if (index > -1) list.splice(index, 1)
    else list.push(value)

    this.setData({ [`form.${field}`]: list }, () => this.syncMultiOptions())
  },

  validateStep(step) {
    const f = this.data.form
    const needMajor = ['college', 'bachelor', 'master', 'phd'].includes(f.education)
    const checks = {
      0: [
        [!f.education, '请选择学历'],
        [needMajor && !f.majorDetail, '请选择具体专业'],
        [['bachelor', 'master', 'phd'].includes(f.education) && !f.universityId, '请选择就读大学'],
        [!f.status, '请选择当前状态'],
        [!f.city, '请选择期望城市']
      ],
      1: [
        [!f.personality, '请选择性格类型']
      ],
      2: [
        [!f.skillStandardization, '请评估技能可替代性']
      ],
      3: [
        [f.skills.length === 0, '请选择至少一项技能']
      ],
      4: [
        [!f.familyWealth, '请选择家境水平'],
        [!f.hasHousing, '请选择住房情况']
      ],
      5: [
        [!f.friendCircle, '请选择社交圈子'],
        [!f.hasMentor, '请选择贵人情况'],
        [!f.familyExpectation, '请选择家庭期望']
      ],
      6: [
        [f.lifeGoals.length === 0, '请选择至少一个人生目标'],
        [!f.willingToRelocate, '请选择地域态度']
      ]
    }

    const stepChecks = checks[step] || []
    for (let i = 0; i < stepChecks.length; i++) {
      if (stepChecks[i][0]) {
        wx.showToast({ title: stepChecks[i][1], icon: 'none' })
        return false
      }
    }
    return true
  },

  nextStep() {
    if (!this.validateStep(this.data.currentStep)) return
    this.setData({ currentStep: this.data.currentStep + 1 })
    this.updateProgress()
    wx.pageScrollTo({ scrollTop: 0, duration: 200 })
  },

  prevStep() {
    this.setData({ currentStep: this.data.currentStep - 1 })
    this.updateProgress()
    wx.pageScrollTo({ scrollTop: 0, duration: 200 })
  },

  submitSurvey() {
    if (!this.validateStep(this.data.currentStep)) return

    wx.showLoading({ title: '正在预测未来...' })

    setTimeout(() => {
      const app = getApp()
      const result = matchCareers(this.data.form)
      wx.setStorageSync('userProfile', this.data.form)
      wx.setStorageSync('lastResult', result)
      app.globalData.lastProfile = this.data.form
      app.globalData.lastResult = result
      wx.hideLoading()
      wx.navigateTo({ url: '/pages/result/result' })
    }, 800)
  }
})
