# qqpet_unlock_level_reward

解锁或领取指定等级的宠物等级奖励。仅支持 `android` 账号。

## 调用流程

1. 先调用 [qqpet_get_level_rewards](./qqpet_get_level_rewards) 查询宠物当前等级 `current_level` 与各等级档位的奖励状态。
2. 对已达到等级且处于可解锁/可领取状态的档位，调用本接口传入 `pet_id` 与目标 `level` 完成领取。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_unlock_level_reward",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "level": "10"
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
| `pet_id` | string | 否 | 宠物 ID，由 `qqpet_get_user_pet` 等接口返回，不能用 QQ 号代替 |
| `level` | string | 否 | 宠物等级；十进制整数字符串 |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | object | 本次操作的返回数据；操作成功通常返回空对象 `{}`（若服务端附带未公开扩展数据，保留在 `_unknown_fields` Base64 字符串数组中） |
