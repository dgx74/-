// 包分配/定向/行业垄断型培养项目
const GUARANTEED_PROGRAMS = [
  { uniId: 'nudt', majors: ['engineering', 'science'], type: '军校', careers: ['civil_service', 'state_owned'], boost: 25, desc: '军校毕业分配军队或国防系统，稳定性极高' },
  { uniId: 'npu', majors: ['engineering'], type: '军工航天', careers: ['state_owned', 'manufacturing', 'academic_research'], boost: 22, desc: '航空航天军工方向，央企研究所对口率高' },
  { uniId: 'buaa', majors: ['engineering'], type: '军工航天', careers: ['state_owned', 'manufacturing'], boost: 20, desc: '航空航天特色，国防科工系统认可度高' },
  { uniId: 'bupt', majors: ['engineering'], type: '行业垄断', careers: ['internet_tech', 'state_owned'], boost: 18, desc: '通信运营商、设备商校招主场，信息通信行业认可极高' },
  { uniId: 'xidian', majors: ['engineering'], type: '行业垄断', careers: ['internet_tech', 'state_owned'], boost: 16, desc: '电子信息技术特色，华为中兴等校招重镇' },
  { uniId: 'cauc', majors: ['engineering'], type: '民航包分配', careers: ['state_owned', 'logistics'], boost: 28, desc: '民航局直属，空管/机务/签派等方向就业极稳' },
  { uniId: 'swjtu', majors: ['engineering'], type: '铁路系统', careers: ['state_owned', 'logistics'], boost: 22, desc: '轨道交通黄埔军校，铁路/地铁系统对口' },
  { uniId: 'bjtu', majors: ['engineering'], type: '铁路系统', careers: ['state_owned', 'logistics'], boost: 20, desc: '交通铁路特色，铁路局/工程局认可' },
  { uniId: 'cup', majors: ['engineering', 'science'], type: '石油系统', careers: ['state_owned', 'manufacturing'], boost: 22, desc: '三桶油校招核心院校，石化系统稳定' },
  { uniId: 'swpu', majors: ['engineering'], type: '石油系统', careers: ['state_owned'], boost: 18, desc: '西南石油特色，油气行业对口' },
  { uniId: 'ncepu', majors: ['engineering'], type: '电力系统', careers: ['state_owned'], boost: 24, desc: '电力行业校招主场，电网公司高度认可' },
  { uniId: 'ctgu', majors: ['engineering'], type: '电力水利', careers: ['state_owned', 'public_institution'], boost: 18, desc: '水利水电特色，三峡/电网/水利系统' },
  { uniId: 'bnu', majors: ['education'], type: '公费师范', careers: ['education', 'public_institution'], boost: 26, desc: '部属公费师范生，毕业回生源地任教有编' },
  { uniId: 'ecnu', majors: ['education'], type: '公费师范', careers: ['education', 'public_institution'], boost: 26, desc: '华东师大公费师范，长三角教师编优势' },
  { uniId: 'ccnu', majors: ['education'], type: '公费师范', careers: ['education', 'public_institution'], boost: 24, desc: '华中师大公费师范，中部省份教师编' },
  { uniId: 'snnu', majors: ['education'], type: '公费师范', careers: ['education', 'public_institution'], boost: 24, desc: '陕师大公费师范，西部基础教育主力' },
  { uniId: 'swu', majors: ['education'], type: '公费师范', careers: ['education', 'public_institution'], boost: 22, desc: '西南大学师范公费，西南地区教师编' },
  { uniId: 'nenu', majors: ['education'], type: '公费师范', careers: ['education', 'public_institution'], boost: 22, desc: '东北师大公费师范，东北教师编' },
  { uniId: 'ppsuc', majors: ['law'], type: '公安系统', careers: ['civil_service'], boost: 30, desc: '公安类院校，入警率极高，毕业即公务员' },
  { uniId: 'cjlu', majors: ['law'], type: '公安系统', careers: ['civil_service'], boost: 22, desc: '司法行政系统特色培养' },
  { uniId: 'fmmu', majors: ['medicine'], type: '军医定向', careers: ['healthcare', 'public_institution'], boost: 25, desc: '军医大学毕业分配军队医院或卫生系统' },
  { uniId: 'bfsu', majors: ['liberal_arts'], type: '部委直属', careers: ['civil_service', 'foreign_company'], boost: 18, desc: '外交部/商务部/央视等小语种人才定向输送' },
  { uniId: 'sisu', majors: ['liberal_arts'], type: '部委直属', careers: ['civil_service', 'foreign_company'], boost: 16, desc: '外语特色，涉外机构/外企认可' },
  { uniId: 'cufe', majors: ['business'], type: '行业垄断', careers: ['finance', 'civil_service'], boost: 20, desc: '财政金融系统、四大行总行校招重镇' },
  { uniId: 'uibe', majors: ['business'], type: '行业垄断', careers: ['finance', 'foreign_company'], boost: 18, desc: '外贸金融特色，券商基金认可' },
  { uniId: 'cafa', majors: ['art'], type: '行业特色', careers: ['media_content', 'freelance', 'education'], boost: 16, desc: '顶尖艺术院校，文艺系统/设计行业高度认可' },
  { uniId: 'cafuc', majors: ['engineering'], type: '民航包分配', careers: ['state_owned', 'logistics'], boost: 26, desc: '民航飞行/空管定向，航空公司对口' }
]

module.exports = { GUARANTEED_PROGRAMS }
