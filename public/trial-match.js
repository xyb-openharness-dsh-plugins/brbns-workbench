/* 35 号 · BRBNS 临床试验粗筛纯函数（小蓝宝 BrbnsPal · 仅展示层计算）
 * 红线约束：
 *   1. 判据只来自快照真实字段（title/conditions/studyType/overallStatus/hasChinaSite/healthyVolunteers）；未结构化项标 '?' 不进已对照分母；
 *   2. 可对照项不足 2 条不出百分数（pct = null，归入「需补充信息」）；
 *   3. 待确认（'?'）按 0 符合计，不进已对照分母；
 *   4. 受试人群红线：健康人群 / 预防性疫苗试验一律判「硬性条件不满足」（pct: 0）；
 *   5. 符合度 pct 只在展示层计算，不写判读列、不称"入选资格"或"疗效预测"；
 *   6. 登记状态一律标注「未核实，以官方登记页与主诊医生为准 · 快照 2026-11-25」。
 */
;(function (global) {
  'use strict'

  var RELEVANT = /brbns|blue\s+rubber\s+bleb|bean\s+syndrome|venous\s+malformation|vascular\s+malformation|vascular\s+anomal|gastrointestinal\s+vascular|small\s+intestinal\s+bleeding|tie2|\btek\b|sirolimus|rapamycin|everolimus|蓝色橡皮疱|蓝橡皮|静脉畸形|脉管畸形|小肠出血/i

  function items(facts, prefs) {
    var out = []
    var title = String((facts && (facts.fullTitle || facts.title)) || '')
    var conds = Array.isArray(facts && facts.conditions) ? facts.conditions.join(' / ') : String((facts && facts.conditions) || '')
    var haystack = title + ' ' + conds
    var rawType = String((facts && (facts.rawStudyType || facts.studyType)) || '')
    var status = String((facts && (facts.overallStatus || facts.status)) || '')
    var hasChina = Boolean(facts && facts.hasChinaSite)
    var prefType = prefs && prefs.type ? String(prefs.type) : 'all'
    var prefRegion = prefs && prefs.region ? String(prefs.region) : 'all'
    var prefSubtype = prefs && prefs.subtype ? String(prefs.subtype) : 'all'

    /* ① 疾病相关性（硬性条件） */
    var relOk = Boolean(facts && facts.isBrbnsSpecific) || RELEVANT.test(haystack)
    out.push({
      state: relOk ? '✓' : '✕',
      label: '与本台疾病相关（BRBNS / 蓝橡皮疱样痣 / 慢流速静脉畸形 / 消化道脉管畸形出血）',
      hard: true,
      got: '题目「' + (title.length > 48 ? title.slice(0, 48) + '…' : title) + '」',
      req: '登记题目或适应症字段包含 Blue Rubber Bleb / BRBNS / Venous or Vascular Malformation / GI Vascular Bleeding / TEK-TIE2 相关词条'
    })

    /* ①b 受试人群红线：健康人群 / 预防性疫苗试验不是 BRBNS 患者治疗试验 */
    var healthyPop = Boolean(facts && facts.healthyVolunteers) ||
      /healthy\s+(volunteer|participant|female|male|adult|subject|women|men)s?|健康(人群|志愿者|女性|男性|受试者)/i.test(haystack + ' ' + title)
    var prophVaccine = /vaccin|疫苗/i.test(haystack + ' ' + title) &&
      /immunogenicity|prophylactic|preventive|phase\s*1\s*healthy|免疫原性|预防性/i.test(haystack + ' ' + title) &&
      !/therapeutic|treatment of|blue\s+rubber|venous\s+malformation|vascular\s+malformation|治疗性/i.test(title)
    if (healthyPop || prophVaccine) {
      out.push({
        state: '✕',
        label: '受试人群为 BRBNS 患者（非健康人群 / 预防性疫苗试验）',
        hard: true,
        got: '题目/入排字段提示：接受健康志愿者或属于预防性疫苗研究',
        req: '本台只对照 BRBNS 患者治疗/随访类研究；健康人群或预防性疫苗试验不适用已确诊患者'
      })
    }

    /* ② 研究类型偏好（建档确认后参与对照） */
    if (prefType !== 'all') {
      var wantInterv = prefType === 'interventional'
      var isInterv = /INTERVENTIONAL|干预|介入/i.test(rawType)
      var isObs = /OBSERVATIONAL|观察/i.test(rawType)
      var typeKnown = isInterv || isObs
      out.push({
        state: !typeKnown ? '?' : ((wantInterv && isInterv) || (!wantInterv && isObs) ? '✓' : '✕'),
        label: '研究类型与偏好一致',
        hard: false,
        got: rawType ? '快照字段 studyType：「' + rawType + '」' : '快照未填 studyType（待核原登记页）',
        req: '建档偏好：' + (wantInterv ? '干预性研究（INTERVENTIONAL）' : '观察性研究（OBSERVATIONAL）')
      })
    } else if (rawType) {
      out.push({
        state: /INTERVENTIONAL|OBSERVATIONAL|干预|观察/i.test(rawType) ? '✓' : '?',
        label: '已登记明确研究类型',
        hard: false,
        got: '快照字段 studyType：「' + rawType + '」',
        req: '登记库具备明确研究类型字段'
      })
    }

    /* ③ 地区/中国中心偏好 */
    if (prefRegion === 'china') {
      out.push({
        state: hasChina ? '✓' : '✕',
        label: '登记信息含中国/港澳台研究中心',
        hard: false,
        got: hasChina ? '快照地区字段含中国/港澳台中心（待核实地开组状态）' : '快照地区字段未见中国中心',
        req: '建档偏好：优先查看含中国/港澳台中心的登记研究'
      })
    }

    /* ④ 临床情景/靶向与内镜/LIC 关键词（仅当患者建档确认了情景） */
    if (prefSubtype === 'brbns_sirolimus_mtor') {
      var mentionsMtor = /brbns|blue\s+rubber|sirolimus|rapamycin|everolimus|mtor|tie2|\btek\b|西罗莫司|雷帕霉素|依维莫司/i.test(haystack)
      out.push({
        state: mentionsMtor ? '✓' : '?',
        label: '登记词条涉及西罗莫司 / mTOR / TIE2 通路靶向治疗',
        hard: false,
        got: mentionsMtor ? '标题/适应症含 BRBNS、西罗莫司、依维莫司或 TIE2/mTOR 相关词条（具体入排需核方案原文）' : '快照摘要未结构化标注 mTOR/TIE2 靶向要求，标为待确认',
        req: '档案已确认 mTOR/TIE2 靶向随访情景，实际入排条件以研究方案原文为准'
      })
    } else if (prefSubtype === 'brbns_gi_endoscopy') {
      var mentionsGi = /gastrointestinal|small\s+intestinal|bleeding|endoscop|thalidomide|angiogenesis|消化道|小肠出血|内镜/i.test(haystack)
      out.push({
        state: mentionsGi ? '✓' : '?',
        label: '登记词条涉及胃肠道脉管畸形 / 小肠出血或内镜干预',
        hard: false,
        got: mentionsGi ? '标题/适应症含胃肠道脉管畸形、复发性小肠出血或内镜治疗相关词条' : '快照摘要未结构化标注消化道/内镜分组要求，标为待确认',
        req: '档案已确认消化道出血与内镜随访情景，实际入排条件以方案原文为准'
      })
    } else if (prefSubtype === 'brbns_lic_coag') {
      var mentionsLic = /coagulopath|lic|anticoag|doac|rivaroxaban|apixaban|d-dimer|venous\s+malformation|凝血|抗凝|静脉畸形/i.test(haystack)
      out.push({
        state: mentionsLic ? '✓' : '?',
        label: '登记词条涉及静脉畸形局部血管内凝血（LIC）或抗凝管理',
        hard: false,
        got: mentionsLic ? '标题/适应症含凝血障碍、抗凝或静脉畸形相关词条' : '快照摘要未结构化标注 LIC 凝血分组要求，标为待确认',
        req: '档案已确认 LIC 凝血防线情景，实际入排条件以方案原文为准'
      })
    }

    /* ⑤ 招募状态（硬口径：登记状态未核实，始终标待确认 '?' 不进分母） */
    out.push({
      state: '?',
      label: '当前招募与入排资格（待核官方登记页）',
      hard: false,
      got: '快照登记状态：' + (status || '未知') + '（登记状态一律未核实，条目无法结构化替代入排审核，标为待确认，需核方案原文 · 快照 2026-11-25）',
      req: '实时在招且符合全部入排标准——以 ClinicalTrials.gov 官方登记页与研究中心核实为准'
    })

    return out
  }

  function score(itemList) {
    var list = itemList || []
    var hardFail = list.some(function (i) { return i.hard && i.state === '✕' })
    var comparable = list.filter(function (i) { return i.state !== '?' })
    var unknown = list.filter(function (i) { return i.state === '?' }).length
    if (hardFail) {
      return {
        pct: 0,
        ok: 0,
        m: comparable.length,
        unknown: unknown,
        tier: '硬性条件不满足',
        reason: '未满足硬性条件（疾病相关性或受试人群为 BRBNS 患者）；仅作粗筛参考，登记状态未核实 · 快照 2026-11-25'
      }
    }
    if (comparable.length < 2) {
      return {
        pct: null,
        ok: comparable.filter(function (i) { return i.state === '✓' }).length,
        m: comparable.length,
        unknown: unknown,
        tier: '需补充信息',
        reason: '可对照项不足 2 条，暂不出粗筛百分数；待确认项按 0 符合计，需核方案原文 · 快照 2026-11-25'
      }
    }
    var ok = comparable.filter(function (i) { return i.state === '✓' }).length
    var pct = Math.round((ok / comparable.length) * 100)
    return {
      pct: pct,
      ok: ok,
      m: comparable.length,
      unknown: unknown,
      tier: tierOf(pct),
      reason: '粗筛符合度仅反映已对照字段命中比例，不是入组资格，也不代表效果；登记状态未核实 · 快照 2026-11-25'
    }
  }

  function tierOf(pct) {
    if (pct == null) return '需补充信息'
    if (pct >= 75) return '字段都对得上'
    if (pct >= 40) return '部分对得上'
    if (pct >= 1) return '需补充信息'
    return '硬性条件不满足'
  }

  function tierLabel(pct) {
    if (pct == null) return '需补充信息（可对照不足 2 条）'
    if (pct >= 75) return '高 · 字段都对得上'
    if (pct >= 40) return '中 · 部分对得上'
    if (pct >= 1) return '低 · 少数对得上'
    return '硬性条件不满足'
  }

  global.BrbnsTrialMatch = {
    items: items,
    score: score,
    tier: tierOf,
    tierLabel: tierLabel,
    RELEVANT: RELEVANT
  }
})(typeof window !== 'undefined' ? window : globalThis)
