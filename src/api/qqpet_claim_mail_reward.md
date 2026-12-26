# qqpet_claim_mail_reward

领取指定宠物邮件中的附件奖励。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_claim_mail_reward",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "mail_id": "MAIL_ID"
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
| `mail_id` | string | 否 | 邮件 ID，取自 `qqpet_get_mail_list` 或 `qqpet_get_unread_mails` 返回的 `mails[]` |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `mail_id` | string | 邮件 ID，取自 `qqpet_get_mail_list` 或 `qqpet_get_unread_mails` 返回的 `mails[]` |
| `rewards` | [object[]](#response-rewards) | 本次领取获得的奖励条目列表 |

### response.rewards[] {#response-rewards}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | number | 扩展字段，含义暂未明确 |
| `field_5` | number | 扩展字段，含义暂未明确 |
| `field_6` | number | 扩展字段，含义暂未明确 |
