# qqpet_get_sickness_doctor

查询生病宠物的诊断信息及可选治疗药品列表。仅支持 `android` 账号。

## 调用流程

1. 当 [qqpet_get_numeric_metrics](./qqpet_get_numeric_metrics)（`msg_type = 9`）返回 `sickness.sickness_info.sickness_type !== 0` 时，说明宠物处于生病状态。
2. 调用本接口传入 `pet_id`，从 `response.medicines[]` 中查看可选治疗药品及其药品 ID。
3. 选择目标药品后调用 [qqpet_take_medicine](./qqpet_take_medicine) 完成购药与喂药治疗。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_sickness_doctor",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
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
| `pet_id` | string | 否 | 宠物 ID，由 `qqpet_get_user_pet` 等接口返回，不能用 QQ 号代替 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `medicines` | [object[]](#response-medicines) | 可选治疗药品列表（包含药品 ID、名称、价格与疗效说明） |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确 |
| `field_6` | string | 扩展字段，含义暂未明确 |

### response.medicines[] {#response-medicines}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_6` | string | 扩展字段，含义暂未明确 |
| `field_7` | string | 扩展字段，含义暂未明确 |
| `field_8` | boolean | 扩展字段，含义暂未明确 |
