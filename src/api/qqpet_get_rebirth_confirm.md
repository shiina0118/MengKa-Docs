# qqpet_get_rebirth_confirm

在执行更换领养前校验原宠物当前是否满足更换条件。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_rebirth_confirm",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "old_pet_id": "OLD_PET_ID",
      "card_type": 1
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
| `old_pet_id` | string | 否 | 原宠物 ID，由 `qqpet_get_user_pet` 返回 |
| `card_type` | number | 否 | 重生卡类型枚举值 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `can_rebirth` | boolean | 当前是否允许执行更换领养 |
| `msg` | string | 服务端返回提示信息 |
