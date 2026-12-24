# qqpet_get_svip_gift_info

查询当前账号 QQ 宠物“每日 SVIP 专属礼包”的领取状态、奖励列表与活动标识。仅支持 `android` 账号，需开启 QQ 宠物功能开关。

本接口只查询，不会触发领取。执行领取请使用 [qqpet_claim_svip_gift](./qqpet_claim_svip_gift.md)。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_svip_gift_info",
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
| `platform` | string | 是 | 账号平台：`android` / `pc`（本接口仅支持 `android`） |
| `request` | object | 否 | 可省略、传 `null` 或传 `{}`；不支持传入任何业务子字段 |

仅查询当前所选账号自身的状态，无需也不接受传入宠物 ID 或活动标识。

## 返回值

以下为响应 `data` 字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `command` | string | 本次请求的服务标识，调用方无需解析或依赖具体取值 |
| `status` | number | 当日领取状态，见下表 |
| `rewards` | [Reward[]](#reward) | 礼包奖励列表；无内容时为 `[]` |
| `sub_act_id` | string | 当日领取对应的活动标识；未提供时为空字符串（领取接口会自动重新查询，无需手动传入） |

领取状态说明：

| `status` | 含义 |
| --- | --- |
| `0` | 当前账号未开通 SVIP，暂不可领取 |
| `1` | 今日可领取 |
| `2` | 今日已领取 |

### 奖励项（Reward） {#reward}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `icon_url` | string | 奖励图标 URL |
| `name` | string | 奖励名称与数量文案（如 `咕噜酸奶x1`、`饼干x20`） |

成功示例：

```json
{
  "self_id": 123456789,
  "command": "example-command",
  "status": 1,
  "rewards": [
    {
      "icon_url": "https://example.com/yogurt.png",
      "name": "咕噜酸奶x1"
    },
    {
      "icon_url": "https://example.com/biscuit.png",
      "name": "饼干x20"
    }
  ],
  "sub_act_id": "example-sub-act-id"
}
```

`command`、`icon_url`、`sub_act_id` 均为演示值，实际返回以服务端为准。

## 限制与错误处理

- QQ 宠物功能未开启、账号不在线、非 `android` 平台账号、`self_id` 或 `platform` 不匹配时，返回接口错误。
- 传入未定义的参数或在 `request` 中传入任意字段时，返回参数错误。
- 遇到未列出的 `status` 取值时，请保留原值，不要假定为可领取。
- 仅在 `status === 1` 时调用 [qqpet_claim_svip_gift](./qqpet_claim_svip_gift.md) 领取；不要对已领取或非 SVIP 账号循环请求。
