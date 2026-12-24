# qqpet_claim_svip_gift

领取当前账号 QQ 宠物“每日 SVIP 专属礼包”。仅支持 `android` 账号，需开启 QQ 宠物功能开关。

## 调用流程

1. 可先调用 [qqpet_get_svip_gift_info](./qqpet_get_svip_gift_info.md) 确认 `status === 1`（今日可领取）并查看当日奖励内容。
2. 调用本接口领取。提交前会自动重新查询当日状态与活动标识，仅确认可领取时提交一次领取请求。
3. 检查返回中的 `data.success` 与 `data.code`。成功后可重新调用 [qqpet_get_svip_gift_info](./qqpet_get_svip_gift_info.md) 确认状态已变为 `2`（今日已领取）。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_claim_svip_gift",
  "params": {
    "self_id": 123456789,
    "platform": "android"
  }
}
```

无需也不接受手动传入活动标识、宠物 ID 或 Cookie。

## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 在线 Bot QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc`（本接口仅支持 `android`） |
| `request` | object | 否 | 可省略、传 `null` 或传 `{}`；不支持传入任何业务子字段 |

## 返回值

以下为响应 `data` 字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `command` | string | 本次领取请求的服务标识，调用方无需解析或依赖具体取值 |
| `sub_act_id` | string | 本次领取使用的活动标识 |
| `status` | number | 领取前查询到的状态（提交领取时为 `1`） |
| `rewards` | [Reward[]](#reward) | 礼包奖励列表；无内容时为 `[]` |
| `success` | boolean | 服务端是否确认本次领取成功；仅 `code === 0` 时为 `true` |
| `code` | number | 服务端业务结果码；`0` 为成功，`-1018` 表示需要验证码验证，其他值表示领取失败 |
| `message` | string | 服务端返回说明，未提供时为空字符串 |
| `info` | string | 服务端附加信息；未提供时省略 |
| `data` | string | 服务端返回的附加数据文本；未提供时省略 |
| `verification_required` | boolean | 是否需要验证码验证；为 `true` 时 `success` 为 `false` |

### 奖励项（Reward） {#reward}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `icon_url` | string | 奖励图标 URL |
| `name` | string | 奖励名称与数量文案 |

成功示例：

```json
{
  "self_id": 123456789,
  "command": "example-command",
  "sub_act_id": "example-sub-act-id",
  "status": 1,
  "rewards": [
    {
      "icon_url": "https://example.com/yogurt.png",
      "name": "咕噜酸奶x1"
    }
  ],
  "success": true,
  "code": 0,
  "message": "",
  "verification_required": false
}
```

外层 `ok: true` 表示已取得并解析领取响应，不一定表示领取成功，仍须检查 `data.success`。

### 验证码

`verification_required === true`（`code === -1018`）时，本接口不会自动处理验证码或再次提交领取。请在当前账号的 QQ 客户端完成验证及领取操作，再重新查询状态；不要循环调用本接口。

## 限制与错误处理

- 当账号未开通 SVIP（`status === 0`）、今日已领取（`status === 2`）、其他不可领取状态或查询结果缺少活动标识时，返回接口错误，不提交领取。
- QQ 宠物功能未开启、账号不在线、非 `android` 平台账号、`self_id` 或 `platform` 不匹配，或传入不支持的参数时，返回接口错误。
- 请求超时、连接中断或响应无法解析时，领取结果可能不确定。**先调用 [qqpet_get_svip_gift_info](./qqpet_get_svip_gift_info.md) 重新查询状态，不要直接重试领取。**
- 接口不会自动重试，也不会代替调用方定时领取；不保证短时间内重复调用的幂等性。
