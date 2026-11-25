# 小蓝宝 BrbnsPal · 蓝色橡皮疱样痣综合征（BRBNS）临床与数据规范（CLINICAL_SPEC）

> **诚实与边界声明**：**0 患者访谈 / 0 临床审核**。本规范基于国际脉管异常研究学会（ISSVA）分类、*TEK*（*TIE2*）体细胞双突变分子遗传学权威研究（Soblet et al., *J Invest Dermatol* 2017）、mTOR 抑制剂西罗莫司（Sirolimus）治疗 BRBNS 消化道出血与脉管畸形临床共识、中国《第一批罕见病目录》（第 57 号）诊疗规范及 ClinicalTrials.gov API v2 实采数据整理，仅用于支持本机优先的患者与家庭记录、指标趋势可视化与复诊沟通准备（第 ① 层原话照录 + 第 ② 层公开医学背景解释），**绝不替代临床诊断、基因报告判读、内镜/外科手术指征或个体化给药/停药决策（第 ③ 层归消化内镜、血管畸形外科、血液凝血与儿科多学科主诊医生）**。

---

## 1. 疾病定位与权威指南文献综述

### 1.1 疾病命名、目录编码与核心病理机制
- **中文标准名称**：蓝色橡皮疱样痣综合征 / 蓝橡皮奶嘴样痣综合征（又称 Bean 综合征；工作台名称：**小蓝宝 BrbnsPal**，路由标识：`brbns`，全局命名空间：`window.BRBNS_APP`）
- **英文标准名称**：Blue Rubber Bleb Nevus Syndrome（**BRBNS**，亦称 Bean Syndrome）
- **权威目录与疾病编码**：
  - **中国《第一批罕见病目录》**（国家卫健委等五部门，2018 年 5 月发布）：**第 57 号**（罕见病工作台序号 **#10**）
  - **Orphanet 编码**：`ORPHA:1059`（Blue rubber bleb nevus syndrome）
  - **OMIM 条目**：`%112200`（BRBNS 表型）；致病基因 *TEK*（`*600221`，位于染色体 `9p21.2`，编码内皮细胞酪氨酸激酶受体 **TIE2**）
  - **ICD-10 / ICD-11 参考编码**：`Q82.5`（先天性非肿瘤性痣/皮肤脉管畸形）、`D18.0`（血管瘤与静脉畸形，任何部位）、`K55.2` / `K92.2`（消化道脉管畸形与消化道出血）、ICD-11 `LC50.1`
- **ISSVA 脉管异常分类定位（2018 修订 / 2024 更新）**：
  - 在国际脉管异常研究学会（ISSVA）分类体系中，BRBNS 被明确归类为**慢流速脉管畸形（Slow-flow vascular malformations）→ 静脉畸形（Venous Malformations, VM）**中的特殊综合征亚型，而非真正意义上的增殖性“血管瘤（Hemangioma）”。
- **分子病理机制（*TEK* / *TIE2* 体细胞双突变，Somatic Double Mutations）**：
  - 里程碑分子遗传学研究（Soblet et al., *J Invest Dermatol* 2017, PMID: 27895300）证实：绝大多数散发性 BRBNS 由受累内皮细胞内 **TEK（编码 TIE2 受体）基因发生体细胞顺式（in *cis*）双突变（Somatic Double-hit / Cis-acting Double Mutations）** 所致。
  - **常见热点突变组合**：以 **`p.Tyr897`（如 `T1105N-T1106P`、`Y897F`、`Y897C`、`Y897S`）联合 `p.Arg915Cys (R915C)`、`p.Arg918Cys (R918C)` 或 `p.Leu914Phe (L914F)`** 最为典型。不同病灶通常共享相同的双突变单倍型（提示源自同一体细胞嵌合祖细胞克隆迁移或局部播散）。
  - **下游通路激活**：TIE2 受体在无配体（Angiopoietin-1/2）结合状态下发生持续自磷酸化，过度激活下游 **PI3K–AKT–mTOR** 信号通路与 MAPK 通路，导致静脉内皮细胞存活失调、管腔囊状扩张与平滑肌细胞周细胞覆盖缺失，在皮肤、全消化道（尤其小肠与结肠）及多脏器形成多发性、易破裂渗血的蓝色静脉畸形结节。
- **核心诊断盲区警示**：
  - 因 *TEK* 突变为**受精卵后体细胞嵌合突变（Somatic Mosaicism）**，**外周血常规全外显子测序（WES）通常呈阴性**；分子确诊需采集**皮肤或胃肠道静脉畸形病灶组织**（手术切除或活检标本）行**高深度靶向二代测序（Deep NGS，常 ≥500×–2000×）或微滴式数字 PCR（ddPCR）**（等位基因突变频率 VAF 常为 `1%–25%`）。临床诊断主要依靠特征性皮肤蓝色橡皮奶嘴样可压缩静脉畸形合并全消化道多发紫蓝色脉管结节与慢性缺铁性贫血。

