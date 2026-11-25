/* 36 号 · 疾病概要（蓝色橡皮疱样痣综合征 BRBNS · 小蓝宝 BrbnsPal · 罕见病 #10 / 国家目录 #57）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: '蓝色橡皮疱样痣综合征（BRBNS / Bean 综合征 · 中国《第一批罕见病目录》第 57 号 · ORPHA:1059）',
  brand: '小蓝宝 BrbnsPal',
  updated: '2026-11-25',
  disclaimer: '本概要基于公开医学指南与本地整理资料撰写（当前 0 患者访谈 · 0 临床审核），仅供背景认知与复诊沟通准备，不构成诊断或个体化治疗选择。',
  sections: [
    {
      id: 'definition',
      title: '1. 定义',
      intro: '蓝色橡皮疱样痣综合征（Blue Rubber Bleb Nevus Syndrome，BRBNS，又称 Bean 综合征）是一种罕见的先天性或幼年起病多灶性慢流速静脉畸形综合征（ISSVA 分类归属慢流速静脉畸形，非增殖性婴幼儿血管瘤）。主要累及皮肤及全胃肠道（尤其是空肠与回肠），少数可累及中枢神经、咽喉气道、肝脾或骨关节。',
      points: [
        '皮肤三类经典形态与消化道受累：皮肤病灶常呈暗蓝色/紫黑色橡皮奶嘴样可压缩隆起结节（按压排空后呈皱缩袋状，松手缓慢再充盈）、皮下深部蓝紫色囊性包块，以及躯干四肢或掌跖部痛性蓝黑色结节；胃肠道多发紫蓝色静脉畸形易导致慢性隐匿渗血、反复黑便与重度缺铁性贫血，小肠隆起病灶亦可能诱发急性小肠套叠。',
        'TEK（TIE2）体细胞顺式双突变与检测盲区：大多数散发性 BRBNS 由受累内皮细胞内 TEK（编码 TIE2 受体）基因发生体细胞顺式双突变（如 p.Tyr897 联合 p.Arg915Cys 或 p.Arg918Cys）所致，持续激活下游 PI3K–AKT–mTOR 信号通路。因属受精卵后体细胞嵌合突变，外周血常规测序常呈阴性，分子检测通常需采皮肤或胃肠道病灶组织行高深度靶向 NGS 或 ddPCR。',
        '多学科全程监测核心维度：覆盖贫血与铁储备（血红蛋白 Hb、血清铁蛋白 Ferritin）、慢流速静脉畸形局部血管内凝血 LIC（D-二聚体与血浆纤维蛋白原，围内镜/围术期纤维蛋白原 <1.0 g/L 属失控大出血高危防线）、西罗莫司全血谷浓度（TDM 5–15 ng/mL）与空腹甘油三酯、以及内镜可视病灶总数与消化道出血/便潜血分级评分。'
      ],
      sources: [
        {
          org: 'Orphanet 欧洲罕见病数据库',
          doc: 'Blue rubber bleb nevus syndrome (ORPHA:1059)',
          version: '官方疾病编码与条目入口',
          entry: true,
          kind: 'hub',
          url: 'https://www.orpha.net/en/disease/detail/1059',
          note: 'Orphanet 蓝色橡皮疱样痣综合征官方编码与临床条目入口'
        },
        {
          org: 'MedlinePlus Genetics (NIH / NLM)',
          doc: 'TEK Gene (TEK receptor tyrosine kinase / TIE2)',
          version: 'NIH 官方基因全文',
          original: true,
          kind: 'fulltext',
          url: 'https://medlineplus.gov/genetics/gene/tek/',
          note: 'NIH 官方公开基因全文已取得'
        }
      ]
    },
    {
      id: 'evidence',
      title: '2. 医学资料规范和指南情况',
      intro: '本工作台仅对照公开权威分类标准、基因数据库、药品监管检索库及 ClinicalTrials.gov 实采记录整理客观字段结构，明确标注来源与原件状态，所有基因报告判读、内镜/外科指征与用药调整均归多学科主诊医生。',
      table: {
        head: ['机构', '文件', '版本 / 年份', '原件状态', '本台的用途'],
        rows: [
          ['Orphanet', 'Blue rubber bleb nevus syndrome (ORPHA:1059)', '官方条目', { url: 'https://www.orpha.net/en/disease/detail/1059', kind: 'hub', text: 'Orphanet 官方入口', note: 'Orphanet 官方编码与疾病词条入口' }, '对齐 BRBNS 临床命名、皮肤/胃肠道多灶性静脉畸形特征与国家《第一批罕见病目录》第 57 号口径'],
          ['ISSVA', 'ISSVA Classification for Vascular Anomalies', '国际脉管异常分类', { url: 'https://www.issva.org/classification', kind: 'hub', text: '官方分类入口', note: '国际脉管异常研究学会（ISSVA）官方分类标准入口' }, '明确 BRBNS 归属慢流速静脉畸形（VM），匹配局部血管内凝血（LIC）与静脉石监测字段'],
          ['MedlinePlus / NCBI MedGen', 'TEK Gene (TIE2) & BRBNS Concept ID C0206733', 'NIH 官方公开资料', { url: 'https://medlineplus.gov/genetics/gene/tek/', kind: 'fulltext', text: 'NIH 公开全文已取得', note: '另见 NCBI MedGen C0206733 官方入口' }, '对齐 TEK(TIE2) 体细胞顺式双突变、VAF % 照录与外周血假阴性提示口径'],
          ['U.S. FDA Drugs@FDA', 'Rapamune (sirolimus) NDA 021083 官方说明书检索', '官方监管档案', { url: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&varApplNo=021083', kind: 'hub', text: 'FDA 官方入口', note: 'FDA 西罗莫司（Sirolimus）官方说明书与药代安全检索入口' }, '对齐西罗莫司全血谷浓度监测（TDM）、高甘油三酯、口腔黏膜炎、CYP3A4 相互作用及禁活疫苗核对项'],
          ['NCI CTCAE', 'Common Terminology Criteria for Adverse Events v5.0', 'v5.0（2017）', { url: 'https://ctep.cancer.gov/protocoldevelopment/electronic_applications/docs/CTCAE_v5_Quick_Reference_5x7.pdf', kind: 'pdf', text: '公开 PDF 原件已取得', note: 'NCI 公开 PDF 原件' }, '对齐重度贫血（Hb <80 g/L）、重度高甘油三酯（TG >5.60 mmol/L）及口腔黏膜炎客观参考区间'],
          ['NORD', 'Blue Rubber Bleb Nevus Syndrome Rare Disease Database', '患者科普词条', { url: 'https://rarediseases.org/rare-diseases/blue-rubber-bleb-nevus-syndrome/', kind: 'hub', text: 'NORD 疾病库入口', note: '第三方科普词条入口，未存档原件' }, '对齐家庭排便与便潜血日常观察、防肠套叠急腹症识别与复诊问题清单结构'],
          ['ClinicalTrials.gov', 'BRBNS 与慢流速脉管畸形临床试验注册库（本台实采 37 条快照）', '2026-11-25 快照', { url: 'https://clinicaltrials.gov/search?cond=Blue+Rubber+Bleb+Nevus+Syndrome', kind: 'registry', text: '官方检索入口', note: '本台已存档 37 条实采清洗快照；完整注册档案以官网核验为准' }, '用于工作台「试验匹配」与多中心入排条件逐条三态核对（含中国中心 6 条）']
        ]
      },
      sources: [
        {
          org: 'ISSVA',
          doc: 'ISSVA Classification for Vascular Anomalies',
          version: '国际脉管异常分类',
          entry: true,
          kind: 'hub',
          url: 'https://www.issva.org/classification',
          note: '国际脉管异常研究学会（ISSVA）官方分类标准入口'
        },
        {
          org: 'NCBI MedGen (NIH)',
          doc: 'Blue rubber bleb nevus syndrome (Concept ID: C0206733)',
          version: 'NIH 医学遗传学词条',
          entry: true,
          kind: 'hub',
          url: 'https://www.ncbi.nlm.nih.gov/medgen/C0206733',
          note: 'NCBI MedGen 蓝色橡皮疱样痣综合征医学遗传学词条官方入口'
        }
      ]
    },
    {
      id: 'landscape',
      title: '3. 治疗和研究现状',
      intro: 'BRBNS 治疗遵循多学科协作（消化内镜、血管畸形外科、血液凝血与儿科），主要包含系统性靶向、内镜微创、保肠外科、补铁输血与凝血支持五类手段：',
      points: [
        'mTOR 抑制剂系统性靶向治疗（西罗莫司 Sirolimus / 雷帕霉素）：作用于 TEK/TIE2 双突变下游 PI3K–AKT–mTOR 通路，用于弥漫性胃肠道多发病灶、难治性慢性消化道出血或长期输血依赖患者；用药期需监测稳态全血谷浓度（常见目标 5–15 ng/mL）、空腹甘油三酯与血常规，注意口腔溃疡护理、发热感染期与医生沟通暂停及禁种减毒活疫苗。',
        '消化内镜微创止血（小肠镜 / 胃结肠镜）：借助小肠胶囊内镜（VCE）排查全小肠病灶后，可在双气囊/单气囊小肠镜或胃结肠镜下针对活动性出血或较大隆起病灶行聚多卡醇泡沫硬化剂注射（EIS）、橡皮圈/尼龙绳套扎（EBL/Endoloop）、金属钛夹夹闭或氩离子凝固术（APC）；因小肠病灶常跨全层肠壁，术后需观察迟发穿孔征象。',
        '保肠原则外科手术（Bowel-sparing Resection）：用于急性小肠套叠（无法复位或疑肠坏死）、穿孔、致命性大出血或局灶极高密度病灶；强调术中内镜联合肠壁楔形切除或病灶剥除，避免盲目长段小肠切除以防短肠综合征。',
        '科学补铁与限制性红细胞输注支持：轻中度缺铁常口服铁剂（注意口服铁剂致黑绿便，宜采用免疫法便潜血 FIT 减少假阳性干扰），重度铁耗竭（铁蛋白 <10–15 ng/mL）或不耐受者由医生评估静脉蔗糖铁/羧基麦芽糖铁；浓缩红细胞输注遵循症状与重度贫血（如 Hb <60–70 g/L）导向。',
        '局部血管内凝血（LIC）低分子肝素（LMWH）桥接与皮肤病灶处理：高 D-二聚体伴低纤维蛋白原（<1.5–1.0 g/L）拟行内镜或手术前，须由血液与脉管团队评估低分子肝素抗凝阻断凝血因子消耗；掌跖踩踏痛性或唇舌易出血病灶可行超声引导经皮硬化或 Nd:YAG 激光处理。',
        '以上是文献与指南里列出的手段类别，按受累器官与病情轻重排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。'
      ],
      sources: [
        {
          org: 'U.S. FDA Drugs@FDA',
          doc: 'Rapamune (sirolimus) NDA 021083 Official Regulatory Overview & Label',
          version: '官方监管检索入口',
          entry: true,
          kind: 'hub',
          url: 'https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&varApplNo=021083',
          note: 'FDA 西罗莫司（Sirolimus）官方说明书与药代安全检索入口'
        },
        {
          org: 'NORD（美国国家罕见病组织）',
          doc: 'Blue Rubber Bleb Nevus Syndrome Rare Disease Database',
          version: '公开患者科普条目',
          original: false,
          secondaryUrl: 'https://rarediseases.org/rare-diseases/blue-rubber-bleb-nevus-syndrome/',
          note: '第三方患者组织科普入口'
        }
      ]
    },
    {
      id: 'trend',
      title: '4. 研发与监管动态（客观时间线）',
      intro: '以下仅列举截至 2026-11-25 可查证的分子病理发表、罕见病目录收录与 ClinicalTrials.gov 实采注册事实：',
      points: [
        '2017-01：Soblet 等人在 Journal of Investigative Dermatology（PMID: 27895300）发表分子遗传学研究，在散发性 BRBNS 受累静脉畸形组织中鉴定出 TEK（TIE2）体细胞顺式双突变机制。',
        '2018-05：中国国家卫生健康委员会等五部门联合发布《第一批罕见病目录》，将「蓝色橡皮疱样痣综合征（Blue rubber bleb nevus syndrome）」纳入第 57 号条目；2019 年发布对应《罕见病诊疗指南（2019 年版）》章节。',
        '2018–2026：截至 2026-11-25，本台从 ClinicalTrials.gov API v2 实采并清洗（已剔除健康受试者与预防性疫苗研究）BRBNS 及相关慢流速脉管畸形临床研究共 37 条，其中干预性研究 30 条、观察性研究 7 条、含中国研究中心 6 条，包括直接针对 BRBNS 的西罗莫司中国 IV 期研究（NCT03767660）、胃肠道脉管畸形复发性小肠出血内镜治疗研究（NCT02716545）、欧洲多中心 VASE III 期西罗莫司研究（NCT02638389）、TIE2/PIK3CA 通路靶向研究（NCT07543822）、3.9% 外用西罗莫司凝胶研究（NCT06653842）及痛性静脉畸形合并 LIC 直接口服抗凝药研究（NCT06729034）。'
      ],
      sources: [
        {
          org: 'ClinicalTrials.gov (BRBNS Sirolimus Study)',
          doc: 'Efficacy of Rapamycin (Sirolimus) in the Treatment of BRBNS, Hereditary or Sporadic Venous Malformation (NCT03767660)',
          version: '中国 IV 期登记页',
          entry: true,
          kind: 'hub',
          url: 'https://clinicaltrials.gov/study/NCT03767660',
          note: '西罗莫司治疗蓝色橡皮疱样痣综合征（BRBNS）临床研究官方登记页'
        },
        {
          org: 'ClinicalTrials.gov (VASE Phase III Trial)',
          doc: 'Efficacy and Safety of Sirolimus in Vascular Anomalies That Are Refractory to Standard Care (NCT02638389)',
          version: '多中心 III 期登记页',
          entry: true,
          kind: 'hub',
          url: 'https://clinicaltrials.gov/study/NCT02638389',
          note: 'VASE 国际多中心 III 期西罗莫司治疗难治性脉管异常官方登记页'
        },
        {
          org: 'ClinicalTrials.gov',
          doc: 'Blue Rubber Bleb Nevus Syndrome Official Study Search（本台实采 37 条）',
          version: '2026-11-25',
          original: true,
          kind: 'dataset',
          url: 'https://clinicaltrials.gov/search?cond=Blue+Rubber+Bleb+Nevus+Syndrome',
          note: '本台已存档 37 条实采清洗快照；登记状态未核实，完整档案以官网为准'
        }
      ]
    }
  ]
}
