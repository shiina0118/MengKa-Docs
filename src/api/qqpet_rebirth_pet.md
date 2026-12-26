# qqpet_rebirth_pet

将原宠物更换领养为新的候选宠物形象与资料。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_rebirth_pet",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "old_pet_id": "OLD_PET_ID",
      "pet": {
        "field_1": "example"
      }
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
| `old_pet_id` | string | 否 | 原宠物 ID，由 `qqpet_get_user_pet` 返回 |
| `pet` | [object](#request-pet) | 否 | 宠物完整资料对象 |

### request.pet {#request-pet}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | string | 否 | 扩展字段，含义暂未明确 |
| `field_2` | object[] | 否 | 扩展字段，含义暂未明确 |
| `field_3` | object | 否 | 扩展字段，含义暂未明确 |
| `field_4` | object | 否 | 扩展字段，含义暂未明确 |
| `field_5` | object | 否 | 扩展字段，含义暂未明确 |
| `field_6` | object | 否 | 扩展字段，含义暂未明确 |
| `field_7` | object | 否 | 扩展字段，含义暂未明确 |
| `field_8` | object | 否 | 扩展字段，含义暂未明确 |
| `field_100` | object | 否 | 扩展字段，含义暂未明确 |
| `field_101` | string | 否 | 扩展字段，含义暂未明确 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `pet` | [object](#response-pet) | 宠物完整资料对象 |
| `result_code` | number | 更换领养执行结果状态码 |
| `shortfall_guides` | [object[]](#response-shortfall-guides) | 余额不足时的补充引导信息列表 |

### response.pet {#response-pet}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | object[] | 扩展字段，含义暂未明确 |
| `field_3` | object | 扩展字段，含义暂未明确 |
| `field_4` | object | 扩展字段，含义暂未明确 |
| `field_5` | object | 扩展字段，含义暂未明确 |
| `field_6` | object | 扩展字段，含义暂未明确 |
| `field_7` | object | 扩展字段，含义暂未明确 |
| `field_8` | object | 扩展字段，含义暂未明确 |
| `field_100` | object | 扩展字段，含义暂未明确 |
| `field_101` | string | 扩展字段，含义暂未明确 |

### response.shortfall_guides[] {#response-shortfall-guides}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_3` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | number | 扩展字段，含义暂未明确 |
