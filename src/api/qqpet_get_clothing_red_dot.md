# qqpet_get_clothing_red_dot

查询宠物装扮商城、背景、分类标签及礼包红点状态。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_clothing_red_dot",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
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
| `has_clothing_red_dot` | boolean | 是否有装扮红点 |
| `has_background_red_dot` | boolean | 是否有家园背景红点 |
| `has_daily_red_dot` | boolean | 是否有日常福利红点 |
| `tab_red_dots` | [object[]](#response-tab-red-dots) | 各分类标签红点状态列表（每项包含 `key` 标签 ID 与 `value` 布尔值） |
| `field_5` | boolean | 扩展字段，含义暂未明确 |
| `tianquan_red_dots` | [object[]](#response-tianquan-red-dots) | 活动权益红点列表 |
| `has_gift_red_dot` | boolean | 是否有礼包红点 |

### response.tab_red_dots[] {#response-tab-red-dots}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `key` | string | 字典键 |
| `value` | boolean | 字典值 |

### response.tianquan_red_dots[] {#response-tianquan-red-dots}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | boolean | 扩展字段，含义暂未明确 |
