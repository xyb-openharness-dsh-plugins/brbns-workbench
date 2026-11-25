/**
 * 身份常量：插件 id、API 前缀、数据根目录名、UI 入口（蓝色橡皮疱样痣综合征 · 小蓝宝 BrbnsPal · 罕见病 #10 / 国家目录 #57）。
 * `PLUGIN_ID` 必须与 cordis.patch.yml 的 insert id 一致（brbns-main）。
 * `API_PREFIX` 必须为包名 slug（brbns-workbench）子串，保证路由同源不碰撞。
 */
export const PLUGIN_ID = 'brbns-main'
export const PACKAGE_NAME = '@xyb-community/brbns-workbench'
export const API_PREFIX = 'brbns'
export const HOME_DIR = 'brbns'
export const DB_FILE = 'brbns_workbench.sqlite'
export const UI_ENTRY = 'index.html'
export const DEV_PORT = 7862
