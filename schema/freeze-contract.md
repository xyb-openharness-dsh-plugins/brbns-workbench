# Schema 冻结契约（小蓝宝 BrbnsPal · BRBNS）

- **初始迁移文件**：`schema/0001_initial.sql`
- **冻结日期**：`2026-11-25`
- **SHA-256**：`27f28738ad8471d36393da3a1d889cbe4dfcf30482a739217df6d2047de09bf8`

## 冻结守则
1. `0001_initial.sql` 一旦落盘冻结，严禁原地修改；新增字段或表一律通过 `0002_*.sql` 顺序追加迁移。
2. 全库保持 0 判读列、显式 `NULL ≠ 0`、更正只增版本（`ver` / `superseded_by`）、四层事实不合并。
3. `feelings_logs` 缺省 `is_private = 1`，三出口统一通过 `lib/privacy.mjs` 强制过滤。