### 1.2 核心循证医学依据（4 大临床共识与里程碑文献）
1. **Soblet et al., *J Invest Dermatol* 2017 (PMID: 27895300) & ISSVA 2018/2024 国际脉管异常分类**：
   - 确立 BRBNS 为 *TEK*/*TIE2* 体细胞双突变驱动的慢流速多灶性静脉畸形综合征，区别于常染色体显性遗传皮肤黏膜静脉畸形（VMCM，常为胚系 *TEK* `R849W` + 体细胞二次打击）与普通孤立性静脉畸形（常为单一体细胞 `L914F`）。
   - 界定皮肤病灶三联经典外观：① 暗蓝色/紫黑色橡皮奶嘴样（Rubber-bleb）可压缩隆起结节（按压排空后呈皱缩袋状，松手缓慢性再充盈）；② 皮下深部蓝紫色囊性包块；③ 不规则蓝黑色斑疹或角化过度结节（好发于躯干、四肢及掌跖部，掌跖病灶踩踏摩擦易痛）。
2. **mTOR 抑制剂西罗莫司（Sirolimus / Rapamycin）治疗 BRBNS 消化道出血与重度贫血国际/国内临床研究（Yuksekkaya et al., *Pediatrics* 2012；周佳亮/北京协和医院及国内多中心前瞻性队列 `NCT03767660`；VASE III 期研究 `NCT02638389`）**：
   - 西罗莫司通过特异性抑制 PI3K–AKT–**mTORC1** 下游通路，显著抑制异常静脉内皮增殖与血管渗漏。
   - 临床证据表明：口服西罗莫司可在启动后 **1–3 个月内显著减少或阻断消化道慢性隐匿/显性出血，使血红蛋白（Hb）由重度贫血（`<60–80 g/L`）稳步回升至正常范围（`>110–120 g/L`），摆脱长期频繁红细胞输注与静脉补铁依赖**，并缩小胃肠道及皮肤静脉畸形结节体积、降低 D-二聚体水平。
   - **治疗药物监测（TDM）共识**：起始剂量儿童常按 **`0.8 mg/m²` 口服 q12h（或 `1.0–1.6 mg/m²/d` 分 1–2 次）**、成人 **`1–2 mg/d`**；稳态全血谷浓度（Trough Level）目标区间为 **`5–15 ng/mL`**（急性出血控制期常维持 `8–12 ng/mL` 或 `5–10 ng/mL`，血红蛋白稳定达标后国内多中心经验常探索下调至低谷浓度 `3–8 ng/mL` 维持以减少高脂血症、口腔溃疡与感染风险；须警觉**擅自停药后消化道出血极易在数周至数月内复发**）。
3. **消化内镜（胶囊内镜 + 小肠镜/胃结肠镜）微创止血与保肠外科切除策略（国家卫健委《罕见病诊疗指南（2019 年版）》第 57 号蓝色橡皮疱样痣综合征）**：
   - **全消化道评估**：胃镜 + 结肠镜评估上下消化道；**小肠胶囊内镜（VCE）** 是排查空肠/回肠隐匿病灶的首选无创手段；**双气囊/单气囊小肠镜（DBE/SBE）** 兼具深部小肠直视诊断与内镜下治疗价值。
   - **内镜下干预**：针对活动性出血、体积较大或有蒂病灶，可施行**内镜下套扎术（EBL）**、**聚多卡醇/桂醇泡沫硬化剂注射（EIS）**、**钛夹夹闭（Hemoclips）**、**尼龙绳套扎（Endoloop）** 或 **氩离子凝固术（APC）**（注意小肠壁薄，全层跨壁型病灶行电凝或深度硬化须极度警惕迟发性穿孔）。
   - **外科保肠手术（Bowel-sparing Resection）**：仅在发生**小肠套叠（Intussusception，以肠壁静脉畸形为套叠起点）**、肠梗阻、肠穿孔、内镜无法到达的致命性大出血或局灶极高密度病灶时采用；原则上优先行**术中内镜联合肠壁楔形切除/病灶剥除术**，严禁盲目广泛切除小肠以防短肠综合征（SBS）。
4. **慢流速静脉畸形相关性局部血管内凝血（Localized Intravascular Coagulopathy, LIC）诊治共识（Dompmartin et al., *Arch Dermatol* 2008 & ISSVA 凝血工作组）**：
   - 广泛或多发静脉畸形腔内血流缓慢淤滞，持续激活凝血级联并形成微血栓（后期钙化形成**静脉石 Phleboliths**），导致**D-二聚体（D-Dimer）持续显著升高**与**纤维蛋白原（Fibrinogen）慢性消耗性下降**（即 **LIC**）。
   - 当 **`D_DIMER > 1.0–5.0 μg/mL FEU` 伴 `FIBRINOGEN < 1.5–1.0 g/L`** 时，若未经纠正直接进行内镜套扎/硬化或外科开腹手术，极易诱发**围手术期失控性大出血或进展为全身弥散性血管内凝血（DIC）**；围手术期/疼痛性血栓发作期须由血液与脉管团队评估**低分子肝素（LMWH，如依诺肝素）**抗凝与纤维蛋白原/冷沉淀替代支持。

---

## 2. 患者与家庭档案模型（Patient / Family Profile Schema）

Builder 在 SQLite（如 `subjects` + `brbns_profiles` / `brbns_genetics` / `gi_endoscopy_assessments` 表）与档案抽屉/页面中，应完整承载以下 BRBNS 专属结构化字段（严禁遗留任何他病种肿瘤分级、PIK3CA 过度生长或内分泌字段）：

### 2.1 核心档案字段定义

| 字段分组 | 字段名（建议键名） | 数据类型 / 枚举值 | 临床意义与展示要求 |
|---|---|---|---|
| **人群与起病阶段** | `age_group` | `'pediatric'`（儿童青少年 `<18 岁`，标注起病年龄如新生儿/婴幼儿期） \| `'adult'`（成人 `≥18 岁`） | 皮肤病灶多在出生时或幼年即出现，消化道出血与严重缺铁性贫血常在儿童期至青年期逐步显现；决定西罗莫司体表面积（BSA `m²`）给药剂量与生长发育监测 |
| **皮肤静脉畸形分型与分布** | `cutaneous_distribution` | JSON 对象：`{ lesionType: 'rubber_bleb'\|'deep_subcutaneous'\|'blue_black_macule'\|'mixed', sites: ['trunk','limbs','palms_soles','head_neck','oral_mucosa'], approxCount: number, plantarPain: boolean }` | 记录经典橡皮奶嘴样可压缩蓝疱、掌跖受压疼痛结节、口腔唇舌黏膜蓝紫色结节及体表大致数量区间（如 `<10 个`、`10–50 个`、`>50 个`） |
| **胃肠道受累节段分布** | `gi_segment_distribution` | JSON 数组：`['stomach', 'duodenum', 'jejunum', 'ileum', 'colon_rectum', 'esophagus']` | **小肠（空肠 `jejunum` 与回肠 `ileum`）是 BRBNS 最核心、最易漏诊的受累部位**，其次为结直肠与胃；原话照录胶囊内镜/小肠镜/胃结肠镜所见各段病灶个数与最大径（mm） |
| **肠道外深部脏器受累** | `extra_gi_organs` | JSON 数组：`['none', 'liver_spleen', 'cns_brain_spine', 'airway_larynx_pleura', 'joint_muscle_bone', 'bladder_genitourinary']` | 少数重度患者合并脑/脊髓硬膜外静脉畸形（需防压迫或出血）、咽喉气道/胸膜病灶（呼吸受限或血胸）、骨关节肌肉内病灶（伴静脉石疼痛）或膀胱血尿 |
| **TEK / TIE2 基因检测状态** | `tek_genetic_status` + `tek_variants` + `sample_source` | `sample_source`: `'lesion_tissue_ngs'`（病灶组织高深度 NGS/ddPCR）\| `'blood_neg_clinical'`（外周血阴性·临床确诊）\| `'not_tested'`；`tek_variants`: 字符串（如 `TEK c.2690A>T (p.Tyr897Phe) + c.2743C>T (p.Arg915Cys) 顺式双突变, VAF 8.6%`） | 突出提示 **TEK/TIE2 体细胞双突变仅存在于受累脉管内皮组织，外周血阴性绝不排除 BRBNS**；仅原话照录检测机构、双突变位点与 VAF%，不做致病性自动判读 |
| **输血依赖与补铁病史** | `transfusion_iron_history` | 结构化对象：`{ lifetimeRbcUnits: number, recent6mTransfusions: number, baselineLowestHb: number, ironRegimen: 'oral_iron'\|'iv_iron_sucrose_carboxymaltose'\|'both'\|'none', melenaHistory: boolean, intussusceptionHistory: boolean }` | 记录历史最低血红蛋白（如 `42 g/L`）、近半年红细胞输注次数/单位数、口服（琥珀酸亚铁/多糖铁）或静脉补铁（蔗糖铁/羧基麦芽糖铁）方案，以及既往黑便/便血或**小肠套叠急腹症史** |
| **LIC 凝血与静脉石状态** | `lic_coagulopathy_status` | 结构化对象：`{ licGrade: 'none'\|'chronic_compensated_lic'\|'severe_low_fibrinogen_lic', phlebolithsOnImaging: boolean, baselineDdimer: number, baselineFibrinogen: number, priorLmwhBridge: boolean }` | 记录影像学静脉石（Phleboliths）、基线 D-二聚体与纤维蛋白原水平，标识是否存在围内镜/围手术期低纤维蛋白原（`<1.5` 或 `<1.0 g/L`）出血风险 |

### 2.2 建议内置的三组真实临床弧线演示档案（供 `public/demo-data.js` 与 `lib/db.mjs` 播种）
1. **档案 A（儿童重度小肠多发 BRBNS · 西罗莫司靶向阻断出血脱输血弧线）**：9 岁女童，出生即见躯干与右足底多发蓝紫色橡皮奶嘴样可压缩结节（约 28 枚），5 岁起反复黑便与重度缺铁性贫血（历史最低 `HEMOGLOBIN 54 g/L`、`FERRITIN 4.2 ng/mL`），过去 1 年输注悬浮红细胞 6 次；胶囊内镜与双气囊小肠镜检出胃、空肠、回肠及结肠共 `36 个` 蓝紫色静脉畸形结节（`GI_LESION_COUNT = 36`），皮肤病灶切除组织高深度 NGS 检出 `TEK c.2690A>G (p.Tyr897Cys) + c.2743C>T (p.Arg915Cys)` 体细胞顺式双突变（`VAF 9.2%`）。启动口服西罗莫司（`0.8 mg/m² BID`，稳态全血谷浓度 `SIROLIMUS_TROUGH` 维持在 `7.8–9.6 ng/mL`）联合口服多糖铁复合物后，第 4 周大便潜血转阴（`GI_BLEED_SCORE` 由 `3 分` 降至 `0 分`），第 12 周 `HEMOGLOBIN` 升至 `116 g/L`、第 24 周达 `128 g/L`，`FERRITIN` 恢复至 `42.5 ng/mL`，`D_DIMER` 由 `2.85 μg/mL FEU` 降至 `0.68 μg/mL FEU`，连续 6 个月零输血；期间甘油三酯 `TRIGLYCERIDES` 轻度升至 `1.95 mmol/L`，经低脂饮食指导平稳可控。
2. **档案 B（青年多发消化道 BRBNS 合并慢性消耗性 LIC · 双气囊小肠镜泡沫硬化套扎 + 围术期 LMWH 桥接）**：23 岁男性，全身皮肤及舌背散在蓝色血疱 40 余枚，反复柏油样黑便伴头晕乏力（基线 `HEMOGLOBIN 76 g/L`、`FERRITIN 7.8 ng/mL`、`GI_BLEED_SCORE 3 分`），外周血基因检测阴性（临床典型确诊 BRBNS）。术前凝血筛查发现慢性消耗性 LIC：`D_DIMER 6.40 μg/mL FEU`、`FIBRINOGEN 1.18 g/L`（接近 `<1.0 g/L` 危急红线）。多学科团队先予低分子肝素（依诺肝素）围操作期抗凝 10 天使 `FIBRINOGEN` 回升至 `1.96 g/L`、`D_DIMER` 降至 `2.10 μg/mL FEU`，随后分期完成双气囊小肠镜下聚多卡醇泡沫硬化剂注射 + 尼龙绳套扎清除空回肠较大病灶（活动性可视病灶数 `GI_LESION_COUNT` 由 `24 个` 降至 `7 个`），术后联合静脉蔗糖铁及低剂量西罗莫司（谷浓度 `6.2 ng/mL`）维持，随访 `HEMOGLOBIN` 恢复至 `134 g/L`、`GI_BLEED_SCORE 0 分`。
3. **档案 C（学龄前儿童早发型皮肤为主伴轻度小肠隐匿渗血 · 基线内镜评估与铁剂随访）**：4 岁男童，躯干与手掌 12 枚蓝色橡皮疱样结节，皮肤活检 ddPCR 检出 `TEK p.Tyr897Ser + p.Arg918Cys` 体细胞双突变（`VAF 6.4%`）。近期偶有大便潜血弱阳性（`GI_BLEED_SCORE 1 分`），胶囊内镜见回肠远端 `5 个` 小于 5 mm 扁平蓝紫色静脉畸形（`GI_LESION_COUNT = 5`），当前 `HEMOGLOBIN 108 g/L`、`FERRITIN 13.5 ng/mL`、`D_DIMER 0.58 μg/mL FEU`、`FIBRINOGEN 2.65 g/L`，暂未启动西罗莫司，处于规律口服铁剂、大便潜血追踪与防小肠套叠家庭观察期。

---

## 3. 4 组 × 8 项核心监测指标规范（4 Groups × 8 Core Indicators）

> **设计铁律**：
> 1. 指标卡支持 **3D 翻转**（正面：最新值、单位、与上次对比趋势箭头、迷你折线、参考区间状态徽章；背面：指标临床含义、BRBNS 关注阈值说明、复诊建议提问话术，**绝不输出自动医疗医嘱**）。
> 2. 「一图秀（One Chart）」支持以西罗莫司启动日、双气囊小肠镜硬化套扎日或输血/静脉补铁日为事件泳道，展示 **5 刻度横轴、顶部系列图例（Legend）与右侧去重叠末端数值标签**；其中 **`GI_BLEED_SCORE`（消化道出血与便潜血分级评分，0–4 分离散量表）在图表上必须渲染为离散圆点（discrete dots，无连线）**，其余连续型实验室/病灶计数指标渲染为平滑折线。

| 组别（Track） | 指标代码 | 指标中文名称 | 单位 | 正常/目标参考范围 | 关注预警阈值（Yellow / Grade 1–2） | 危急/红线阈值（Red / Grade 3+） | BRBNS 临床解读与复诊沟通要点 |
|---|---|---|---|---|---|---|---|
| **第 1 组：贫血与铁储备防线** | `HEMOGLOBIN` | 血红蛋白（Hb） | `g/L` | `120 – 160`（儿童 6 月–6 岁 `≥ 110`；6–14 岁及成年女 `≥ 115–120`；成年男 `≥ 130`） | `80 – 119`（轻至中度贫血：提示消化道静脉畸形持续隐匿失血，铁消耗大于补充） | **`< 80`**（CTCAE 3 级重度贫血；**`< 60–70 g/L`** 常伴心悸气促、活动受限，需急诊评估输血指征与活动性消化道出血） | Hb 是评价西罗莫司及内镜治疗是否成功阻断消化道失血的头号指标；短期内 Hb 骤降 `≥ 20 g/L` 伴黑便/心率增快须立即排查大出血或肠套叠 |
| **第 1 组：贫血与铁储备防线** | `FERRITIN` | 血清铁蛋白（Serum Ferritin） | `ng/mL` | `30.0 – 200.0`（慢性失血补铁治疗目标常需维持 `≥ 30–50 ng/mL`） | `15.0 – 29.9`（铁储备不足/隐匿性缺铁期：即使 Hb 尚在临界值，骨髓贮存铁已濒临耗竭） | **`< 15.0`**（**绝对缺铁性贫血确诊阈值**；**`< 10.0 ng/mL`** 提示重度铁耗竭，常需静脉补铁联合病因止血） | 铁蛋白反映全身贮存铁水平；西罗莫司止血起效初期造血旺盛会快速消耗铁蛋白，需同步复查血清铁与转铁蛋白饱和度（TSAT `< 20%`），注意急性感染炎症时铁蛋白可假性升高 |
| **第 2 组：LIC 凝血与消耗防线** | `D_DIMER` | D-二聚体（定量 FEU） | `μg/mL FEU` | `0.00 – 0.50` | `0.51 – 5.00`（多发静脉畸形腔内血流淤滞致慢性微血栓形成与继发纤溶亢进，即慢性代偿期 LIC） | **`> 5.00`**（高活动度 LIC：提示广泛静脉畸形内凝血因子剧烈消耗或急性静脉石血栓性静脉炎） | BRBNS 患者基线 D-二聚体常轻中度升高（`1.0–4.0 μg/mL`），西罗莫司有效缩减病灶血管床后 D-二聚体常随之下降；**任何内镜套扎/硬化或外科手术前必查 D-二聚体 + 纤维蛋白原** |
| **第 2 组：LIC 凝血与消耗防线** | `FIBRINOGEN` | 血浆纤维蛋白原（Clauss 法） | `g/L` | `2.00 – 4.00` | `1.00 – 1.99`（凝血因子慢性消耗：提示代偿性 LIC 向失代偿消耗性 LIC 转化，有创操作出血风险显著上升） | **`< 1.00`**（**重度消耗性 LIC 危急低值**：极易在胃肠镜套扎硬化、活检或外科手术中触发失控性大出血并向全身性 DIC 恶化！） | **高 D-二聚体 + 低纤维蛋白原（`< 1.5–1.0 g/L`）是 BRBNS 围操作期最致命的凝血陷阱**；`< 1.5 g/L` 拟行内镜或手术前须由血液/脉管专科启动低分子肝素（LMWH）抗凝阻断消耗，`< 1.0 g/L` 严禁盲目有创操作 |
| **第 3 组：西罗莫司 TDM 与代谢安全** | `SIROLIMUS_TROUGH` | 西罗莫司全血谷浓度（Trough） | `ng/mL` | `5.0 – 15.0`（止血诱导期常 `8.0 – 12.0`；长期稳定维持期部分中心采用 `4.0 – 8.0`） | `< 5.0`（浓度偏低：若伴大便潜血复阳或 Hb 下滑需与医生核对依从性/剂量）或 `15.1 – 20.0`（浓度偏高：口腔溃疡、高血脂与感染风险增加） | **`> 20.0`**（**药物过量毒性危急阈值**：重度骨髓抑制、重症肺部感染/PCP、严重黏膜炎及肝肾毒性高危，需立即联系主诊医生评估减停） | 必须在**连续规律服药达稳态（7–14 天）后、下次服药前 30 分钟内（清晨空腹）**采集 EDTA 抗凝全血；严禁饮用西柚汁（葡萄柚），合并使用红霉素/克拉霉素/氟康唑等 CYP3A4 抑制剂时血药浓度会成倍飙升 |
| **第 3 组：西罗莫司 TDM 与代谢安全** | `TRIGLYCERIDES` | 空腹甘油三酯（TG） | `mmol/L` | `0.40 – 1.70` | `1.71 – 5.60`（CTCAE 1–2 级高甘油三酯血症：mTOR 抑制剂常见脂代谢在靶不良反应，需强化低脂饮食与运动管理） | **`> 5.60`**（CTCAE 3 级重度高甘油三酯血症；**`> 11.30 mmol/L`** 为 4 级危急值，极易诱发**急性胰腺炎**，需医生评估降脂药或调整西罗莫司剂量） | 西罗莫司抑制脂蛋白脂肪酶活性可致甘油三酯与总胆固醇升高；建议启动前测基线，服药期每 1–3 个月空腹复查血脂四项及肝酶（ALT/AST） |
| **第 4 组：消化道病灶负荷与出血评估** | `GI_LESION_COUNT` | 内镜可视胃肠道脉管病灶总数 | `个` | `0`（理想无残留；BRBNS 临床控制目标为**无活动性出血高危大病灶**） | `1 – 20`（轻中度胃肠道病灶负荷：需记录胃、十二指肠、空回肠、结直肠各段分布及是否有 `≥ 10 mm` 易出血病灶） | **`> 20`**（弥漫多发性全消化道受累，常见 `30–100+ 个` 小肠结节；单靠内镜难以穷尽清除，常需西罗莫司系统性控制联合重点病灶内镜处理） | 原话照录胶囊内镜（VCE）、双气囊小肠镜（DBE）或胃结肠镜报告清点的病灶总数；对比西罗莫司或分期内镜硬化套扎前后的可视病灶消退/萎缩趋势 |
| **第 4 组：消化道病灶负荷与出血评估** | `GI_BLEED_SCORE` | 消化道出血与便潜血临床分级评分（离散型） | `分`（0–4 离散整数） | `0`（大便颜色正常，便潜血 FOBT 阴性，无贫血下滑） | `1 – 2`（**1 分**：仅便潜血 FOBT 阳性，无肉眼黑便；**2 分**：间断柏油样黑便或便鲜血，生命体征平稳，无需急诊输血） | **`≥ 3`**（**3 分**：持续显性黑便/便血致 Hb 较前下降 `≥ 20 g/L` 或需输血/急诊内镜止血；**4 分**：致命性消化道大出血伴失血性休克或合并急性肠套叠急腹症！） | **离散评分指标（一图秀渲染为离散圆点，不连折线）**：帮助患者与家长将日常排便观察（黄色软便 vs 柏油黑便/暗红血便）、居家/门诊便潜血试纸结果与血红蛋白曲线精准对齐 |

---

## 4. 治疗路径与安全规则（Treatment Pathways & Safety Rules）

工作台顶栏与「治疗与随访历程」底部均需配置 `data-action="add-treatment"` 按钮及 BRBNS 专科治疗弹窗 `<dialog>`（持久化写入 SQLite），支持以下 **5 大核心干预路径** 及其临床安全核对规则：

### 4.1 mTOR 抑制剂系统性靶向治疗：西罗莫司（Sirolimus / 雷帕霉素）
- **核心临床定位**：目前针对 **BRBNS 弥漫性胃肠道多发病灶、难治性慢性/复发性消化道出血、长期输血/补铁依赖或合并慢性 LIC** 的一线核心系统性靶向药物（针对上游 *TEK*/*TIE2* 双突变持续激活的 PI3K–AKT–mTOR 通路进行精准抑制）。
- **标准给药与血药浓度（TDM）管理口径**：
  - **儿童青少年给药**：起始剂量常按体表面积 **`0.8 mg/m²` 口服，每日 2 次（q12h）** 或 **`1.0–1.6 mg/m²/d` 分 1–2 次口服**（口服溶液或片剂，固定与餐同服或空腹一致方式）。
  - **成人给药**：常用起始剂量 **`1.0 – 2.0 mg` 口服，每日 1 次（QD）或分 2 次**。
  - **全血谷浓度目标（`SIROLIMUS_TROUGH`）**：启动或调量后 **7–14 天** 清晨服药前采血；国际与国内共识推荐目标范围为 **`5 – 15 ng/mL`**（活动性消化道出血控制期常控制在 **`8 – 12 ng/mL`**；当血红蛋白连续稳定正常 ≥3–6 个月且便潜血持续阴性后，可在专科医生指导下探索 **`4 – 8 ng/mL`** 低浓度维持方案；**严禁自行突然停药，文献报告停药后消化道出血复发率极高**）。
