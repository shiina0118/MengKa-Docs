# add_account

向当前插件节点添加 Bot 账号。账号身份由 `self_id` 与 `platform` 共同确定，`protocol` 是账号的属性，必须是该平台支持的协议。

- `platform` 为 `android` 时，`protocol` 可选 `qq_phone`、`qq_pad`，必须提供密码。
- `platform` 为 `pc` 时，`protocol` 只能是 `linux`，可以省略密码，之后改用扫码登录。
- `device` 必填，取 [`get_device_profile_list`](/api/get_device_profile_list) 返回的 `device`；设备由服务端内置，须与 `platform` 匹配。

添加后，NT 密码登录调用 [`ntlogin_login_account`](/api/ntlogin_login_account)，WT 密码登录调用 [`wtlogin_login_account`](/api/wtlogin_login_account)；`pc` 平台扫码登录调用 [`get_login_qr`](/api/get_login_qr)。WT 密码登录目前仅支持 `android` 平台。

同一 `self_id` 可以在 `android` 和 `pc` 各有一个账号；同一平台内只能有一个账号，协议通过编辑账号更换。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "add_account",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "protocol": "qq_phone",
    "password": "YOUR_ACCOUNT_PASSWORD",
    "device": "sm-s741n",
    "nt": 1
  }
}
```

以上示例添加一个 `android` 平台、使用 `qq_phone` 协议的 NT 账号，设备取内置的 `sm-s741n`；`android` 平台也可选 `sm-a276k`、`sm-s942n`、`sm-s947n` 或 `sm-s948b`。添加 WT 账号时将 `nt` 改为 `0`，之后使用 `wtlogin_*` 登录接口。添加 `pc` 平台账号时，将 `platform` 改为 `"pc"`、`protocol` 改为 `"linux"`，`device` 改为 `rainyun-vfpcn1dd`。设备目录见 [`get_device_profile_list`](/api/get_device_profile_list)。

## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 5 到 10 位 QQ 号 |
| `platform` | string | 否 | 账号平台：`android` 或 `pc`；省略时按 `protocol` 推导，传入时须与 `protocol` 所属平台一致 |
| `protocol` | string | 是 | 账号协议：`android` 平台可选 `qq_phone`、`qq_pad`；`pc` 平台只能为 `linux`；取值见 [`get_protocol_list`](/api/get_protocol_list) |
| `password` | string | 视平台而定 | 账号密码；`android` 平台必填，`pc` 平台可省略；省略后需显式调用 [`get_login_qr`](/api/get_login_qr) 发起扫码登录 |
| `device` | string | 是 | 内置设备名称，取 [`get_device_profile_list`](/api/get_device_profile_list) 的 `device`；`android` 账号须用 `android` 设备，`pc` 账号须用 `pc` 设备 |
| `nt` | number | 否 | 登录模式：`1` 为 NT，`0` 为 WT；省略时默认 `1` |

## 返回值

成功时 `data` 为新账号信息：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 账号 QQ 号 |
| `nt` | number | 已保存的登录模式：`1` 为 NT，`0` 为 WT |
| `platform` | string | 账号平台：`android` 或 `pc` |
| `protocol` | string | 账号协议：`qq_phone`、`qq_pad` 或 `linux` |
| `device` | string | 账号使用的内置设备名称 |
| `node_id` | number | 所属节点 ID |
| `status` | number | 账号状态 |

失败时 `action_result` 为 `ok: false`，`error` 为错误原因。账号已存在、协议不属于所填平台、设备不存在或与所填平台不匹配、账号正在运行时会失败。
