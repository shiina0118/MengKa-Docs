# get_bot_info

获取当前插件服务绑定节点下指定 Bot 的运行信息。账号可以处于离线、登录中或在线状态。使用 `self_id` 与 `platform` 定位账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "get_bot_info",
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
| `platform` | string | 是 | 账号平台：`android` 或 `pc`，与 `self_id` 共同定位账号 |

## 返回值

```json
{
  "self_id": 123456789,
  "nt": 1,
  "platform": "android",
  "protocol": "qq_phone",
  "device": {
    "device": "sm-s741n",
    "name": "Galaxy S26 FE",
    "brand": "samsung",
    "model": "SM-S741N"
  },
  "nickname": "示例账号",
  "status": 1,
  "login_time": 1710000000,
  "online_time": 1710000060,
  "level": 42,
  "friend_count": 100,
  "group_count": 20,
  "received": 1234,
  "sent": 567,
  "extra_info": ""
}
```

返回 [BotInfo](#bot-info) 对象。`platform` 定位账号，`protocol` 表示该账号当前使用的协议。

<!--@include: ../../snippets/api/bot-info.md-->
