# qqpet_get_diary_calendar

按月份查询宠物日记月历概览、心情统计与相邻月份标识。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_diary_calendar",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "month": "2026-12"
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
| `month` | string | 否 | 查询月份字符串，格式为 `"YYYY-MM"`（如 `"2026-12"`） |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `calendar_data` | [object](#response-calendar-data) | 当月日记日历条目与心情统计数据 |
| `last_month` | string | 上一可用月份标识（`"YYYY-MM"`） |
| `next_month` | string | 下一可用月份标识（`"YYYY-MM"`） |
| `adopt_date_id` | string | 宠物领养日期标识（`"YYYY-MM-DD"`） |
| `field_5` | string | 扩展字段，含义暂未明确 |

### response.calendar_data {#response-calendar-data}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object[] | 扩展字段，含义暂未明确 |
| `field_2` | object | 扩展字段，含义暂未明确 |
| `field_3` | object | 扩展字段，含义暂未明确 |
