# qqpet_get_blind_box_checkin_panel

查询盲盒签到活动信息、累计天数及每日奖励列表。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_blind_box_checkin_panel",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "activity_id": "1"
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
| `activity_id` | string | 否 | 盲盒签到活动 ID；十进制整数字符串 |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `activity_info` | [object](#response-activity-info) | 盲盒签到活动周期与规则信息 |
| `panel_resource` | [object](#response-panel-resource) | 签到面板视觉资源配置 |
| `day_rewards` | [object[]](#response-day-rewards) | 每日签到奖励配置与状态列表 |
| `is_checked_in` | boolean | 今日是否已完成盲盒签到 |
| `checkin_days` | number | 累计已签到天数 |

### response.activity_info {#response-activity-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | number | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_6` | boolean | 扩展字段，含义暂未明确 |

### response.panel_resource {#response-panel-resource}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确 |

### response.day_rewards[] {#response-day-rewards}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_99` | number | 扩展字段，含义暂未明确 |
