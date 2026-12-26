# qqpet_get_diary_detail

按日期标识查询宠物当日日记正文与漫画条目详情。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_diary_detail",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "day_id": "2026-12-26"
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
| `field_2` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |
| `day_id` | string | 否 | 查询日期标识，格式为 `"YYYY-MM-DD"`，取自 `qqpet_get_diary_calendar` 返回的月历数据 |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `day_item` | [object](#response-day-item) | 当日日记正文、性格变化与四格漫画详情 |
| `prev_day_id` | string | 上一篇日记日期标识 |
| `next_day_id` | string | 下一篇日记日期标识 |
| `field_4` | boolean | 扩展字段，含义暂未明确 |

### response.day_item {#response-day-item}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | object[] | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | number | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确 |
| `field_6` | string | 扩展字段，含义暂未明确 |
| `field_7` | object | 扩展字段，含义暂未明确 |
| `field_8` | number | 扩展字段，含义暂未明确 |
