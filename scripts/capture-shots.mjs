#!/usr/bin/env node
/**
 * capture-shots.mjs — 生成小蓝宝 BrbnsPal 10 张 1280×860 2x 高清真实渲染截图
 * 输出目录：docs/screenshots/*.png
 */
import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { existsSync, mkdirSync } from 'node:fs'
import { dirname, extname, join, normalize, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const PORT = Number(process.env.PORT || 0)
const OUT_DIR = join(ROOT, 'docs', 'screenshots')
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.json': 'application/json',
}

const server = createServer(async (req, rsp) => {
  const path = decodeURIComponent((req.url || '/').split('?')[0])
  if (path === '/favicon.ico') { rsp.writeHead(204).end(); return }
  const file = join(ROOT, normalize(path).replace(/^([/\\])+/, ''))
  try {
    const b = await readFile(file)
    rsp.writeHead(200, { 'content-type': MIME[extname(file)] || 'application/octet-stream' }).end(b)
  } catch { rsp.writeHead(404).end() }
})

const chrome = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
].filter(Boolean).find(existsSync)

let puppeteer
try {
  puppeteer = createRequire('/Users/qinxiaoqiang/.workbuddy/binaries/node/workspace/')('puppeteer-core')
} catch {
  puppeteer = createRequire(import.meta.url)('puppeteer-core')
}

await new Promise((r) => server.listen(PORT, '127.0.0.1', r))
const actualPort = server.address().port
const browser = await puppeteer.launch({ executablePath: chrome, headless: 'new', args: ['--no-sandbox', '--disable-dev-shm-usage'] })
const page = await browser.newPage()
await page.setViewport({ width: 1280, height: 860, deviceScaleFactor: 2 })
const base = `http://127.0.0.1:${actualPort}/prototypes/v0.1/index.html`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
mkdirSync(OUT_DIR, { recursive: true })
const shot = async (name) => {
  await page.screenshot({ path: join(OUT_DIR, name) })
  console.log('saved docs/screenshots/' + name)
}

try {
  await page.goto(base, { waitUntil: 'networkidle0' })
  await page.waitForSelector('.brand-name')
  await sleep(300)

  // 01: 看板总览（档案 A 糖糖 · 儿童多发小肠 BRBNS · 西罗莫司脱输血）
  await shot('01-dashboard-overview.png')

  // 02: 4组8项 194px 3D 翻转指标卡（档案 B 林先生 · 伴慢性消耗性 LIC）
  await page.evaluate(() => {
    window.BRBNS_APP.state.profileId = 'demo-brbns-adult-lic-dbe'
    window.BRBNS_APP.state.page = 'metrics'
    window.BRBNS_APP.state.sub.metrics = 'cards'
    window.BRBNS_APP.render()
    document.querySelector('.flip-card')?.click()
  })
  await sleep(350)
  await shot('02-metrics-cards-flip.png')

  // 03: 多指标一图秀（档案 A 曲线 + 泳道 + GI_BLEED_SCORE 离散圆点）
  await page.evaluate(() => {
    window.BRBNS_APP.state.profileId = 'demo-brbns-pediatric-sirolimus'
    window.BRBNS_APP.state.sel = ['HEMOGLOBIN', 'FERRITIN', 'D_DIMER', 'GI_BLEED_SCORE']
    window.BRBNS_APP.state.page = 'timeline'
    window.BRBNS_APP.state.sub.timeline = 'chart'
    window.BRBNS_APP.render()
  })
  await sleep(300)
  await shot('03-timeline-chart.png')

  // 04: 治疗历程与新增治疗事件弹窗
  await page.evaluate(() => {
    window.BRBNS_APP.state.page = 'treatment'
    window.BRBNS_APP.state.sub.treatment = 'regimen_plan'
    window.BRBNS_APP.render()
    document.querySelector('[data-action="add-treatment"]')?.click()
  })
  await sleep(250)
  await shot('04-treatment-dialog.png')
  await page.evaluate(() => document.getElementById('dialog-cancel')?.click())

  // 05: BRBNS 皮肤/胃肠道受累与 TEK 双突变原话
  await page.evaluate(() => {
    window.BRBNS_APP.state.sub.treatment = 'genetics'
    window.BRBNS_APP.render()
  })
  await sleep(250)
  await shot('05-brbns-genetics.png')

  // 06: 专科随访（LIC 凝血与围内镜 LMWH 桥接防线）
  await page.evaluate(() => {
    window.BRBNS_APP.state.profileId = 'demo-brbns-adult-lic-dbe'
    window.BRBNS_APP.state.page = 'care'
    window.BRBNS_APP.state.sub.care = 'lic_coag'
    window.BRBNS_APP.render()
  })
  await sleep(250)
  await shot('06-care-lic-coag.png')

  // 07: 临床试验三要素与 .tc-score
  await page.evaluate(() => {
    window.BRBNS_APP.state.profileId = 'demo-brbns-pediatric-sirolimus'
    window.BRBNS_APP.state.page = 'trials'
    window.BRBNS_APP.state.sub.trials = 'match'
    window.BRBNS_APP.render()
  })
  await sleep(250)
  await shot('07-trials-match.png')

  // 08: 疾病概要全屏浮层
  await page.evaluate(() => {
    document.getElementById('btn-primer')?.click()
  })
  await sleep(350)
  await shot('08-disease-primer.png')
  await page.keyboard.press('Escape')
  await sleep(200)

  // 09: 复诊准备与私密记录区
  await page.evaluate(() => {
    window.BRBNS_APP.state.page = 'visits'
    window.BRBNS_APP.state.sub.visits = 'feelings'
    window.BRBNS_APP.render()
  })
  await sleep(250)
  await shot('09-visits-privacy.png')

  // 10: 390px 窄屏移动适配
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2 })
  await page.evaluate(() => {
    window.BRBNS_APP.state.page = 'dashboard'
    window.BRBNS_APP.state.sub.dashboard = 'overview'
    window.BRBNS_APP.render()
  })
  await sleep(250)
  await shot('10-mobile-390px.png')
} finally {
  await browser.close()
  server.close()
}
