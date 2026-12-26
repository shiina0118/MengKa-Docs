# qqpet_exchange_voucher

消耗宠物钻石兑换指定档位的宠物代金券。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_exchange_voucher",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "user_info": {
        "field_1": 1
      },
      "product": {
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
| `user_info` | [object](#request-user-info) | 否 | 调用端平台与版本信息 |
| `product` | [object](#request-product) | 否 | 所选兑换档位商品标识与数量 |

### request.user_info {#request-user-info}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | number | 否 | 扩展字段，含义暂未明确 |
| `field_2` | number | 否 | 扩展字段，含义暂未明确 |
| `field_3` | string | 否 | 扩展字段，含义暂未明确 |

### request.product {#request-product}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | string | 否 | 扩展字段，含义暂未明确 |
| `field_2` | number | 否 | 扩展字段，含义暂未明确 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `order_result` | number | 兑换或下单结果状态码 |
| `order_id` | string | 订单号 |
| `field_3` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_4` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `tier` | [object](#response-tier) | 当前兑换或充值档位详情 |

### response.tier {#response-tier}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_3` | object | 扩展字段，含义暂未明确 |
| `field_4` | object | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
