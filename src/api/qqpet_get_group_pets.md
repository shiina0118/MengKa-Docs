# qqpet_get_group_pets

分页查询指定群聊内的群成员宠物列表。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_group_pets",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "group_code": "123456789",
      "extra": ""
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
| `group_code` | string | 否 | 群号；十进制整数字符串 |
| `extra` | string | 否 | 分页透传游标；首页传空字符串 `""` 或省略，后续翻页原样传入上一页返回的 `extra`，不要自行构造 |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `group_name` | string | 群聊名称 |
| `member_count` | number | 群内拥有宠物的成员数量 |
| `members` | [GroupMember[]](#response-members) | 旧版群成员列表（当 `pets` 非空时优先读取 `pets`，`pets` 为空时可回退读取本字段） |
| `extra` | string | 分页透传游标；首页传空字符串 `""` 或省略，后续翻页原样传入上一页返回的 `extra`，不要自行构造 |
| `has_more` | boolean | 是否还有下一页数据 |
| `pets` | [FriendPet[]](#response-pets) | 群成员宠物列表 |

### response.members[]（GroupMember） {#response-members}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 群成员用户资料（`field_1` QQ 号，十进制整数字符串；`field_2` 昵称；`field_3` 头像 URL；`field_5` 性别枚举值，十进制整数字符串；详见 [qqpet_get_relation_list](./qqpet_get_relation_list#response-items-field-2)） |
| `field_2` | object | 群成员宠物基础资料（`field_1` 宠物昵称、`field_3` 宠物头像 URL、`field_8` 宠物 ID、`field_13` 宠物等级等，详见 [qqpet_get_relation_list](./qqpet_get_relation_list#response-items-field-1)） |
| `field_3` | boolean | 是否为当前账号的好友（`true` 为好友、`false` 为陌生人） |
| `field_4` | object | 与该群成员的火花摘要（详见 [qqpet_get_interaction_messages](./qqpet_get_interaction_messages#response-messages-field-9)） |

### response.pets[]（FriendPet） {#response-pets}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 宠物基础资料（`field_1` 宠物昵称、`field_3` 宠物头像 URL、`field_8` 宠物 ID、`field_13` 宠物等级等，详见 [qqpet_get_relation_list](./qqpet_get_relation_list#response-items-field-1)） |
| `field_2` | object | 群成员用户资料（`field_1` QQ 号，十进制整数字符串；`field_2` 昵称；`field_3` 头像 URL；`field_5` 性别枚举值，十进制整数字符串；详见 [qqpet_get_relation_list](./qqpet_get_relation_list#response-items-field-2)） |
| `field_3` | number | 宠物外出/雇佣状态码 |
| `field_4` | object | 宠物展示数值（`field_1` 心情、`field_2` 体力、`field_3` 清洁，子对象 `field_3` 为当前展示值，详见 [qqpet_get_relation_list](./qqpet_get_relation_list#response-items-field-4)） |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_6` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_7` | string | 宠物状态描述文案（如 `出门中`） |
| `field_8` | boolean | 是否为陌生人 |
| `field_9` | string[] | 推荐理由文案列表 |
| `field_10` | object | 与该群成员的火花摘要（详见 [qqpet_get_interaction_messages](./qqpet_get_interaction_messages#response-messages-field-9)） |
| `field_11` | number | 当前条目排名 |
| `field_12` | object | 排行标签列表（`field_1[]` 为标签项，含文案、是否加粗、文字色与背景色） |
| `field_13` | object | 宠物职业描述信息（`field_1` 职业相关 ID、`field_2` 职业描述文案） |
| `field_14` | object | 宠物战力信息（`field_3` 主属性类型：`1` 智力、`2` 力量、`3` 魅力、`10` 综合；`field_4` 战力数值） |
| `field_15` | number | 扩展字段，含义暂未明确 |
| `field_16` | object | 扩展标签列表，含义暂未明确 |
| `field_17` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_18` | boolean | 宠物是否生病中 |
| `field_19` | string | 排行或互动分值；十进制整数字符串 |
| `field_20` | string | 扩展字段，含义暂未明确 |
| `field_21` | object | 群成员待领福袋信息（`field_1` 为待领福袋 ID，非空表示有可领福袋） |
| `field_22` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_23` | string | 扩展字段，含义暂未明确 |
