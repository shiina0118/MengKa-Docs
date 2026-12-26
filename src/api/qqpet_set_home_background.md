# qqpet_set_home_background

为指定宠物切换或应用家园背景装扮。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_set_home_background",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "item": {
        "field_1": "1"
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
| `pet_id` | string | 否 | 宠物 ID，由 `qqpet_get_user_pet` 等接口返回，不能用 QQ 号代替 |
| `item` | [object](#request-item) | 否 | 待应用的家园背景或装扮条目 |

### request.item {#request-item}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_2` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_4` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_5` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `status` | [object](#response-status) | 背景或装扮设置状态结果 |

### response.status {#response-status}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_3` | number | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
