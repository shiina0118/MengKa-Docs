# qqpet_get_currency_accounts

按币种列表批量查询宠物金币、钻石或代金券账户余额。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_currency_accounts",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "currency_types": [
        1
      ],
      "user_info": {
        "field_1": 1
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
| `currency_types` | number[] | 否 | 待查询的货币类型枚举值列表 |
| `user_info` | [object](#request-user-info) | 否 | 调用端平台与版本信息 |
| `field_3` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

### request.user_info {#request-user-info}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | number | 否 | 扩展字段，含义暂未明确 |
| `field_2` | number | 否 | 扩展字段，含义暂未明确 |
| `field_3` | string | 否 | 扩展字段，含义暂未明确 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `accounts` | [object[]](#response-accounts) | 货币账户余额列表 |

### response.accounts[] {#response-accounts}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `key` | number | 字典键 |
| `value` | object | 字典值 |
