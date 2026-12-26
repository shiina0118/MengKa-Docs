# qqpet_prepare_rebirth_by_card

提交新宠物资料与重生卡类型，获取执行重生卡更换所需的临时票据。仅支持 `android` 账号。

## 调用流程

1. 先通过 [qqpet_get_candidate_pets](./qqpet_get_candidate_pets) 选择新宠物形象并准备好昵称等资料，必要时可调用 [qqpet_get_rebirth_assets](./qqpet_get_rebirth_assets) 查看可继承资产。
2. 调用本接口传入 `old_pet_id`、新宠物对象 `pet` 与 `card_type`，保存返回的临时票据 `response.ticket`（注意在 `expire_time` 前使用）。
3. 调用 [qqpet_rebirth_by_card](./qqpet_rebirth_by_card) 原样传入 `pet_id`（原宠物 ID）、`ticket` 与 `card_type` 执行更换领养。
4. 执行成功后可轮询 [qqpet_get_rebirth_migration_status](./qqpet_get_rebirth_migration_status) 直至 `is_finished` 为 `true`。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_prepare_rebirth_by_card",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "old_pet_id": "OLD_PET_ID",
      "pet": {
        "field_1": "example"
      },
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
| `old_pet_id` | string | 否 | 原宠物 ID，由 `qqpet_get_user_pet` 返回 |
| `pet` | [object](#request-pet) | 否 | 宠物完整资料对象 |
| `card_type` | number | 否 | 重生卡类型枚举值 |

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
| `ticket` | string | 准备重生卡更换领养返回的临时票据；调用 `qqpet_rebirth_by_card` 时原样传入，不要自行构造或修改 |
| `expire_time` | string | 临时票据过期时间戳；十进制整数字符串 |