- **四大在靶不良反应监测与安全红线（内置于治疗 `<dialog>` 与专护核对卡）**：
  1. **感染与卡氏肺孢子菌肺炎（PCP）防控**：严重细菌/病毒感染或高热（`≥ 38.5°C`）期间需及时联系主诊医生评估**临时暂停西罗莫司**；服药期间**严禁接种减毒活疫苗**（如麻腮风、水痘、口服轮状病毒活疫苗）；婴幼儿、高谷浓度（`> 10–12 ng/mL`）或合并淋巴细胞减少者，由医生评估是否给予**复方磺胺甲噁唑（TMP-SMX）预防 PCP**。
  2. **口腔黏膜炎 / 阿弗他溃疡（Stomatitis）**：服药前 1–2 个月最高发；推荐温和无酒精盐水/碳酸氢钠含漱、保持口腔清洁，严重疼痛影响进食时由医生处方局部糖皮质激素含漱液/软膏或微调剂量。
  3. **脂质代谢与肝肾血象监测**：每 1–3 个月复查**空腹甘油三酯（`TRIGLYCERIDES`）、总胆固醇**、肝肾功能（ALT/AST/Cr）及血常规（警惕药物性白细胞/血小板减少）；甘油三酯 `> 5.60 mmol/L` 需警惕胰腺炎风险。
  4. **围手术期伤口愈合管理**：西罗莫司具有抗血管生成作用，择期大型外科肠切除或皮肤减容手术前后，须由外科与药物主诊医生权衡“伤口愈合延迟风险”与“停药后胃肠道病灶反跳出血风险”，制定个体化围术期停复药方案。

