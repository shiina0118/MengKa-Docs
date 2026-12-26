# qqpet_get_blind_box_draw_result

按订单号查询盲盒开盒抽取结果。仅支持 `android` 账号。

## 调用流程

1. 先通过 [qqpet_get_blind_box_config](./qqpet_get_blind_box_config) 获取盲盒商品信息，并调用 [qqpet_place_order](./qqpet_place_order) 下单。
2. 将下单返回的订单号原样传入本接口 `request.order_id` 查询本次盲盒抽取结果。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_blind_box_draw_result",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "order_id": "ORDER_ID"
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
| `order_id` | string | 否 | 订单号 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `draw_result` | [object](#response-draw-result) | 盲盒抽取结果与获得物品详情 |

### response.draw_result {#response-draw-result}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | number | 扩展字段，含义暂未明确 |
| `field_6` | object | 扩展字段，含义暂未明确 |
