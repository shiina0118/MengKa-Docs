# qqpet_get_bag_goods

按一级分类标签获取宠物背包中已拥有的装扮或背景。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_bag_goods",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "fir_tab": "1"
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
| `fir_tab` | string | 否 | 一级装扮或背包分类标签 ID，取自 `qqpet_get_clothing` 返回的 `tabs`；十进制整数字符串 |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `fir_tab` | string | 一级装扮或背包分类标签 ID，取自 `qqpet_get_clothing` 返回的 `tabs`；十进制整数字符串 |
| `items` | [object[]](#response-items) | 返回的数据条目列表 |

### response.items[] {#response-items}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_2` | object | 扩展字段，含义暂未明确 |
| `field_3` | object | 扩展字段，含义暂未明确 |
| `field_4` | object | 扩展字段，含义暂未明确 |
| `field_5` | string[] | 扩展字段，含义暂未明确 |
| `field_6` | object | 扩展字段，含义暂未明确 |
| `field_7` | string | 扩展字段，含义暂未明确 |
| `field_8` | object | 扩展字段，含义暂未明确 |
| `field_9` | string | 扩展字段，含义暂未明确 |
| `field_10` | object | 扩展字段，含义暂未明确 |
| `field_11` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_12` | string | 扩展字段，含义暂未明确 |
| `field_13` | string | 扩展字段，含义暂未明确 |
| `field_14` | object | 扩展字段，含义暂未明确 |