### 4.2 消化内镜微创干预（小肠镜 / 胃结肠镜套扎、硬化、氩气刀与夹闭）
- **核心临床定位**：针对**内镜可及的活动性出血病灶、直径较大（如 `≥ 10 mm`）易破损隆起结节或数量有限的局灶性胃肠道静脉畸形**，常与西罗莫司形成“系统性药物控全局 + 内镜微创消重点”的协同策略。
- **标准内镜术式记录选项**：
  - **双气囊/单气囊小肠镜（DBE / SBE）或胃结肠镜下泡沫硬化术（Endoscopic Sclerotherapy, EIS）**：常用 **1%–3% 聚多卡醇（Polidocanol / 桂醇）泡沫硬化剂** 瘤体内/黏膜下注射，促使畸形静脉腔血栓机化萎缩。
  - **内镜下橡皮圈套扎术（Endoscopic Band Ligation, EBL）或尼龙绳套扎（Endoloop）**：适用于隆起明显或亚蒂状静脉畸形结节。
  - **内镜下金属钛夹夹闭（Hemoclips）与氩离子凝固术（Argon Plasma Coagulation, APC）**：APC 适用于浅表微小渗血灶（`≤ 3–5 mm`）。
- **围内镜安全红线**：
  - **防穿孔警示**：BRBNS 肠道静脉畸形常为**跨肠壁全层（Transmural）**病变，小肠壁极薄，深度电凝或过量硬化剂注射有引发迟发性肠穿孔风险；术后 3–7 天须严密观察腹痛、腹胀、发热及腹膜刺激征。
  - **防 LIC 出血警示**：内镜操作前必须核对 `D_DIMER` 与 `FIBRINOGEN`（若 `FIBRINOGEN < 1.5–1.0 g/L`，需先经低分子肝素纠正消耗性凝血障碍再行有创内镜治疗）。

