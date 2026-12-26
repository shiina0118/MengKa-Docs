# qqpet_clear_level_red_dot

上报并消除宠物等级提升或等级奖励红点。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_clear_level_red_dot",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "red_dot_key": "RED_DOT_KEY"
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
| `red_dot_key` | string | 否 | 等级红点标识字符串，取自 `qqpet_get_numeric_metrics`（`msg_type = 3`）返回的红点信息；请原样回传 |
| `field_3` | number | 否 | 扩展字段，含义暂未明确 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | object | 本次操作的返回数据；操作成功通常返回空对象 `{}`（若服务端附带未公开扩展数据，保留在 `_unknown_fields` Base64 字符串数组中） |
