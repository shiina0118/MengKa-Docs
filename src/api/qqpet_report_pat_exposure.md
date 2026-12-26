# qqpet_report_pat_exposure

上报好友宠物拍一拍互动提示的展示曝光记录。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_report_pat_exposure",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "friend_uin": "123456789",
      "pat_type": 1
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
| `pat_type` | number | 否 | 拍一拍提示类型值，取自 `qqpet_get_pat_info` 返回结果 |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | object | 本次操作的返回数据；操作成功通常返回空对象 `{}`（若服务端附带未公开扩展数据，保留在 `_unknown_fields` Base64 字符串数组中） |
