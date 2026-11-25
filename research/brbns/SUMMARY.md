# 蓝色橡皮疱样痣综合征（BRBNS）及 TEK/TIE2 静脉畸形临床试验快照摘要（ClinicalTrials.gov API v2）

- **快照日期**：2026-11-25
- **拉取时间（UTC）**：2026-11-25T12:45:49.510Z
- **原始去重命中**：65 条（已剔除健康受试者/预防性疫苗/非 BRBNS 或非低流速静脉/脉管畸形研究 28 条）
- **最终入库有效条数**：37 条
- **含中国/港澳台中心试验**：6 条
- **健康受试者/预防性疫苗研究入库数**：0 条（采集端已硬性剔除，前端 `trial-match.js` 同时保留硬性 0% 排除兜底与回归单测）
- **数据来源**：ClinicalTrials.gov API v2 (`https://clinicaltrials.gov/api/v2/studies`)
- **声明**：本快照仅作登记字段对照与信息整理，**所有登记状态未核实，不代表入组资格，请以官方登记页及主诊医生评估为准**。

## 检索式与原始命中统计

| source_id | 检索条件 | API totalCount | 本次拉取 | 状态 |
|---|---|---:|---:|---|
| `ctgov-brbns` | Blue Rubber Bleb Nevus Syndrome | 4 | 4 | ok |
| `ctgov-bean-syndrome` | Blue Rubber Bleb / Bean Syndrome / BRBNS | 4 | 4 | ok |
| `ctgov-tek-tie2` | TEK / TIE2 Mutant Venous & Vascular Malformation | 5 | 5 | ok |
| `ctgov-sirolimus-vm` | Venous Malformations + Sirolimus | 6 | 6 | ok |
| `ctgov-sirolimus-vascular` | Vascular Malformations + Sirolimus | 32 | 32 | ok |
| `ctgov-vm-targeted-sclero` | Venous Malformations (Targeted/Sclerotherapy/LIC) | 23 | 23 | ok |
| `ctgov-slow-flow-vascular` | Slow-Flow / GI / Cutaneous Venous Malformations | 8 | 8 | ok |

## 按招募状态分布

| 状态 | 条数 |
|---|---:|
| COMPLETED | 13 |
| RECRUITING | 8 |
| UNKNOWN | 6 |
| NOT_YET_RECRUITING | 6 |
| ACTIVE_NOT_RECRUITING | 2 |
| WITHDRAWN | 1 |
| TERMINATED | 1 |

## 按研究类型分布

| 类型 | 条数 |
|---|---:|
| INTERVENTIONAL | 30 |
| OBSERVATIONAL | 7 |

## 按临床分期分布

| 分期 | 条数 |
|---|---:|
| PHASE2 | 16 |
| N/A | 7 |
| PHASE3 | 6 |
| NA | 6 |
| PHASE4 | 3 |
| PHASE1 | 1 |

## 产物清单

- `data/trials.json`
- `research/brbns/trials.jsonl` (sha256: `9e90a1203a66249a7a820c3cfe93074021fd24254ebb6dcab128ab3d968f2891`)
- `research/brbns/trials.sqlite` (sha256: `21b5a041d4395d3cf5df5939a6d94c2231ab7ca1f2525fb268382e324311bc28`)
- `research/brbns/manifest.json`
- `research/trials-snapshot.json`
