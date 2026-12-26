# qqpet_save_one_suit

保存或更新一套宠物自定义装扮套装。仅支持 `android` 账号。

## 调用流程

1. 先调用 [qqpet_get_my_suits](./qqpet_get_my_suits) 获取已有套装列表 `response.suits[]`（或按需组装完整套装结构）。
2. 调用本接口传入 `client_version`、`base_resource_id` 与完整套装对象 `suit`，保存成功后从 `response.suit_id` 获取套装 ID。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_save_one_suit",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "client_version": "9.3.80",
      "base_resource_id": "1001",
      "suit": {
        "field_1": {}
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
| `client_version` | string | 否 | 客户端版本号（如 `"9.3.80"`） |
| `base_resource_id` | string | 否 | 宠物基础形象资源 ID，来自 `qqpet_get_user_pet` 返回的宠物基础资源标识；十进制整数字符串 |
| `suit` | [object](#request-suit) | 否 | 完整套装对象，建议先通过 `qqpet_get_my_suits` 查询获取后再调整或回传 |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

### request.suit {#request-suit}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | object | 否 | 扩展字段，含义暂未明确 |
| `field_2` | object | 否 | 扩展字段，含义暂未明确 |
| `field_3` | string | 否 | 扩展字段，含义暂未明确 |
| `field_4` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_5` | string | 否 | 扩展字段，含义暂未明确 |
| `field_6` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `suit_id` | string | 套装 ID，由 `qqpet_get_my_suits` 或 `qqpet_save_one_suit` 返回 |
| `field_2` | boolean | 扩展字段，含义暂未明确 |
| `toast_window` | [object](#response-toast-window) | 保存后的提示弹窗信息，未下发时省略 |
| `field_4` | string[] | 扩展字段，含义暂未明确；十进制整数字符串 |

### response.toast_window {#response-toast-window}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确 |
