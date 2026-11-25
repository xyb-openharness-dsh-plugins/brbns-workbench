# 小蓝宝 BrbnsPal · 临床参考数据与试验快照说明（CLINICAL-DATA）

> **诚实声明**：**0 患者访谈 / 0 临床审核**。本工作台所含医学分类参考与临床试验快照仅用于患者与家庭信息整理、纵向趋势记录与复诊准备，**所有临床试验登记状态未核实，不代表入组资格，请以官方登记页及多学科主诊医生评估为准**。

## 1. 临床参考规范清单

| 机构 | 文件名 | 版本 / 年份 | 原件获取状态 | 本台用途与边界 |
|---|---|---|---|---|
| ISSVA（国际脉管异常研究学会） | *ISSVA Classification for Vascular Anomalies*（慢流速静脉畸形 VM / BRBNS 综合征分类与 LIC 共识） | 2018–2024 分类框架 | **官方入口已核**（`https://www.issva.org/classification`） | 对齐 BRBNS 慢流速静脉畸形分类、皮肤/胃肠道/深部脏器受累分布及局部血管内凝血（D-二聚体/纤维蛋白原）记录字段 |
| NIH / NLM MedlinePlus & Soblet et al. | *TEK Gene (TIE2 receptor tyrosine kinase)* & *Somatic TEK (TIE2) Double Mutations in BRBNS* | 2017–2024 公开全文 | **已取得公开全文**（`https://medlineplus.gov/genetics/gene/tek/` & `https://www.ncbi.nlm.nih.gov/medgen/C0206733`） | 对齐 *TEK*/*TIE2* 体细胞顺式双突变（如 `Y897` + `R915C`/`R918C`/`L914F`）、病灶组织高深度 NGS/ddPCR 诊断原则与外周血假阴性提示 |
| U.S. FDA & 国际/国内 BRBNS 西罗莫司专家共识 | *Rapamune (sirolimus) NDA 021083 Prescribing Information* & 西罗莫司治疗 BRBNS 前瞻性研究（`NCT03767660` / VASE `NCT02638389`） | 2012–2025 官方入口 | **官方入口已核**（`https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&varApplNo=021083`） | 对齐儿童/成人西罗莫司给药剂量、全血谷浓度（`5–15 ng/mL`）TDM 采血规范、空腹甘油三酯/口腔黏膜炎/感染/禁活疫苗安全核对项 |
| 国家卫健委等五部门 | 《第一批罕见病目录》第 57 号 &《罕见病诊疗指南（2019 年版）》蓝色橡皮疱样痣综合征 | 2018 / 2019 公开指南 | **公开指南口径已核** | 对齐胶囊内镜/双气囊小肠镜评估、内镜下硬化/套扎/钛夹/APC 止血、保肠原则外科手术（防短肠综合征）与补铁输血管理维度 |
| ClinicalTrials.gov | API v2 真实检索快照（`data/trials.json` & `research/brbns/`） | 快照日期 `2026-11-25` | **已取得真实 API 快照（37 条）** | 支撑本台离线临床试验检索、三要素 + `.tc-score` 评分方块对照与健康受试者/预防性疫苗硬性排除 |

## 2. 4 组 8 项核心指标参考口径（仅供记录对照，不作诊断依据）

| 组别 | 指标代码 | 指标名称 | 单位 | 参考区间 | 关键预警/危急阈值与记录说明 |
|---|---|---|---|---|---|
| 贫血与铁储备防线 | `HEMOGLOBIN` | 血红蛋白（Hb） | `g/L` | `120 – 160` | `80 – 119` 轻中度贫血（提示胃肠道静脉畸形隐匿失血）；**`< 80` 为重度贫血危急阈值**（`< 60–70` 常需评估输血与活动性出血） |
| 贫血与铁储备防线 | `FERRITIN` | 血清铁蛋白 | `ng/mL` | `30.0 – 200.0` | `15.0 – 29.9` 铁储备不足；**`< 15.0` 为绝对缺铁性贫血确诊阈值**（`< 10.0` 重度铁耗竭，常需静脉补铁支持） |
| LIC 凝血与消耗防线 | `D_DIMER` | D-二聚体（定量 FEU） | `μg/mL FEU` | `0.00 – 0.50` | `0.51 – 5.00` 慢流静脉畸形内微血栓纤溶活跃（慢性 LIC）；**`> 5.00` 为高活动度 LIC**，内镜或手术前须联合纤维蛋白原评估 LMWH 桥接 |
| LIC 凝血与消耗防线 | `FIBRINOGEN` | 血浆纤维蛋白原 | `g/L` | `2.00 – 4.00` | `1.00 – 1.99` 凝血因子消耗预警；**`< 1.00 g/L` 为重度消耗性 LIC 危急低值**（围内镜套扎/外科手术失控性大出血与 DIC 高危） |
| 西罗莫司 TDM 与代谢安全 | `SIROLIMUS_TROUGH` | 西罗莫司全血谷浓度 | `ng/mL` | `5.0 – 15.0` | `< 5.0` 浓度偏低（警惕出血复发）；`15.1 – 20.0` 浓度偏高；**`> 20.0` 为药物毒性危急高值**（须清晨服药前空腹采血） |
| 西罗莫司 TDM 与代谢安全 | `TRIGLYCERIDES` | 空腹甘油三酯 | `mmol/L` | `0.40 – 1.70` | `1.71 – 5.60` 为 1–2 级高甘油三酯血症；**`> 5.60` 为 3 级重度升高**（`> 11.30` 极高急性胰腺炎风险） |
| 消化道病灶负荷与出血评估 | `GI_LESION_COUNT` | 内镜可视胃肠道脉管病灶总数 | `个` | `0`（目标无活动性高危病灶） | `1 – 20` 轻中度负荷；**`> 20` 为弥漫多发性全消化道受累**（照录胶囊内镜/双气囊小肠镜/胃结肠镜清点数） |
| 消化道病灶负荷与出血评估 | `GI_BLEED_SCORE` | 消化道出血与便潜血分级评分（离散型） | `分`（0–4） | `0`（便色正常且潜血阴性） | `1` 仅便潜血阳性；`2` 间断黑便/便血；**`≥ 3` 为持续显性出血致 Hb 骤降/需输血或 `4` 致命大出血/合并急性肠套叠**（一图秀离散圆点展示） |

## 3. 临床试验快照实测统计（2026-11-25）

通过 `node scripts/fetch-brbns-trials-2026.mjs` 从 ClinicalTrials.gov API v2（`https://clinicaltrials.gov/api/v2/studies`）实测拉取，并经 `node scripts/check-trial-snapshot.mjs .` 校验通过（`CHECK .../research/brbns: records=37/37 sourceStatuses=7` → `PASS snapshot consistency: 1 snapshot(s)`）：

- **快照日期**：`2026-11-25`（拉取时间 UTC：`2026-11-25T12:45:49.510Z`）
- **去重并剔除健康受试者/预防性疫苗/非脉管畸形杂项后有效条数**：**37 条**
- **研究类型分布**：干预性研究（`INTERVENTIONAL`）30 条、观察性研究（`OBSERVATIONAL`）7 条
- **招募状态分布**：`COMPLETED` 13 条、`RECRUITING` 8 条、`UNKNOWN` 6 条、`NOT_YET_RECRUITING` 6 条、`ACTIVE_NOT_RECRUITING` 2 条、`WITHDRAWN` 1 条、`TERMINATED` 1 条
- **临床分期分布**：`PHASE2` 16 条、`PHASE3` 6 条、`PHASE4` 3 条、`PHASE1` 1 条、`N/A` 或 `NA` 13 条
- **中国研究中心参与**：**6 条**（含西罗莫司直接治疗 BRBNS 与静脉畸形研究 `NCT03767660`、胃肠道脉管畸形复发性小肠出血内镜治疗研究 `NCT02716545`、胃肠道脉管畸形小肠出血靶向研究 `NCT02707484` / `NCT02301949`、儿童复杂脉管异常西罗莫司研究 `NCT04598204`、依维莫司治疗脉管畸形 `NCT07037238`）
- **产物完整性校验**：
  - `data/trials.json`（37 条，与 `research/trials-snapshot.json` 同源一致）
  - `research/brbns/trials.jsonl`（SHA-256: `9e90a1203a66249a7a820c3cfe93074021fd24254ebb6dcab128ab3d968f2891`）
  - `research/brbns/trials.sqlite`（SHA-256: `21b5a041d4395d3cf5df5939a6d94c2231ab7ca1f2525fb268382e324311bc28`）
  - `research/brbns/manifest.json`
  - `research/brbns/SUMMARY.md`
  - `research/trials-snapshot.json`

## 4. 刷新与过期策略

- 建议每 30–90 天重新运行 `node scripts/fetch-brbns-trials-2026.mjs` 与 `node scripts/check-trial-snapshot.mjs .` 刷新快照；
- 超过 90 天未刷新时，界面在「临床试验」与「设置 · 临床参考数据包」中温和提示快照日期已较久，建议点击官方 ClinicalTrials.gov 链接核对最新招募状态。
