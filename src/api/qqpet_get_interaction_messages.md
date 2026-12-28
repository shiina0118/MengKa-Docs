# qqpet_get_interaction_messages

获取宠物互动消息摘要。仅支持 `android` 账号。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_interaction_messages",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "page": 0,
      "filter_type": 0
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
| `page` | number | 否 | 未读消息页码，从 `0` 开始 |
| `count` | number | 否 | 单页数量，省略时使用服务端默认条数 |
| `filter_type` | number | 否 | 筛选类型：`0` 全部、`1` 仅好友 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `messages` | [Message[]](#response-messages) | 未读互动消息列表 |
| `extra_messages` | [Message[]](#response-messages) | 首页历史互动消息列表 |
| `is_end` | boolean | 历史互动消息是否已到底（`true` 表示已无更多历史消息，`false` 表示还可继续调用 [qqpet_get_interaction_history](./qqpet_get_interaction_history) 翻页） |
| `unread_end` | boolean | 未读互动消息是否已到底（`true` 表示已无更多未读消息，`false` 表示还有下一页未读消息） |

### response.messages[]（Message） {#response-messages}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 互动触发方 QQ 号（优先从 `field_11.field_2.field_1` 读取，缺省时回退至本字段） |
| `field_2` | string | 互动消息文案 |
| `field_3` | string | 互动操作时间，毫秒级 Unix 时间戳；十进制整数字符串 |
| `field_4` | string | 互动记录唯一 ID（用于去重或删除单条记录） |
| `field_5` | string | 互动触发方昵称（优先从 `field_11.field_2.field_2` 读取，缺省时回退至本字段） |
| `field_6` | number | 互动消息类型枚举值 |
| `field_7` | number | 对方主页公开状态：`1` 表示公开、可访问对方宠物主页 |
| `field_8` | string | 扩展透传数据，含义暂未明确；标准 Base64 字符串 |
| `field_9` | [SparkBrief](#response-messages-field-9) | 与对方好友的火花摘要（优先读取 `field_11.field_10`，缺省时回退至本字段） |
| `field_10` | boolean | 扩展状态标记，含义暂未明确 |
| `field_11` | [FriendPet](#response-messages-field-11) | 互动触发方的好友宠物信息 |
| `field_100` | string | 扩展字段，含义暂未明确 |
| `field_101` | string | 消息详情或活动跳转链接（非空时点击可跳转） |

### response.messages[].field_9（SparkBrief） {#response-messages-field-9}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 火花状态：`0` 已点亮、`1` 待重燃、`2` 未点亮、`3` 点亮中 |
| `field_2` | number | 火花累计维持天数 |
| `field_3` | boolean | 今日双方是否均已互动 |
| `field_4` | string | 火花会话 ID |
| `field_5` | string | 火花会话开始时间戳；十进制整数字符串 |
| `field_6` | number | 冻结期间漏签天数 |
| `field_7` | object | 火花等级信息对象（`field_1` 等级、`field_2` 火花图标 URL、`field_3` 描述文案） |
| `field_8` | number | 剩余可续火花/挽回天数 |
| `field_9` | boolean | 对方今日是否已互动点赞（`field_9 === true && field_10 === false` 时可提示回赞） |
| `field_10` | boolean | 自己今日是否已互动点赞 |
| `field_11` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_12` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_13` | object | 火花点亮中进度对象（`field_1` 已培育天数、`field_2` 建立所需天数、`field_3` 培育中图标 URL、`field_4` 培育描述、`field_5` 进度文案） |

### response.messages[].field_11（FriendPet） {#response-messages-field-11}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 宠物基础资料（`field_1` 宠物昵称、`field_3` 宠物头像 URL、`field_8` 宠物 ID、`field_13` 宠物等级等，详见 [qqpet_get_relation_list](./qqpet_get_relation_list#response-items-field-1)） |
| `field_2` | object | 好友用户资料（`field_1` QQ 号，十进制整数字符串；`field_2` 昵称；`field_3` 头像 URL；`field_5` 性别枚举值，十进制整数字符串；详见 [qqpet_get_relation_list](./qqpet_get_relation_list#response-items-field-2)） |
| `field_3` | number | 宠物外出/雇佣状态码 |
| `field_4` | object | 宠物展示数值（`field_1` 心情、`field_2` 体力、`field_3` 清洁，子对象 `field_3` 为当前展示值，详见 [qqpet_get_relation_list](./qqpet_get_relation_list#response-items-field-4)） |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_6` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_7` | string | 宠物状态描述文案（如 `出门中`） |
| `field_8` | boolean | 是否为陌生人 |
| `field_9` | string[] | 推荐理由文案列表 |
| `field_10` | [SparkBrief](#response-messages-field-9) | 与该好友的火花摘要 |
| `field_11` | number | 当前条目排名 |
| `field_12` | object | 排行标签列表（`field_1[]` 为标签项，含文案、是否加粗、文字色与背景色） |
| `field_13` | object | 宠物职业描述信息（`field_1` 职业相关 ID、`field_2` 职业描述文案） |
| `field_14` | object | 宠物战力信息（`field_3` 主属性类型、`field_4` 战力数值） |
| `field_15` | number | 扩展字段，含义暂未明确 |
| `field_16` | object | 扩展标签列表，含义暂未明确 |
| `field_17` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_18` | boolean | 宠物是否生病中 |
| `field_19` | string | 排行或互动分值；十进制整数字符串 |
| `field_20` | string | 扩展字段，含义暂未明确 |
| `field_21` | object | 好友待领福袋信息（`field_1` 为待领福袋 ID，非空表示有可领福袋） |
| `field_22` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_23` | string | 扩展字段，含义暂未明确 |
