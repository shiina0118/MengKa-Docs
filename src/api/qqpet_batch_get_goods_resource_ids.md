# qqpet_batch_get_goods_resource_ids

按商品 ID 列表批量查询对应的装扮资源信息。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_batch_get_goods_resource_ids",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "good_ids": [
        "10001"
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
| `good_ids` | string[] | 否 | 待查询资源的商品 ID 列表；十进制整数字符串 |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `goods` | [object[]](#response-goods) | 商品与关联资源列表 |

### response.goods[] {#response-goods}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_3` | string[] | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_4` | number | 扩展字段，含义暂未明确 |
| `field_5` | number | 扩展字段，含义暂未明确 |
| `field_7` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_8` | number[] | 扩展字段，含义暂未明确 |
| `field_9` | boolean | 扩展字段，含义暂未明确 |
| `field_10` | object | 扩展字段，含义暂未明确 |
| `field_11` | string[] | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_12` | object | 扩展字段，含义暂未明确 |
| `field_13` | number | 扩展字段，含义暂未明确 |
| `field_15` | string | 扩展字段，含义暂未明确 |
| `field_16` | object | 扩展字段，含义暂未明确 |
| `field_100` | object[] | 扩展字段，含义暂未明确 |
