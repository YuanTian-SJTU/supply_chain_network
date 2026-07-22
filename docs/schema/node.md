# Node schema 4.1

Node 是决策网中的标准决策节点。4.1 起，所有内置数据、LocalStorage 数据、完整项目 JSON 和修改包中的节点都使用同一套规范字段。

## 核心字段

| 字段 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `id` | string | 是 | 项目内唯一标识，现有格式为 `N001` 或带随机后缀的新 ID |
| `name` | string | 是 | 节点展示名称 |
| `type` | enum/string | 是 | 决策语义类型：`normal`、`periodic`、`exception`、`feedback`，可由选项管理员扩展 |
| `status` | enum | 是 | 生命周期：`active`、`pending`、`inactive` |
| `metadata` | object | 是 | 可扩展键值对象，缺省为 `{}` |
| `location` | object | 是 | 网络坐标，包含 `stageId` 和 `sceneId` |
| `created_at` | ISO 8601 string | 是 | 创建时间，由系统维护 |
| `updated_at` | ISO 8601 string | 是 | 最近修改时间，由系统维护 |

现有的决策卡、数据机制、机会评分和适用范围字段继续保留，作为 Node 的领域字段。

## 示例

```json
{
  "id": "N001",
  "name": "选择重点经营区域",
  "type": "periodic",
  "status": "active",
  "metadata": {
    "source": "annual-planning"
  },
  "location": {
    "stageId": "S1",
    "sceneId": "C1"
  },
  "created_at": "2026-07-21T00:00:00.000Z",
  "updated_at": "2026-07-21T00:00:00.000Z",
  "summary": "确定年度重点覆盖的基建区域及资源投入顺序。"
}
```

## 约束

- `id` 在 `nodes` 集合中必须唯一。
- `location.stageId` 和 `location.sceneId` 必须引用项目中存在的阶段和场景。
- `type` 和 `status` 必须存在于对应选择目录中。
- `metadata` 只能是 JSON 对象，不能是数组或标量。
- 时间戳必须能解析为有效日期；编辑器负责创建和更新时间，不允许表单直接覆盖。

## 兼容边界

读取层仍接受 4.0 及更早数据。写出层只输出 4.1 规范字段。旧字段将在规范化时迁移并删除，具体规则见[升级说明](../migrations/node-schema-4.1.md)。
