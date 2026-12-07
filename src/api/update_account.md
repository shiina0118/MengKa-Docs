# update_account

更新当前插件节点内的 Bot 账号配置。使用 `self_id` 与 `platform` 定位账号，可修改该账号的 `protocol`、密码、设备和登录模式。

## 平台与协议

- 定位账号时使用 `self_id` + `platform`，不能通过修改本接口改变账号平台。
- `protocol` 用于在**同一平台内**更换协议：`android` 平台可在 `qq_phone`、`qq_pad` 之间切换；`pc` 平台只支持 `linux`。
- 保存成功后会清空该账号的登录状态（即使只修改设备或登录模式），需要重新登录。
- 需要把账号换到另一平台时，请在目标平台另行调用 [`add_account`](/api/add_account)，不能通过本接口跨平台修改。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "update_account",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "protocol": "qq_pad",
    "password": "YOUR_ACCOUNT_PASSWORD",
    "device": "sm-s741n",
    "nt": 1
  }
}
```

以上示例把 `android` 平台的账号协议改为 `qq_pad`，设备改为内置的 `sm-s741n`（也可选 `sm-a276k`、`sm-s942n`、`sm-s947n`、`sm-s948b`），并设为 NT 模式。保留原登录模式时省略 `nt`；改为 WT 模式时传 `nt: 0`。`device` 必填，不能省略。

## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | QQ 号 |
| `platform` | string | 是 | 账号平台：`android` 或 `pc`，与 `self_id` 共同定位账号 |
| `protocol` | string | 是 | 目标协议：`android` 平台为 `qq_phone` 或 `qq_pad`，`pc` 平台为 `linux`；不更换协议时传当前协议 |
| `password` | string | 视平台而定 | `android` 平台必填；`pc` 平台可省略或传空，但会清除已保存的密码。需要保留密码时，须显式传入要保留的密码 |
| `device` | string | 是 | 内置设备名称，取 [`get_device_profile_list`](/api/get_device_profile_list) 的 `device`；须与所填 `platform` 匹配，`android` 账号用 `android` 设备，`pc` 账号用 `pc` 设备 |
| `nt` | number | 否 | 登录模式：`1` 为 NT，`0` 为 WT；省略时保留原模式 |

账号须离线。`protocol` 必须属于所填 `platform`，`device` 必须存在且属于所填 `platform`；否则返回参数错误。

## 返回值

成功时 `data` 为 `null`：

```json
{ "type": "action_result", "id": "1", "ok": true, "data": null }
```

失败时 `action_result` 为 `ok: false`，`error` 为错误原因。
