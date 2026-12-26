# qqpet_get_rebirth_assets

查询使用指定类型重生卡更换领养时可继承的资产与权益列表。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_rebirth_assets",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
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
| `card_type` | number | 否 | 重生卡类型枚举值 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `rights` | [object[]](#response-rights) | 重生卡可继承资产与权益条目列表 |
| `card_info` | [object](#response-card-info) | 当前重生卡详情信息 |
| `field_3` | boolean | 扩展字段，含义暂未明确 |
| `field_4` | boolean | 扩展字段，含义暂未明确 |

### response.rights[] {#response-rights}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确 |

### response.card_info {#response-card-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | number | 扩展字段，含义暂未明确 |
| `field_3` | boolean | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确 |
| `field_6` | string | 扩展字段，含义暂未明确 |
| `field_7` | object | 扩展字段，含义暂未明确 |
| `field_8` | number | 扩展字段，含义暂未明确 |
| `field_9` | object | 扩展字段，含义暂未明确 |
| `field_10` | string | 扩展字段，含义暂未明确 |
| `field_11` | string | 扩展字段，含义暂未明确 |
| `field_12` | string | 扩展字段，含义暂未明确 |
