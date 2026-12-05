# delete_account

删除当前插件所属节点下的离线账号。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "delete_account",
  "params": {
    "self_id": 123456789,
    "platform": "android"
  }
}
```


## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 当前节点下的账号 QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc` |

## 返回值

成功时 `data` 为 `null`：

```json
{ "type": "action_result", "id": "1", "ok": true, "data": null }
```

失败时 `action_result` 为 `ok: false`，`error` 为错误原因。