### 4.3 保肠原则外科手术与急腹症处理（Bowel-sparing Resection & Intussusception Surgery）
- **核心临床定位**：
  - **急诊手术指征**：**急性小肠套叠（Intussusception，BRBNS 小肠隆起病灶极易作为套叠头部引发剧烈阵发性腹痛、呕吐、果酱样血便及同心圆超声征象）** 且空气/水灌肠无法复位或怀疑肠坏死、消化道穿孔、内镜无法控制的危及生命大出血。
  - **择期手术指征**：某一局限肠段密集分布大量巨大静脉畸形导致反复严重出血，或体表/关节/颅脊髓有症状病灶切除。
- **外科铁律——保肠手术（Bowel-sparing Strategy）**：
  - 由于 BRBNS 胃肠道病灶具有终身多发与复发倾向，**严禁盲目广泛切除长段小肠**（否则极易导致不可逆的**短肠综合征 Short Bowel Syndrome**）。
  - 国际与国内指南强调采用**术中全消化道内镜探查联合外科楔形切除（Wedge Resection）、肠壁切开病灶缝扎/剥除或内镜套扎复合术（Hybrid Laparoscopic-Endoscopic Approach）**，最大限度保留正常功能肠管长度。

### 4.4 铁剂补充与红细胞输注支持（IV / Oral Iron & RBC Transfusion）
- **口服与静脉补铁路径**：
  - **口服铁剂**：琥珀酸亚铁、富马酸亚铁、多糖铁复合物或右旋糖酐铁（建议餐后服用减轻胃肠刺激，配合维生素 C 促进吸收，避免与浓茶、咖啡或钙剂同服；注意口服铁剂会使大便呈黑绿色，需采用**免疫法便潜血试验 FIT** 避免化学法假阳性干扰出血判断）。
  - **静脉补铁（IV Iron）**：适用于重度缺铁（`FERRITIN < 10–15 ng/mL`）、慢性失血速度超过肠道铁吸收上限、口服铁剂胃肠不耐受或西罗莫司启动初期快速造血期；常用**蔗糖铁（Iron Sucrose）**或**羧基麦芽糖铁（Ferric Carboxymaltose）**，首次滴注需在院内观察过敏反应并监测血清磷（羧基麦芽糖铁需防低磷血症）。
