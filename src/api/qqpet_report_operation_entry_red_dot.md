# qqpet_report_operation_entry_red_dot

上报指定宠物家园运营活动入口的红点已读状态。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_report_operation_entry_red_dot",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "entry_id": 1,
      "pet_id": "PET_ID",
      "seq": "1",
      "adver_id": "ADVER_ID"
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
| `entry_id` | number | 否 | 运营入口 ID，取自 `qqpet_get_operation_entries` 返回的 `entries[]` |
| `pet_id` | string | 否 | 宠物 ID，由 `qqpet_get_user_pet` 等接口返回，不能用 QQ 号代替 |
| `seq` | string | 否 | 运营入口红点序列号，取自 `entries[]`；十进制整数字符串 |
| `adver_id` | string | 否 | 运营广告或活动标识 ID，取自 `entries[]` |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `entry_id` | number | 运营入口 ID，取自 `qqpet_get_operation_entries` 返回的 `entries[]` |
| `seq` | string | 运营入口红点序列号，取自 `entries[]`；十进制整数字符串 |
| `adver_id` | string | 运营广告或活动标识 ID，取自 `entries[]` |
