# 上报 QQ 达人补登卡任务

`qqdaren_report_task`：向 QQ 达人上报小游戏或广告体验时长以领取当日补登卡（每日最多 1 张）。仅支持 `android` 账号。

每次调用只发送一次上报请求，不会自动重试。

## 调用

上报广告体验 30 秒（默认 `app_id` 为 `"0"`）：

```json
{
  "type": "action",
  "id": "1",
  "action": "qqdaren_report_task",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "app_id": "0",
    "duration": 30
  }
}
```

上报小游戏体验 60 秒：

```json
{
  "type": "action",
  "id": "2",
  "action": "qqdaren_report_task",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "app_id": "1108291530",
    "duration": 60
  }
}
```

## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 在线 Bot QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc`（仅 `android` 账号可执行） |
| `duration` | number | 是 | 体验时长（正整数，单位：秒；广告任务通常为 `30`，小游戏任务通常为 `60`） |
| `app_id` | string | 否 | 任务对应的小游戏 AppID；省略或传空字符串时默认为 `"0"`（视频广告任务） |
| `report_timestamp` | number | 否 | 上报时间戳（Unix 秒）；省略或传 `0` 时默认使用当前时间 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 上报结果 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `success` | boolean | 服务端是否成功受理本次上报 |
| `raw_data` | object | 服务端返回的原始业务 JSON 对象 |

## 调用建议与错误处理

1. 建议先调用 [qqdaren_get_info](./qqdaren_get_info) 检查 `has_got_card_today`，当日已领取时无需重复上报。
2. 上报成功后，可再次调用 [qqdaren_get_info](./qqdaren_get_info) 确认 `available_cards` 是否增加以及最新的 `sequence`。

账号离线、非 `android` 平台账号、`duration` 非正整数、参数非法或服务端返回错误码时，调用会报错。