- **浓缩红细胞输注（PRBC Transfusion）**：
  - 遵循限制性输血与症状导向原则：通常在 **`HEMOGLOBIN < 60–70 g/L`**，或虽在 `70–80 g/L` 但伴明显缺氧症状（心动过速、气促、头晕晕厥）或存在活动性大出血/急诊术前备血时输注；工作台完整记录每次输血日期、输注单位（U / mL）及输血前后 Hb 变化，以客观评估“年化输血次数下降率/脱输血时长”。

### 4.5 局部血管内凝血（LIC）低分子肝素（LMWH）抗凝与经皮硬化专护
- **LIC 抗凝干预指征**：
  - 当患者出现**急性疼痛性静脉石血栓性浅/深部静脉炎**，或实验室检查提示**高活动度/失代偿消耗性 LIC（`D_DIMER` 显著升高伴 `FIBRINOGEN < 1.5–1.0 g/L` 及血小板进行性下降）**，或处于**大型内镜套扎硬化/外科开腹手术前后各 7–14 天围手术期**时。
  - 由血液科与血管畸形专科启动**低分子肝素（LMWH，如依诺肝素 Enoxaparin `0.5–1.0 mg/kg` 皮下注射 QD/BID）**，通过抑制凝血酶生成来阻断畸形血管床内的凝血因子恶性消耗，使血浆纤维蛋白原回升至安全手术线（`≥ 1.8–2.0 g/L`）并缓解血栓疼痛；部分非手术期慢性疼痛性 LIC 成人患者在专科评估下探索直接口服抗凝药（DOACs，如利伐沙班/阿哌沙班，见实采试验 `NCT06729034`）。
- **体表/黏膜病灶经皮介入硬化与激光治疗**：
  - 针对掌跖部踩踏疼痛结节、唇舌口腔易咬破出血病灶或有损外观的皮肤大蓝疱，可施行超声引导下**博来霉素/平阳霉素（须严格记录终身累计剂量防肺纤维化）**、**聚多卡醇泡沫硬化**或 **Nd:YAG 激光光凝术**。

---

## 5. ClinicalTrials.gov 真实临床试验快照说明（`data/trials.json` & `research/`）

已通过 `scripts/fetch-brbns-trials-2026.mjs` 实采 ClinicalTrials.gov API v2 并完成严格清洗与一致性校验（`node scripts/check-trial-snapshot.mjs .` 全绿）：

- **文件路径**：
  - `/Users/qinxiaoqiang/Downloads/brbns-workbench/data/trials.json`（含顶层元数据 `disease`, `diseaseZh`, `source`, `snapshotDate`, `retrievedAt`, `totalCount: 37`, `chinaSiteCount: 6`, `queries`, `trials` 数组）
  - `/Users/qinxiaoqiang/Downloads/brbns-workbench/research/trials-snapshot.json`（同源镜像，供 `dsh/workbench.js` 兜底读取）
  - `/Users/qinxiaoqiang/Downloads/brbns-workbench/research/brbns/{trials.jsonl, trials.sqlite, manifest.json, SUMMARY.md}`
- **实测统计（快照日期 `2026-11-25`）**：
  - **7 组检索式原始去重 65 条** → 硬性剔除健康受试者专收（`healthyVolunteers === true`）、预防性疫苗研究、肿瘤生物标志物杂项及非低流速脉管畸形研究后，**最终高质量入库 37 条**（严格落在 25–60 条要求区间内）。
  - **中国研究中心覆盖（6 条核心本土试验）**：
    1. **`NCT03767660`**（中国 · IV 期）：*Efficacy of Rapamycin (Sirolimus) in the Treatment of BRBNS, Hereditary or Sporadic Venous Malformation*（直接针对 **蓝色橡皮疱样痣综合征 BRBNS** 与遗传性/散发性静脉畸形的雷帕霉素/西罗莫司前瞻性临床研究）。
    2. **`NCT02716545`**（中国 · 上海仁济医院）：*The Efficiency of Endoscopic Treatment for Recurrent Small Intestinal Bleeding Due to Gastrointestinal Vascular Malformation*（胃肠道脉管畸形所致复发性小肠出血的内镜治疗研究）。
    3. **`NCT02707484`**（中国 · III 期）与 **`NCT02301949`**（中国 · II 期）：胃肠道脉管畸形所致难治性复发性小肠出血的靶向抗血管生成药物对照与再治疗研究。
    4. **`NCT04598204`**（中国 · II/III 期）：*Efficacy and Safety of Rapamycin to Complex Vascular Anomalies in Pediatric Patients*（儿童复杂脉管异常西罗莫司疗效与安全性研究）。
    5. **`NCT07037238`**（中国 · II 期 · 招募中）：*An Open-Label, Single-Arm Exploratory Clinical Study of Everolimus for the Treatment of Vascular Malformations*（mTOR 抑制剂依维莫司治疗脉管畸形探索性研究）。
  - **国际里程碑试验全覆盖**：
    - **`NCT02638389`**（欧洲多中心 III 期 VASE 研究）：西罗莫司治疗难治性慢流速脉管异常；
    - **`NCT00975819`**（美国 II 期里程碑研究，Adams et al.）：西罗莫司治疗复杂脉管异常（含 BRBNS 亚组）；
    - **`NCT07543822`**（美国 II 期 · 招募中）：*VATCH Alpelisib for TIE2/PIK3CA Pathway Vascular Anomalies*（针对 **TIE2/TEK** 与 PIK3CA 通路脉管异常的靶向试验）；
    - **`NCT04409145`**（美国 I/II 期）：外用 PI3Kα 抑制剂 VT30 治疗伴 **TEK** 或 PIK3CA 突变的皮肤静脉/淋巴管畸形；
    - **`NCT06653842`**（美国 II 期）：3.9% 外用西罗莫司凝胶（PTX-022）治疗皮肤静脉畸形；
    - **`NCT06729034`**（挪威 II 期）：直接口服抗凝药（DOAC）治疗伴**局部血管内凝血（LIC）**的痛性静脉畸形；
    - **`NCT00576888`**（美国波士顿儿童医院）：伴凝血障碍（LIC/Kasabach-Merritt）脉管异常登记研究。
