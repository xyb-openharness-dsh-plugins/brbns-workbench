# 小蓝宝 BrbnsPal · 开发需求基线（DEV-REQUIREMENTS）

> **诚实声明**：本需求基线由桌面研究与公开权威指南推演形成（**0 患者访谈 / 0 临床审核**）。强约束验收项同步冻结于 [DEV-REQUIREMENTS-2026-11-25.md](file:///Users/qinxiaoqiang/Downloads/brbns-workbench/docs/DEV-REQUIREMENTS-2026-11-25.md)，详细医学参数见 [CLINICAL_SPEC.md](file:///Users/qinxiaoqiang/Downloads/brbns-workbench/docs/CLINICAL_SPEC.md)。

## 1. 产品范围与功能需求（FR）

### FR-01 患者与家庭档案、TEK/TIE2 体细胞双突变与皮肤/胃肠道病灶分布原话
- 支持记录儿童青少年（`<18 岁`）与成人（`≥18 岁`）分群、皮肤静脉畸形分型（橡皮奶嘴样可压缩蓝疱 / 皮下深部包块 / 蓝黑斑点与掌跖痛性结节）、全胃肠道受累节段分布（胃 / 十二指肠 / 空肠 / 回肠 / 结直肠 / 食管）与肠道外脏器受累、标本来源（病灶组织高深度 NGS/ddPCR / 外周血阴性临床诊断）、`TEK`（`TIE2`）体细胞顺式双突变位点（如 `Y897` 联合 `R915C`/`R918C`/`L914F`）与等位基因突变频率 `VAF %`、红细胞输注与口服/静脉补铁史及 LIC 凝血状态。
- 内置典型演示档案（儿童重度小肠多发 BRBNS 服用西罗莫司止血脱输血随访、青年多发消化道 BRBNS 合并慢性消耗性 LIC 行双气囊小肠镜泡沫硬化套扎及围术期 LMWH 桥接、学龄前早发型基线胶囊内镜与铁剂随访），并支持「＋ 新建档案」。
- 病理与内镜原话区明确提示“外周血测序阴性不能排除体细胞嵌合 BRBNS；本台仅照录医生、内镜与分子病理原话，不做自动诊断或疗效判定”。

### FR-02 4 组 8 项核心指标（3D 翻转卡）与归一化一图秀
- 完整支持以下 4 组 8 项核心指标的录入、3D 翻转卡与 5 刻度归一化一图秀展示：
  1. **贫血与铁储备防线组**：`HEMOGLOBIN`（血红蛋白 `g/L`，正常 `120–160`，`< 80` 重度贫血红线）、`FERRITIN`（血清铁蛋白 `ng/mL`，正常 `30.0–200.0`，`< 15.0` 绝对缺铁性贫血确诊红线）。
  2. **LIC 凝血与消耗防线组**：`D_DIMER`（D-二聚体 `μg/mL FEU`，正常 `0.00–0.50`，`> 5.00` 高活动度 LIC）、`FIBRINOGEN`（血浆纤维蛋白原 `g/L`，正常 `2.00–4.00`，`< 1.00 g/L` 为重度消耗性 LIC 围内镜/围手术期危急大出血红线）。
  3. **西罗莫司 TDM 与代谢安全组**：`SIROLIMUS_TROUGH`（西罗莫司全血谷浓度 `ng/mL`，目标 `5.0–15.0`，`> 20.0` 毒性危急高值）、`TRIGLYCERIDES`（空腹甘油三酯 `mmol/L`，正常 `0.40–1.70`，`> 5.60` 3 级重度升高防急性胰腺炎）。
  4. **消化道病灶负荷与出血评估组**：`GI_LESION_COUNT`（内镜可视胃肠道脉管病灶总数 `个`，`> 20` 弥漫多发受累）、`GI_BLEED_SCORE`（消化道出血与便潜血临床分级评分 `0–4 分` 离散量表，`≥ 3` 持续显性出血/需输血或合并肠套叠急腹症）。
- 一图秀具备横向指标复选胶囊、系列图例（Legend）、5 档日期刻度、曲线末点右侧去重叠数值标签及底部治疗事件泳道；**`GI_BLEED_SCORE` 在一图秀中必须渲染为离散圆点（discrete dots，无折线连接）**。

### FR-03 治疗历程与专科 `<dialog>` 落库
- 治疗历程页顶部与底部均配置 `data-action="add-treatment"` 按钮，打开 BRBNS 专科 `<dialog>` 并持久化写入 SQLite。
- 覆盖 5 大核心干预：西罗莫司（Sirolimus 口服溶液/片剂与全血谷浓度 TDM 记录）、消化内镜微创治疗（双气囊小肠镜/胃结肠镜下聚多卡醇泡沫硬化 EIS、橡皮圈/尼龙绳套扎 EBL、钛夹夹闭、氩离子凝固术 APC）、保肠原则外科切除（肠套叠复位/楔形切除/病灶剥除，严禁盲目长段切肠）、静脉/口服铁剂与红细胞输注支持、局部血管内凝血（LIC）低分子肝素（LMWH）围术期抗凝与体表病灶硬化激光。

### FR-04 西罗莫司安全监测、慢流脉管 LIC 与小肠套叠急症专护
- 提供西罗莫司全血谷浓度（`5–15 ng/mL` 清晨服药前采血）、空腹甘油三酯/肝肾血象监测节奏、口腔阿弗他溃疡无酒精含漱护理、高热感染期临时停药沟通、禁种减毒活疫苗与 PCP 预防核对表。
- 提供慢流静脉畸形围内镜/围手术期 LIC 凝血核对红线卡（术前必核 D-二聚体与纤维蛋白原，`< 1.0 g/L` 危急大出血警示与 LMWH 桥接提示）。
- 提供急性小肠套叠（突发阵发性剧烈腹痛、呕吐、果酱样血便、腹部包块）与消化道大出血急诊识别卡。

### FR-05 临床试验四段链路（37 条实采快照）
- 对接 `data/trials.json`、`research/brbns/trials.sqlite` 与 `research/trials-snapshot.json`（37 条真实试验，含中国研究中心 6 条如 `NCT03767660`、`NCT02716545`）。
- 卡片完整呈现三要素 + `.tc-score` 符合度方块；`public/trial-match.js` 对健康受试者（`healthyVolunteers: true`）与预防性疫苗研究硬性判定 `{ pct: 0, tier: '硬性条件不满足' }` 并配齐回归单测。

### FR-06 疾病概要与复诊导出
- 顶栏单一 `#btn-primer`（`data-primer-open`）打开整页四段疾病概要（`definition` → `evidence` → `landscape` → `trend`），使用非肿瘤罕见慢性病标准出口句，趋势段零违禁词，链接全部 HTTP 200 可达。
- 复诊导出自动排除私密感受隔离区记录。

## 2. 非功能与门禁需求（NFR）
- 命名空间统一：`scripts/migrate-public.mjs` 与 `public/app.js` 一致使用 `window.BRBNS_APP`；路由前缀 `/brbns`；`cordis.patch.yml` 使用 `dshHomePath('brbns')`。
- `package.json` `check` 以 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .` 开头（未定义 CSS 类 ≤ 2），零模板底本或他病种残留。
