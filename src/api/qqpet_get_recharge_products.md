# qqpet_get_recharge_products

查询指定币种的充值商品或代金券兑换档位列表。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_recharge_products",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "currency_type": 1,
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
| `currency_type` | number | 否 | 货币类型枚举值（如金币、钻石、代金券） |
| `user_info` | [object](#request-user-info) | 否 | 调用端平台与版本信息 |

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
| `products` | [object[]](#response-products) | 充值或代金券档位列表 |
| `tips` | [object](#response-tips) | 充值或兑换页面提示说明 |

### response.accounts[] {#response-accounts}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `key` | number | 字典键 |
| `value` | object | 字典值 |

### response.products[] {#response-products}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_3` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_4` | number | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_6` | object | 扩展字段，含义暂未明确 |
| `field_7` | string | 扩展字段，含义暂未明确 |
| `field_100` | object[] | 扩展字段，含义暂未明确 |

### response.tips {#response-tips}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | object[] | 扩展字段，含义暂未明确 |