- **Builder 匹配引擎红线要求（`public/trial-match.js` + 单元测试）**：
  - 尽管采集端已剔除健康受试者与预防性疫苗研究，前端 `trial-match.js` 仍**必须保留受试人群红线硬性排除逻辑**：当传入 `healthyVolunteers: true` 或标题/条件含 `healthy volunteers` / 预防性疫苗特征时，必须返回 `{ pct: 0, tier: '硬性条件不满足' }` 并在 `test/` 中编写回归单测验证！
  - 试验卡片必须具备「研究目的 / 给药或干预方式 / 用药方案与关键入排」三要素 + `.tc-score` 符合度方块 + 官方登记页外链，统一标注「登记状态未核实，不代表入组资格」。

---

## 6. 22 节疾病百科大纲（22-Section Disease Primer Outline）与 36 号组件映射

### 6.1 完整 22 节 BRBNS 疾病百科知识架构（供文档、百科深层内容与 Agent 知识库同源复用）

1. **第 1 节 · 什么是蓝色橡皮疱样痣综合征（BRBNS / Bean 综合征）**：从 1860 年 Gascoyen 首报与 1958 年 William Bean 命名到现代分子医学定义（中国《第一批罕见病目录》第 57 号，`ORPHA:1059`）。
2. **第 2 节 · ISSVA 国际脉管异常分类定位**：为什么 BRBNS 属于“慢流速静脉畸形（Slow-flow Venous Malformation）”而非增殖性婴幼儿血管瘤，为什么不会随年龄自行消退。
3. **第 3 节 · TEK（TIE2）体细胞顺式双突变机制图解**：Soblet 2017 里程碑发现——内皮细胞酪氨酸激酶受体 TIE2 的双位点协同突变（如 `Y897` + `R915C`/`R918C`）如何无配体持续激活 PI3K–AKT–mTOR 通路。
4. **第 4 节 · 散发性体细胞嵌合与遗传咨询**：为什么绝大多数 BRBNS 患者父母正常且无家族史（区别于常染色体显性遗传 VMCM `R849W`），为什么外周血基因检测常为阴性而需病灶组织高深度 NGS / ddPCR。
5. **第 5 节 · 皮肤静脉畸形的三种经典形态**：① 暗蓝色橡皮奶嘴样（Rubber-bleb）可压缩囊袋结节；② 皮下深部蓝紫色团块；③ 蓝黑色斑点与掌跖角化受压痛性结节。
6. **第 6 节 · 胃肠道多发静脉畸形的分布规律**：为什么**小肠（空肠与回肠）**是受累最密集的“重灾区”，其次为结直肠与胃，以及黏膜下至浆膜下跨肠壁生长的解剖特征。
7. **第 7 节 · 慢性隐匿性消化道失血与难治性缺铁性贫血**：从长期便潜血阳性、间断柏油样黑便到重度小细胞低色素性贫血（`Hb < 60–80 g/L`、`Ferritin < 15 ng/mL`）的演变链条。
8. **第 8 节 · 肠道外多脏器受累识别与排查**：口腔唇舌咽喉气道病灶、脑与脊髓硬膜外静脉畸形、肝脏脾脏胸膜受累、膀胱血尿及骨关节肌肉内静脉畸形的定向影像筛查。
9. **第 9 节 · 小肠胶囊内镜（VCE）与气囊辅助小肠镜（DBE/SBE）评估规范**：如何无创普查全小肠病灶计数（`GI_LESION_COUNT`），胶囊滞留风险防范与深部小肠镜直视定位。
10. **第 10 节 · 急性小肠套叠（Intussusception）与急腹症高危预警**：为什么隆起的小肠静脉畸形极易成为肠套叠起点；识别突发阵发性剧烈腹痛、呕吐、果酱样便与腹部包块的急诊就医红线。
11. **第 11 节 · 局部血管内凝血（LIC）与静脉石（Phleboliths）形成机制**：慢流速畸形血管床内血液淤滞如何持续消耗纤维蛋白原并产生高水平 D-二聚体（`D_DIMER`）与钙化静脉石。
12. **第 12 节 · 围手术期/围内镜期重度消耗性 LIC 出血防线**：为什么 **`FIBRINOGEN < 1.0–1.5 g/L`** 时直接手术或内镜套扎可能诱发失控性大出血或全身性 DIC，以及低分子肝素（LMWH）围术期桥接原理。
13. **第 13 节 · mTOR 抑制剂西罗莫司（Sirolimus）靶向止血循证全景**：从 2012 年首例儿童突破性报道到国内外前瞻性队列（`NCT03767660`、VASE III 期 `NCT02638389`），如何实现快速止血、摆脱输血依赖与缩小脉管病灶。
14. **第 14 节 · 西罗莫司全血谷浓度监测（TDM）与给药细节**：儿童体表面积给药（`0.8 mg/m² BID`）与成人剂量、稳态清晨服药前采血规范、目标谷浓度（`5–15 ng/mL` vs 低浓度维持 `4–8 ng/mL`）及西柚汁/CYP3A4 药物相互作用禁忌。
15. **第 15 节 · 西罗莫司不良反应居家专护**：口腔阿弗他溃疡无酒精含漱护理、空腹甘油三酯（`TRIGLYCERIDES`）与胆固醇监测、高热感染期临时停药沟通、禁种减毒活疫苗及 PCP 预防指征。
16. **第 16 节 · 消化内镜微创止血技术选择**：内镜下聚多卡醇泡沫硬化剂注射（EIS）、橡皮圈/尼龙绳套扎（EBL/Endoloop）、金属钛夹（Hemoclips）与氩离子凝固术（APC）的适应症及小肠跨壁病灶迟发穿孔观察。
17. **第 17 节 · 保肠外科手术（Bowel-sparing Resection）与杂交手术原则**：为什么必须拒绝盲目长段小肠切除以防短肠综合征；术中内镜联合肠壁楔形切除/病灶剥除术的协作价值。
18. **第 18 节 · 皮肤、掌跖与口腔病灶局部微创处理**：掌跖踩踏疼痛病灶与唇舌易出血病灶的聚多卡醇/博来霉素硬化（含博来霉素累计剂量管控）、Nd:YAG 激光与局部切除。
19. **第 19 节 · 科学补铁与红细胞输注管理**：口服铁剂对便色与化学法潜血的干扰（推荐免疫法 FIT）、静脉蔗糖铁/羧基麦芽糖铁补铁时机（警惕低磷血症）及限制性红细胞输注指征。
20. **第 20 节 · 儿童生长发育、日常运动防护与女性妊娠期管理**：掌跖病灶减压软垫鞋具选择、避免腹部剧烈撞击运动；成年女性患者经期失血叠加与妊娠期脉管扩张/凝血多学科监护。
21. **第 21 节 · 全球与中国在研临床试验新进展**：西罗莫司治疗 BRBNS 中国临床研究（`NCT03767660`）、依维莫司（`NCT07037238`）、TIE2/PIK3CA 通路抑制剂 Alpelisib（`NCT07543822`）、3.9% 外用西罗莫司凝胶（`NCT06653842`）及 LIC 直接口服抗凝药研究（`NCT06729034`）（附本台 37 条实采试验分布）。
22. **第 22 节 · 权威诊疗指南与国内外罕见病/脉管畸形组织官方名录**：真实可达的国际脉管异常研究学会（ISSVA）、Orphanet、NORD、NCBI MedGen/Gene 及 ClinicalTrials.gov 官方入口。

