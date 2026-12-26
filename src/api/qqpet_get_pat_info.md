# qqpet_get_pat_info

访问他人宠物家园时查询可触发的拍一拍互动提示信息。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_pat_info",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "friend_uin": "123456789",
      "is_stranger": false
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
| `friend_uin` | string | 否 | 目标好友 QQ 号；十进制整数字符串 |
| `is_stranger` | boolean | 否 | 目标用户是否为非好友关系 |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `pat_info` | [object](#response-pat-info) | 好友宠物拍一拍互动文案与类型信息 |

### response.pat_info {#response-pat-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | boolean | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | number | 扩展字段，含义暂未明确 |
