# cancel_login

取消账号当前正在进行的登录流程，或停止当前会话并回到离线状态。只能操作当前插件所属节点下的账号，NT、WT 和扫码登录共用本接口。

## 作用

| 账号状态 | 执行结果 |
| --- | --- |
| 登录中 | 取消当前登录和等待验证流程，断开连接并恢复为离线，`stopped` 为 `true` |
| 已登录 | 下线账号并断开连接，`stopped` 为 `true` |
| 已离线 | 保持离线状态并正常返回，`stopped` 为 `false` |

与 [`offline_account`](/api/offline_account) 相比，本接口在账号已离线时仍返回 `ok: true`（`stopped: false`），适合在取消登录或超时收尾时直接调用。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "cancel_login",
  "params": {
    "self_id": 123456789,
    "platform": "android"
  }
}
```

## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 当前节点下的 Bot QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc` |

## 返回值

成功时返回当前账号的离线状态信息：

```json
{
  "status": 0,
  "extra_info": "账号已主动离线",
  "offline_reason": "active",
  "stopped": true
}
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `status` | number | 当前账号状态，`0` 表示已离线 |
| `extra_info` | string | 账号附加状态说明；主动取消登录或下线后为 `"账号已主动离线"` |
| `offline_reason` | string | 离线原因分类，取值与 [`bot_offline`](/events/bot_offline#offline-reason) 一致；无离线原因时为空字符串 |
| `stopped` | boolean | 本次调用是否实际停止了进行中的登录或在线会话；账号原本已离线时为 `false` |

参数错误、账号不存在或账号不属于当前节点时返回 `ok: false`。