### 6.2 已通过 HTTP 200 实测验证的真实官方指南与患者组织 URL 清单

> **硬性闸门对齐（`scripts/check-primer-links.mjs` L1–L13 & `probe-disease-primer.mjs` P1–P9）**：以下全部链接均已实测返回 `HTTP 200` 且均为非根域名深层路径（不触发 L6「只给域名首页」或 L11 404/403 告警）：

| 机构 / 组织 | 文档或官方页面名称 | 已核实真实 URL（HTTP 200） | `primer-data.js` 推荐标注形态 |
|---|---|---|---|
| **Orphanet（欧洲罕见病库）** | *Blue rubber bleb nevus syndrome (ORPHA:1059)* | `https://www.orpha.net/en/disease/detail/1059` | `entry: true, kind: 'hub', note: 'Orphanet 蓝色橡皮疱样痣综合征官方编码与临床条目入口'` |
| **ISSVA（国际脉管异常研究学会）** | *ISSVA Classification for Vascular Anomalies (Slow-flow Venous Malformations / BRBNS)* | `https://www.issva.org/classification` | `entry: true, kind: 'hub', note: '国际脉管异常研究学会（ISSVA）官方分类标准入口'` |
| **MedlinePlus Genetics (NIH / NLM)** | *TEK Gene (TEK receptor tyrosine kinase / TIE2)* | `https://medlineplus.gov/genetics/gene/tek/` | `original: true, kind: 'fulltext'`（NIH 官方公开基因全文已取得） |
| **NCBI MedGen (NIH)** | *Blue rubber bleb nevus syndrome (Concept ID: C0206733)* | `https://www.ncbi.nlm.nih.gov/medgen/C0206733` | `entry: true, kind: 'hub', note: 'NCBI MedGen 蓝色橡皮疱样痣综合征医学遗传学词条官方入口'` |
| **ClinicalTrials.gov (BRBNS Sirolimus Study)** | *Efficacy of Rapamycin (Sirolimus) in the Treatment of BRBNS, Hereditary or Sporadic Venous Malformation (NCT03767660)* | `https://clinicaltrials.gov/study/NCT03767660` | `entry: true, kind: 'hub', note: '西罗莫司治疗蓝色橡皮疱样痣综合征（BRBNS）临床研究官方登记页'` |
| **ClinicalTrials.gov (VASE Phase III Trial)** | *Efficacy and Safety of Sirolimus in Vascular Anomalies That Are Refractory to Standard Care (NCT02638389)* | `https://clinicaltrials.gov/study/NCT02638389` | `entry: true, kind: 'hub', note: 'VASE 国际多中心 III 期西罗莫司治疗难治性脉管异常官方登记页'` |
| **U.S. FDA Drugs@FDA** | *Rapamune (sirolimus) NDA 021083 Official Regulatory Overview & Prescribing Information* | `https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&varApplNo=021083` | `entry: true, kind: 'hub', note: 'FDA 西罗莫司（Sirolimus）官方说明书与药代安全检索入口'` |
| **NCI CTCAE** | *Common Terminology Criteria for Adverse Events v5.0 Quick Reference*（贫血/高甘油三酯/口腔黏膜炎分级标准） | `https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf` | `original: true, kind: 'pdf'`（公开 PDF 原件已取得） |
| **NORD（美国国家罕见病组织）** | *Blue Rubber Bleb Nevus Syndrome Rare Disease Database* | `https://rarediseases.org/rare-diseases/blue-rubber-bleb-nevus-syndrome/` | `original: false, secondaryUrl: 'https://rarediseases.org/rare-diseases/blue-rubber-bleb-nevus-syndrome/'` |
| **ClinicalTrials.gov** | *Blue Rubber Bleb Nevus Syndrome & Venous Malformation Official Study Search（本台实采 37 条快照）* | `https://clinicaltrials.gov/search?cond=Blue+Rubber+Bleb+Nevus+Syndrome` | `original: true, kind: 'dataset'`（或表格 `kind: 'registry'`，注明自采 37 条快照；第三方原件未存档） |

### 6.3 Builder 实现 `public/primer-data.js` 与 `README.md` 的四条防踩坑提示
1. **固定四段 ID 顺序**：`definition` → `evidence` → `landscape` → `trend`（将上述 22 节百科浓缩映射进四段结构，并在百科/文档中完整展开）。
2. **非肿瘤罕见慢性病 L13 固定收尾原话**：BRBNS 属于非肿瘤罕见慢性脉管畸形疾病，`landscape` 段末尾（以及 `docs/SPEC.md` 边界段）必须一字不差使用 36 号规范登记的第二种收尾句：
   > `以上是文献与指南里列出的手段类别，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。`
3. **`trend` 段零违禁词（P8 探针硬闸门）**：严禁出现 `有望`、`即将`、`前景`、`未来可期`、`突破性`、`颠覆`、`革命性`、`首选`、`优于`、`疗效更好`、`建议使用`、`强烈推荐`、`治愈率`、`生存期延长`、`大幅提高`、`迎来新选择`、`里程碑`！一律用带日期和数字的客观事实表述（例如：「2017-01 Soblet 等在 J Invest Dermatol 发表研究证实散发性 BRBNS 由 TEK（TIE2）体细胞顺式双突变引起；2018-05 中国《第一批罕见病目录》第 57 号纳入蓝色橡皮疱样痣综合征；截至 2026-11-25，本台实采 ClinicalTrials.gov 相关研究 37 条，其中干预性研究 30 条、观察性研究 7 条、含中国研究中心 6 条（含直接针对 BRBNS 的西罗莫司研究 NCT03767660 及胃肠道脉管畸形内镜研究 NCT02716545）」）。
4. **单「?」入口防重**：仅在 `#btn-primer` 上挂载单个 `data-primer-open` 属性，`aria-label` 包含「定义」与「趋势」字样（满足 P1 探针且绝不出现重复双问号按钮）。
