# qqpet_report_coin_bag_share

上报宠物福袋分享并领取翻倍金币。仅支持 `android` 账号。

对应福袋结算页的「分享金币翻倍」奖励结算，同时适用于**自己福袋**与**好友福袋**。仅在 [qqpet_get_coin_bag_detail](./qqpet_get_coin_bag_detail.md) 返回 `share_button_status === 2` 时调用；实际翻倍结果以服务端返回为准。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_report_coin_bag_share",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "OWNER_PET_ID",
      "coinbag_id": "COINBAG_ID",
      "to_uin": "987654321",
      "channel": "qq_friend"
    }
  }
}
```

## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 在线 Bot QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc` |
| `request` | [Request](#request) | 是 | 本次上报参数 |

### request（Request） {#request}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `pet_id` | string | 是 | **福袋所属宠物 ID**：分享自己福袋时填自己 `pet_id`，分享好友福袋时填**好友 `pet_id`** |
| `coinbag_id` | string | 是 | 福袋 ID |
| `to_uin` | string | 是 | 分享目标的好友 QQ 号或群号字符串 |
| `channel` | string | 是 | 分享目标渠道：`qq_friend`（好友）或 `qq_group`（群聊） |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次上报的返回结果 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `add_coin` | number | 本次分享翻倍实际获得的金币数；未发放或服务端未下发时可能省略 |
| `field_1` | string[] | 扩展结果，说明待补充 |
| `field_2` | object[] | 扩展数值映射列表（每项包含 `key` 和 `value`），服务端未下发时省略 |

## 使用说明

- 区分自己福袋与好友福袋的关键在于 `request.pet_id`：必须传入福袋所在主页对应的宠物 ID，不要在分享好友福袋时误传自己的 `pet_id`。
- 若需要完整分享卡片流程，请先根据 [qqpet_get_coin_bag_detail](./qqpet_get_coin_bag_detail.md) 的 `left_times` 分别调用 [qqpet_get_coin_bag_template_ark](./qqpet_get_coin_bag_template_ark.md)（未领完）或 [qqpet_get_coin_bag_random_share_ark](./qqpet_get_coin_bag_random_share_ark.md)（已领完），再调用本接口上报。
- 每次调用只发送一次上报请求；若已领取过同一福袋的分享翻倍，服务端可能返回错误或 `add_coin` 为 `0` / 省略。
