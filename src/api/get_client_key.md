# get_client_key

获取当前 Bot 会话的 client_key。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "get_client_key",
  "params": {
    "self_id": 123456789,
    "platform": "android"
  }
}
```


## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 在线 Bot QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc` |

## 返回值

```js
{ client_key: 'HEX_ENCODED_CLIENTKEY' }
```

`client_key` 使用十六进制编码。
