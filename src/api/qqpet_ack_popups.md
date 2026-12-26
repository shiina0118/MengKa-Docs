# qqpet_ack_popups

按弹窗 ID 列表上报确认已展示或已处理的家园弹窗。仅支持 `android` 账号。

## 调用流程

1. 调用 [qqpet_get_popups](./qqpet_get_popups) 获取当前待展示的家园弹窗列表 `response.popups[]`。
2. 处理或展示完成后，将对应弹窗 ID 放入 `request.ids` 调用本接口确认已读，避免重复下发。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_ack_popups",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "ids": [
        "POPUP_ID_1"
      ]
    }
  }
}
```

## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 在线 Bot QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc` |
| `request` | [Request](#request) | 否 | 本次操作的参数，默认 `{}` |

### request（Request） {#request}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `pet_id` | string | 否 | 宠物 ID，由 `qqpet_get_user_pet` 等接口返回，不能用 QQ 号代替 |
| `ids` | string[] | 否 | 已确认展示或消费的弹窗 ID 列表，取自 `qqpet_get_popups` 返回的 `popups[]` |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `count` | number | 单页请求条数或已确认数量 |
