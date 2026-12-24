# qqpet_get_coin_bag_random_share_ark

获取已领完宠物福袋的随机分享卡片数据。仅支持 `android` 账号。

当 [qqpet_get_coin_bag_detail](./qqpet_get_coin_bag_detail.md) 返回 `share_button_status === 2` 且 `detail.coin_bag.left_times <= 0`（福袋已领完）时，使用本接口获取随机分享卡片数据。若福袋仍有剩余领取次数，请改用 [qqpet_get_coin_bag_template_ark](./qqpet_get_coin_bag_template_ark.md)。

本接口只返回分享数据，不发送消息，也不自动上报分享结果。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_coin_bag_random_share_ark",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "share_scene": 40020
    }
  }
}
```

## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 在线 Bot QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc` |
| `request` | [Request](#request) | 否 | 本次操作的参数，默认 `{}` |

### request（Request） {#request}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `share_scene` | number | 否 | 分享场景编号，必须为正整数；省略时默认为 `40020`（福袋分享场景） |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `ark_id` | string | 服务端返回的分享卡片 ID |
| `ark_data` | string | Base64 编码的分享卡片 JSON 数据；按原值保存和传递，不要自行修改 |

## 使用说明

- `ark_data` 为空时，不要继续执行后续分享流程。
- 获取并完成分享后，需调用 [qqpet_report_coin_bag_share](./qqpet_report_coin_bag_share.md) 上报以领取翻倍金币。
