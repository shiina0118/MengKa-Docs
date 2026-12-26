# qqpet_set_group_pet_auth

开启或关闭当前账号在指定群聊中的宠物展示授权。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_set_group_pet_auth",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "group_code": "123456789",
      "is_authorized": true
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
| `group_code` | string | 否 | 群号；十进制整数字符串 |
| `is_authorized` | boolean | 否 | 是否开启本群宠物展示授权 |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `is_authorized` | boolean | 是否开启本群宠物展示授权 |
