# qqpet_get_my_suits

获取当前宠物已保存的自定义套装列表。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_my_suits",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "client_version": "9.3.80",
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
| `client_version` | string | 否 | 客户端版本号（如 `"9.3.80"`） |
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
| `suits` | [object[]](#response-suits) | 已保存的宠物自定义套装列表 |
| `resource_info` | [object](#response-resource-info) | 公共渲染资源配置信息，未下发时省略 |

### response.suits[] {#response-suits}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 扩展字段，含义暂未明确 |
| `field_2` | object | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_5` | string | 扩展字段，含义暂未明确 |
| `field_6` | string | 扩展字段，含义暂未明确；十进制整数字符串 |

### response.resource_info {#response-resource-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object[] | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |
