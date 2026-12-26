# qqpet_get_level_tasks

查询宠物当前等级经验进度、每日成长任务列表及等级奖励摘要。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_level_tasks",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "can_one_click_care": 1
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
| `can_one_click_care` | number | 否 | 是否支持一键照料能力标识（如 `1`） |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `progress` | number | 当前等级经验进度比例 |
| `level` | string | 宠物等级；十进制整数字符串 |
| `current_exp` | string | 当前等级已获经验值；十进制整数字符串 |
| `daily_tasks` | [object[]](#response-daily-tasks) | 每日成长任务列表 |
| `next_level_exp` | string | 升至下一等级所需经验值；十进制整数字符串 |
| `field_6` | string | 扩展字段，含义暂未明确 |
| `field_7` | string | 扩展字段，含义暂未明确 |
| `field_8` | [object[]](#response-field-8) | 扩展字段，含义暂未明确 |
| `field_9` | number | 扩展字段，含义暂未明确 |
| `field_10` | number | 扩展字段，含义暂未明确 |
| `field_11` | number | 扩展字段，含义暂未明确 |
| `field_13` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_14` | number | 扩展字段，含义暂未明确 |
| `medals` | [object[]](#response-medals) | 关联勋章列表 |
| `field_16` | string | 扩展字段，含义暂未明确 |
| `level_reward_info` | [object](#response-level-reward-info) | 等级奖励入口摘要信息 |

### response.daily_tasks[] {#response-daily-tasks}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | number | 扩展字段，含义暂未明确 |
| `field_4` | number | 扩展字段，含义暂未明确 |
| `field_5` | number | 扩展字段，含义暂未明确 |
| `field_6` | string | 扩展字段，含义暂未明确 |
| `field_7` | boolean | 扩展字段，含义暂未明确 |
| `field_8` | string | 扩展字段，含义暂未明确 |
| `field_9` | boolean | 扩展字段，含义暂未明确 |
| `field_10` | number | 扩展字段，含义暂未明确 |
| `field_11` | number | 扩展字段，含义暂未明确 |
| `field_12` | number | 扩展字段，含义暂未明确 |
| `field_13` | string | 扩展字段，含义暂未明确 |
| `field_14` | string | 扩展字段，含义暂未明确 |

### response.field_8[] {#response-field-8}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |

### response.medals[] {#response-medals}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |

### response.level_reward_info {#response-level-reward-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | boolean | 扩展字段，含义暂未明确 |
