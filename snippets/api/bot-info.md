## Bot 信息（BotInfo） {#bot-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | Bot QQ 号 |
| `nt` | number | 登录模式：`1` 为 NT，`0` 为 WT；登录时使用对应模式的 API |
| `platform` | string | 账号平台：`android` 或 `pc` |
| `protocol` | string | 账号当前使用的协议：`qq_phone`、`qq_pad` 或 `linux`，必属于 `platform` |
| `device` | [BotDevice](#bot-device) | 账号使用的内置设备 |
| `nickname` | string | 昵称 |
| `status` | number | `0` 离线、`1` 在线、`2` 登录中 |
| `login_time` | number | 最近一次登录成功的 Unix 秒时间戳，尚未登录时为 `0` |
| `online_time` | number | 最近一次上线的 Unix 秒时间戳，尚未上线时为 `0` |
| `level` | number | QQ 等级 |
| `friend_count` | number | 好友数量 |
| `group_count` | number | 群数量 |
| `received` | number | 收到的消息数量 |
| `sent` | number | 发送的消息数量 |
| `extra_info` | string | 运行状态附加说明，可能为空字符串 |

`self_id` 与 `platform` 共同确定账号；`protocol` 是账号属性，不参与定位。协议取值见 [`get_protocol_list`](/api/get_protocol_list)。

### device（BotDevice） {#bot-device}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `device` | string | 设备名称，对应 [`add_account`](/api/add_account) / [`update_account`](/api/update_account) 的 `device` |
| `name` | string | 设备显示名称 |
| `brand` | string | 品牌 |
| `model` | string | 型号 |

内置设备目录见 [`get_device_profile_list`](/api/get_device_profile_list)。
