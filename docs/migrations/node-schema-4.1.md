# Node schema 4.1 升级说明

本项目是离线静态应用，没有后端数据库或独立 API。Issue #1 中的数据库迁移对应项目 JSON、LocalStorage、基准版和修改包的迁移；API contract 对应完整项目 JSON 的导入导出契约。

## 字段映射

| 4.0 旧字段 | 4.1 新字段 | 迁移策略 |
| --- | --- | --- |
| `title` | `name` | 保留原值 |
| `status` | `type` | 当旧值为 `normal`、`periodic`、`exception`、`feedback` 时迁移 |
| 无 | `status` | 补为 `active` |
| `stageId` | `location.stageId` | 保留原引用 |
| `sceneId` | `location.sceneId` | 保留原引用 |
| 无 | `metadata` | 补为 `{}` |
| 无 | `created_at` | 使用项目 `meta.updated`；没有有效日期时使用 Unix epoch |
| 无 | `updated_at` | 初次迁移时与 `created_at` 相同 |
| 选择目录 `nodeStatuses` | `nodeTypes` | 目录及自定义选项一并迁移 |

## 自动迁移

- 页面启动、导入 JSON、读取 LocalStorage 和合并修改包时都会执行 `normalizeProject`。
- 已存在的 LocalStorage key 不变，因此升级页面不会丢失本机编辑数据。
- 新建节点自动写入 `created_at` 和 `updated_at`；编辑节点只更新 `updated_at`。
- 完整项目导出只包含 4.1 字段，不再写出 `title`、`stageId`、`sceneId`。

## 命令行迁移

```bash
node scripts/migrate-node-schema.js old-project.json migrated-project.json
```

生成浏览器可加载的种子数据：

```bash
node scripts/migrate-node-schema.js migrated-project.json assets/data.js --window-var DecisionData
```

迁移脚本会先规范化并校验所有节点，校验失败时不会生成可用结果。

## 弃用计划

- 4.1：读取旧字段，写出新字段；文档和内置数据全部切换到新字段。
- 后续主版本：可以删除旧字段读取兼容层。删除前应先确认所有历史基准版和修改包都已经过 4.1 导入导出。

## 验证

```bash
node tests/node-schema.test.js
```

测试覆盖旧字段迁移、选择目录迁移、时间戳维护、规范种子数据和项目校验。
