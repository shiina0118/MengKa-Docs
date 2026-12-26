# qqpet_get_mail_list

分页查询宠物邮箱邮件列表与未读角标。仅支持 `android` 账号。

## 调用流程

1. 首次查询传入 `pet_id`，`cursor` 传空字符串 `""` 或省略。
2. 若返回 `has_more` 为 `true`，将 `next_cursor` 原样作为下一次请求的 `cursor` 继续翻页。
3. 单封邮件领奖可调用 [qqpet_claim_mail_reward](./qqpet_claim_mail_reward)，一键领取全部可领附件可调用 [qqpet_batch_claim_mail_rewards](./qqpet_batch_claim_mail_rewards)。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_mail_list",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "cursor": "",
      "scene": 1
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
| `cursor` | string | 否 | 分页游标；首页传空字符串 `""` 或省略，后续翻页原样传入上一页返回的 `next_cursor` |
| `scene` | number | 否 | 业务场景枚举值 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `mails` | [object[]](#response-mails) | 邮件条目列表 |
| `next_cursor` | string | 下一页分页游标；当 `has_more` 为 `true` 时原样回传至下一页请求 |
| `badge` | [object](#response-badge) | 邮箱未读数与可领奖数角标统计 |
| `has_more` | boolean | 是否还有下一页数据 |

### response.mails[] {#response-mails}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | object | 扩展字段，含义暂未明确 |
| `field_6` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_7` | object | 扩展字段，含义暂未明确 |
| `field_8` | string | 扩展字段，含义暂未明确 |

### response.badge {#response-badge}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | number | 扩展字段，含义暂未明确 |
