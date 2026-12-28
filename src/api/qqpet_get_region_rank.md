# qqpet_get_region_rank

按评分类型与行政区划级别查询宠物地区排行榜。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_region_rank",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "score_type": 1,
      "region_rank_type": 3,
      "lbs_info": {
        "field_1": 0
      },
      "switch_lbs": false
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
| `score_type` | number | 否 | 地区榜评分维度：`1` 学分、`2` 工分、`3` 战力 |
| `region_rank_type` | number | 否 | 地区榜行政区划级别：`2` 同省榜（全省）、`3` 同城榜（全市） |
| `lbs_info` | [Lbs](#request-lbs-info) | 否 | 位置与行政区划信息 |
| `switch_lbs` | boolean | 否 | 是否确认切换归属榜区位置 |

### request.lbs_info（Lbs） {#request-lbs-info}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | number | 否 | 经度 |
| `field_2` | number | 否 | 纬度 |
| `field_3` | string | 否 | 行政区划代码（`adcode`） |
| `field_4` | string | 否 | 省份 |
| `field_5` | string | 否 | 城市 |
| `field_6` | string | 否 | 区县 |
| `field_7` | string | 否 | 最近活跃时间；十进制整数字符串 |
| `field_8` | string | 否 | 国家/地区 |
| `field_9` | boolean | 否 | 是否直辖区域 |
| `field_10` | string | 否 | 扩展位置字段，含义暂未明确 |
| `field_11` | string | 否 | 扩展位置字段，含义暂未明确 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `items` | [FriendPet[]](#response-items) | 榜单条目列表 |
| `self_rank` | number | 当前账号自身的排名序号 |
| `self_pet` | [FriendPet](#response-items) | 当前账号自身的宠物榜单条目信息，结构同 `response.items[]` |
| `my_lbs` | [Lbs](#request-lbs-info) | 账号已保存的归属位置信息，结构同 `request.lbs_info` |
| `current_lbs` | [Lbs](#request-lbs-info) | 本次识别的实时位置信息，结构同 `request.lbs_info` |
| `show_changed_tips` | boolean | 是否提示归属位置发生变化 |
| `period` | [Period](#response-period) | 榜单统计周期与榜区资格信息 |

### response.items[]（FriendPet） {#response-items}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 宠物基础资料（`field_1` 宠物昵称、`field_3` 宠物头像 URL、`field_8` 宠物 ID、`field_13` 宠物等级等，详见 [qqpet_get_relation_list](./qqpet_get_relation_list#response-items-field-1)） |
| `field_2` | object | 用户资料（`field_1` QQ 号，十进制整数字符串；`field_2` 昵称；`field_3` 头像 URL；`field_5` 性别枚举值，十进制整数字符串；详见 [qqpet_get_relation_list](./qqpet_get_relation_list#response-items-field-2)） |
| `field_3` | number | 宠物外出/雇佣状态码 |
| `field_4` | object | 宠物展示数值（`field_1` 心情、`field_2` 体力、`field_3` 清洁，子对象 `field_3` 为当前展示值，详见 [qqpet_get_relation_list](./qqpet_get_relation_list#response-items-field-4)） |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_6` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_7` | string | 宠物状态描述文案（如 `出门中`） |
| `field_8` | boolean | 是否为陌生人 |
| `field_9` | string[] | 推荐理由文案列表 |
| `field_10` | object | 与该好友的火花摘要（详见 [qqpet_get_interaction_messages](./qqpet_get_interaction_messages#response-messages-field-9)） |
| `field_11` | number | 当前条目排名 |
| `field_12` | object | 排行标签列表（`field_1[]` 为标签项，含文案、是否加粗、文字色与背景色） |
| `field_13` | object | 宠物职业描述信息（`field_1` 职业相关 ID、`field_2` 职业描述文案） |
| `field_14` | object | 宠物战力信息（`field_3` 主属性类型：`1` 智力、`2` 力量、`3` 魅力、`10` 综合；`field_4` 战力数值） |
| `field_15` | number | 扩展字段，含义暂未明确 |
| `field_16` | object | 扩展标签列表，含义暂未明确 |
| `field_17` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_18` | boolean | 宠物是否生病中 |
| `field_19` | string | 排行分值（对应所选 `score_type` 的学分/工分/战力分值）；十进制整数字符串 |
| `field_20` | string | 扩展字段，含义暂未明确 |
| `field_21` | object | 好友待领福袋信息（`field_1` 为待领福袋 ID，非空表示有可领福袋） |
| `field_22` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_23` | string | 扩展字段，含义暂未明确 |

### response.period（Period） {#response-period}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 榜单周期时钟信息对象（`field_1`、`field_2` 为字符串，`field_3` 为布尔标记，子字段具体含义暂未明确） |
| `field_2` | object | 账号绑定榜区信息对象（`field_1` 是否已绑定、`field_2` 绑定省份编码、`field_3` 绑定城市编码、`field_4` 扩展布尔标记） |
| `field_3` | object | 榜区切换窗口信息对象（`field_1`、`field_2` 为时间字段，`field_3` 表示当前是否允许切换归属榜区位置） |
| `field_4` | number | 本周上榜资格状态：`0` 正常、`1` 本周暂无上榜资格 |
