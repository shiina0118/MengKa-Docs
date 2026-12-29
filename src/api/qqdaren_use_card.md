# 使用 QQ 达人补登卡

`qqdaren_use_card`：消耗 QQ 达人补登卡以补登最近 30 天内的登录中断。仅支持 `android` 账号。

每次调用只发送一次消耗请求，不会自动重试。

## 调用

使用 1 张指定补登卡：

```json
{
  "type": "action",
  "id": "1",
  "action": "qqdaren_use_card",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "sequence": 12,
    "use_num": 1,
    "card_id": 1001
  }
}
```

按数量自动选用补登卡（不指定具体卡 ID）：

```json
{
  "type": "action",
  "id": "2",
  "action": "qqdaren_use_card",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "sequence": 12,
    "use_num": 2
  }
}
```

## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 在线 Bot QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc`（仅 `android` 账号可执行） |
| `sequence` | number | 是 | 从 [qqdaren_get_info](./qqdaren_get_info) 的 `response.sequence` 获取的操作序号，需原样回传 |
| `use_num` | number | 否 | 本次消耗补登卡数量（正整数）；省略时若传入 `card_id` / `card_ids` 则取其数量，否则默认为 `1` |
| `card_id` | number | 否 | 指定使用的单张补登卡 ID（正整数）；与 `card_ids` 互斥 |
| `card_ids` | number[] | 否 | 指定使用的补登卡 ID 列表（每项为正整数）；与 `card_id` 互斥 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 补登结果 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `success` | boolean | 补登是否成功 |
| `sequence` | number | 服务端返回的最新操作序号 |
| `login_info` | [LoginDateInfo](./qqdaren_get_info#login-date-info) | 补登后的连续登录与断签状态；服务端未返回时省略 |
| `raw_data` | object | 服务端返回的原始业务 JSON 对象 |

## 调用建议与错误处理

1. 调用前先通过 [qqdaren_get_info](./qqdaren_get_info) 确认 `is_broken` 为 `true`、`available_cards > 0`，并获取最新的 `sequence`。
2. `sequence` 每次使用补登卡后可能递增，连续多次补登时应使用上一次返回的最新 `sequence` 或重新查询。

账号离线、非 `android` 平台账号、未提供 `sequence`、`card_id` 与 `card_ids` 同时传入、数量非正整数，或服务端拒绝（如当前无断签、序号过期或处于青少年模式）时，调用会报错。
