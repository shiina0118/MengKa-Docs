# qqpet_claim_checkin_food

领取宠物主页打卡饼干奖励。仅支持 `android` 账号。

用于领取进入宠物主页时触发的打卡饼干奖励，与 [qqpet_claim_daily_food](./qqpet_claim_daily_food.md)（食物页每日免费领食）为不同接口。是否可领取及实际发放数量以服务端返回为准。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_claim_checkin_food",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "source": 40011
    }
  }
}
```

## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 在线 Bot QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc` |
| `request` | [Request](#request) | 是 | 本次领取参数 |

### request（Request） {#request}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `pet_id` | string | 是 | 当前自己宠物的 ID，不能用 QQ 号代替 |
| `source` | number | 是 | 打卡奖励来源编号，必须为正整数；常见取值为 `40011`、`40017` |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次领取结果 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `balance` | number | 领取后的饼干总余额；当值为 `0` 或服务端未返回时可能省略 |
| `got_num` | number | 本次打卡获得的饼干数量；未发放或服务端未返回时可能省略 |

## 使用说明

- 仅对当前账号自己的宠物生效，调用前请先确认已获取正确的 `pet_id`。
- 每次调用只发送一次领取请求；重复领取或不符合打卡条件时，服务端可能返回错误或 `got_num` 为 `0` / 省略。
