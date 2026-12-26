# qqpet_take_medicine

购买指定药品并喂食治疗生病宠物。仅支持 `android` 账号。

## 调用流程

1. 先调用 [qqpet_get_sickness_doctor](./qqpet_get_sickness_doctor) 查询当前病情与可选药品列表。
2. 从返回的 `medicines[]` 中选取目标药品标识填入 `request.medicine_id`，并传入 `request.pet_id` 执行治疗。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_take_medicine",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "medicine_id": "MEDICINE_ID",
      "pet_id": "PET_ID"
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
| `medicine_id` | string | 否 | 药品 ID，取自 `qqpet_get_sickness_doctor` 返回的 `medicines[]` |
| `pet_id` | string | 否 | 宠物 ID，由 `qqpet_get_user_pet` 等接口返回，不能用 QQ 号代替 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `status_info` | [object](#response-status-info) | 服药后的宠物最新数值状态信息 |
| `sickness_info` | [object](#response-sickness-info) | 服药后的宠物生病与康复倒计时信息 |
| `behavior` | [object](#response-behavior) | 服药触发的宠物反馈动作表现 |

### response.status_info {#response-status-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |

### response.sickness_info {#response-sickness-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_3` | number | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确 |
| `field_6` | object | 扩展字段，含义暂未明确 |
| `field_7` | string | 扩展字段，含义暂未明确；十进制整数字符串 |

### response.behavior {#response-behavior}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | object[] | 扩展字段，含义暂未明确 |
| `field_3` | boolean | 扩展字段，含义暂未明确 |
| `field_4` | boolean | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确 |
| `field_6` | object[] | 扩展字段，含义暂未明确 |
| `field_7` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_8` | object[] | 扩展字段，含义暂未明确 |
