# qqpet_check_order_balance

在下单前校验货币余额、库存限购及商品计价明细。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_check_order_balance",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "user_info": {
        "field_1": 1
      },
      "scene": 1,
      "items": [
        {
          "field_1": "1"
        }
      ]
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
| `user_info` | [object](#request-user-info) | 否 | 调用端平台与版本信息 |
| `scene` | number | 否 | 业务场景枚举值 |
| `items` | [object[]](#request-items) | 否 | 返回的数据条目列表 |

### request.user_info {#request-user-info}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | number | 否 | 扩展字段，含义暂未明确 |
| `field_2` | number | 否 | 扩展字段，含义暂未明确 |
| `field_3` | string | 否 | 扩展字段，含义暂未明确 |

### request.items[] {#request-items}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_2` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_3` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_4` | number | 否 | 扩展字段，含义暂未明确 |
| `field_5` | string | 否 | 扩展字段，含义暂未明确 |
| `field_6` | number | 否 | 扩展字段，含义暂未明确 |
| `field_7` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `check_result` | number | 下单余额与资格校验结果码 |
| `shortfall_guides` | [object[]](#response-shortfall-guides) | 余额不足时的补充引导信息列表 |
| `stock_limits` | [object[]](#response-stock-limits) | 商品限购与剩余库存信息列表 |
| `item_prices` | [object[]](#response-item-prices) | 商品计价明细列表 |

### response.shortfall_guides[] {#response-shortfall-guides}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_3` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | number | 扩展字段，含义暂未明确 |

### response.stock_limits[] {#response-stock-limits}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_3` | number | 扩展字段，含义暂未明确 |

### response.item_prices[] {#response-item-prices}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_3` | number | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_5` | boolean | 扩展字段，含义暂未明确 |
