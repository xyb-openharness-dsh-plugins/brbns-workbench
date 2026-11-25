# 小蓝宝 BrbnsPal · 2026-11-25 冻结交付约束（DEV-REQUIREMENTS-2026-11-25）

> **诚实声明**：**0 患者访谈 / 0 临床审核**。本文件冻结 `brbns-workbench` v0.1.0 交付红线。

## 1. 工程与命名空间硬红线
1. **全局命名空间一致性**：`scripts/migrate-public.mjs` 与 `public/app.js` 必须一致使用 `window.BRBNS_APP`；包名 `@xyb-community/brbns-workbench`；`dsh/index.js` 挂载 `/brbns` 与 `/api/brbns`；`cordis.patch.yml` 挂载 `dshHomePath('brbns')`。
2. **DSH 原生会话合同**：`src/client.js` 直接渲染 React `conversation`（严禁 `h(conversation)`），完整支持 `newSession` 与 `defaultWorkspace`。
3. **双门禁前置**：`package.json` 中 `scripts.check` 必须以 `node scripts/check-frontend-syntax.mjs . && node scripts/check-css-classes.mjs .` 为最前两项，且未定义 CSS 类 `≤ 2`。
4. **零底本残留**：全仓 100% 为 BRBNS（蓝色橡皮疱样痣综合征 / TEK-TIE2 体细胞双突变 / 皮肤与胃肠道多发静脉畸形 / 西罗莫司 / 内镜硬化套扎 / LIC）领域内容，严禁残留任何模板仓或他病种词条与旧命名空间。

## 2. UI 与交互红线
1. **样式对齐层**：`public/style.css` 保留 `UI-COMPAT-BEGIN...END` 对齐层；工具栏筛选控件设置 `min-width: 180px; flex-shrink: 0` 防挤压；桌面端严格隐藏 `.mobile-only`。
2. **单一疾病概要入口**：仅在 `#btn-primer` 上设置单个 `data-primer-open`，严禁出现重复双 `?` 按钮。
3. **治疗双入口落库**：治疗页顶部与底部均提供 `data-action="add-treatment"` 按钮，点击打开 BRBNS 专科 `<dialog>` 并持久化保存至 SQLite。
4. **一图秀 5 刻度与离散评分规范**：横轴固定 5 档日期刻度、顶部系列图例（Legend）、右侧去重叠末端数值标注与底部治疗事件泳道；`GI_BLEED_SCORE` 渲染为离散圆点（无折线）。
5. **临床试验硬性排除**：展示研究三要素 + `.tc-score` 评分块；`public/trial-match.js` 对健康志愿者与预防性疫苗研究硬性返回 `{ pct: 0, tier: '硬性条件不满足' }` 并含单元测试。

## 3. 验收探针与视觉截图
1. `npm run build`、`npm run check`、`npm run audit`（0 失败）全绿。
2. 无头浏览器探针（`probe:page-view`、`probe:primer`）100% 通过。
3. `docs/screenshots/` 产出 10 张实渲截图并经肉眼审阅确认布局整洁。
