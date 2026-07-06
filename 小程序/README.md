# 职途匹配 - 微信小程序

帮助用户在学历内卷、就业承压的时代，通过问卷测评匹配更适合自己的职业方向。

## 功能

- **3 步问卷**：采集年龄、学历、专业、技能、偏好等信息
- **智能匹配**：12+ 职业方向加权评分
- **路径对比**：考研 / 考公 / 考编 / 直接就业对比
- **未来展望**：3 年 / 5 年发展参考与风险提示
- **行动建议**：可执行的下一步计划

## 本地运行

1. 下载并安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 打开微信开发者工具，选择「导入项目」
3. 目录选择本项目文件夹 `e:\小程序`
4. AppID 可先使用测试号（touristappid）
5. 点击「编译」即可预览

## 项目结构

```
├── app.js / app.json / app.wxss   # 小程序入口
├── pages/
│   ├── index/                     # 首页
│   ├── survey/                    # 问卷页（7 步）
│   └── result/                    # 结果页
├── utils/
│   ├── careers.js                 # 职业数据
│   ├── matcher.js                 # 匹配算法
│   └── universities/            # 院校库（研招网 850+ 所）
├── scripts/
│   ├── yzw-schools.csv            # 研招网院校库原始数据
│   └── build-universities.js      # 院校库构建脚本
└── project.config.json
```

## 院校库数据

院校数据源自**研招网官方院校库**（与研途考研等平台同源）：
- 数据来源：https://yz.chsi.com.cn/sch/
- 原始 CSV：https://github.com/xx025/YanX/blob/main/assets/院校库.csv
- 当前收录 **852 所**硕士研究生招生单位 + 人工特色标注

重新构建院校库：
```bash
node scripts/build-universities.js
```

## 上线前待办

- [ ] 替换 `project.config.json` 中的真实 AppID
- [ ] 补充隐私政策与用户协议页面
- [ ] 接入云开发存储用户数据（可选）
- [ ] 定期更新职业数据与报录比参考值

## 免责声明

本小程序结果基于算法匹配，仅供参考，不构成职业建议。
