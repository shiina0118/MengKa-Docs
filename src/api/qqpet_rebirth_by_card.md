# qqpet_rebirth_by_card

凭准备阶段返回的票据与重生卡执行宠物更换领养并保留继承资产。仅支持 `android` 账号。

## 调用流程

1. 先调用 [qqpet_prepare_rebirth_by_card](./qqpet_prepare_rebirth_by_card) 获取临时票据 `ticket`。
2. 在票据有效期内调用本接口，原样传入 `ticket`（不要自行构造或修改）、原宠物 `pet_id` 与 `card_type`。
3. 更换领养提交后，可调用 [qqpet_get_rebirth_migration_status](./qqpet_get_rebirth_migration_status) 查询资产继承迁移进度。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_rebirth_by_card",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "ticket": "REBIRTH_TICKET",
      "card_type": 1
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
| `ticket` | string | 否 | 准备重生卡更换领养返回的临时票据；调用 `qqpet_rebirth_by_card` 时原样传入，不要自行构造或修改 |
| `card_type` | number | 否 | 重生卡类型枚举值 |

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
