# qqpet_get_blind_box_config

查询盲盒奖池配置、商品价格与抽取进度。仅支持 `android` 账号。

## 调用流程

1. 调用本接口查询盲盒奖池信息、单抽/连抽商品信息与保底进度。
2. 使用奖池对应的商品条目调用 [qqpet_place_order](./qqpet_place_order) 完成盲盒下单并保存返回的订单号。
3. 调用 [qqpet_get_blind_box_draw_result](./qqpet_get_blind_box_draw_result) 传入 `pet_id` 与 `order_id` 获取开盒抽取结果。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_blind_box_config",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "lottery_id": "LOTTERY_ID",
      "batch_id": "1",
      "base_resource_id": "1001"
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
| `lottery_id` | string | 否 | 盲盒奖池 ID |
| `batch_id` | string | 否 | 盲盒批次 ID；十进制整数字符串 |
| `base_resource_id` | string | 否 | 宠物基础形象资源 ID，来自 `qqpet_get_user_pet` 返回的宠物基础资源标识；十进制整数字符串 |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `lottery_box` | [object](#response-lottery-box) | 盲盒奖池配置、价格与保底详情 |

### response.lottery_box {#response-lottery-box}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 扩展字段，含义暂未明确 |
| `field_2` | object | 扩展字段，含义暂未明确 |
| `field_3` | object | 扩展字段，含义暂未明确 |
| `field_4` | object | 扩展字段，含义暂未明确 |
| `field_5` | object | 扩展字段，含义暂未明确 |
| `field_6` | object | 扩展字段，含义暂未明确 |
