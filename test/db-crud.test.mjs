import test from 'node:test'
import assert from 'node:assert/strict'
import { openStore, closeStore, seedDemoData, readBootstrap, createSubject, deleteSubject, addRecord, saveHospital } from '../lib/db.mjs'

test('SQLite 真实持久化 CRUD：新建档案、写入治疗事件与化验/内镜、删除真实档案保护演示档案', () => {
  const db = openStore(':memory:')
  try {
    const seeded = seedDemoData(db)
    assert.equal(seeded.profiles, 3)

    const created = createSubject(db, { name: '测试BRBNS随访档案', ageYears: 8, meta: '儿童多发小肠 BRBNS · TEK 双突变' })
    assert.ok(created.profileKey.startsWith('local-'))
    assert.equal(created.isDemo, false)

    const labRes = addRecord(db, {
      kind: 'lab',
      profileKey: created.profileKey,
      payload: { metricKey: 'HEMOGLOBIN', date: '2026-11-22', value: 122, unit: 'g/L', carePhase: '西罗莫司靶向期', org: '检验科' },
    })
    assert.equal(labRes.ok, true)

    const trRes = addRecord(db, {
      kind: 'treatment',
      profileKey: created.profileKey,
      payload: { courseKind: 'sirolimus', title: '西罗莫司 0.8mg/m²', startDate: '2026-11-23', regimenText: '0.8mg/m² q12h 口服，谷浓度目标 5–10 ng/mL', statusText: '进行中' },
    })
    assert.equal(trRes.ok, true)

    const hospRes = saveHospital(db, { profileKey: created.profileKey, name: '示例消化内镜中心', dept: '血管畸形多学科门诊', contact: '3楼' })
    assert.equal(hospRes.ok, true)

    const boot = readBootstrap(db)
    const subj = boot.profiles.find((p) => p.id === created.profileKey)
    assert.ok(subj)
    assert.equal(subj.labs.length, 1)
    assert.equal(subj.labs[0].value, 122)
    assert.equal(subj.treatments.length, 1)
    assert.equal(subj.treatments[0].title, '西罗莫司 0.8mg/m²')
    assert.equal(subj.hospitals.length, 1)

    const denyDemo = deleteSubject(db, 'demo-brbns-pediatric-sirolimus')
    assert.equal(denyDemo.deleted, null)

    const delReal = deleteSubject(db, created.profileKey)
    assert.equal(delReal.deleted, created.profileKey)
  } finally {
    closeStore(db)
  }
})
