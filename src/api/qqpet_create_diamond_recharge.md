# qqpet_create_diamond_recharge

为指定充值档位创建客户端支付参数。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_create_diamond_recharge",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "user_info": {
        "field_1": 1
      },
      "midas_product": {
        "field_1": "example"
      },
      "activity_info": {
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
| `midas_product` | [object](#request-midas-product) | 否 | 所选充值商品标识与数量 |
| `activity_info` | [object](#request-activity-info) | 否 | 盲盒签到活动周期与规则信息 |

### request.user_info {#request-user-info}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | number | 否 | 扩展字段，含义暂未明确 |
| `field_2` | number | 否 | 扩展字段，含义暂未明确 |
| `field_3` | string | 否 | 扩展字段，含义暂未明确 |

### request.midas_product {#request-midas-product}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | string | 否 | 扩展字段，含义暂未明确 |
| `field_2` | number | 否 | 扩展字段，含义暂未明确 |

### request.activity_info {#request-activity-info}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | string | 否 | 扩展字段，含义暂未明确 |
| `field_2` | string | 否 | 扩展字段，含义暂未明确 |
| `field_3` | string | 否 | 扩展字段，含义暂未明确 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `buy_params` | [object](#response-buy-params) | 生成的客户端充值下单参数 |

### response.buy_params {#response-buy-params}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确 |
| `field_6` | string | 扩展字段，含义暂未明确 |
| `field_7` | number | 扩展字段，含义暂未明确 |
| `field_8` | number | 扩展字段，含义暂未明确 |
| `field_9` | string | 扩展字段，含义暂未明确 |
