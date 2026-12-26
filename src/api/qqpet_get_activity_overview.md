# qqpet_get_activity_overview

获取宠物活动总览与属性。仅支持 `android` 账号。

按学习或工作场景读取总览与成长属性；不返回独立的精确疲劳数值。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_activity_overview",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "event_type": 6100,
      "pet_id": "PET_ID",
      "outdoor_version": 4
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
| `event_type` | number | 否 | 活动类型：6100 学习、6400 工作、6700 冒险、6900 PK |
| `pet_id` | string | 否 | 宠物 ID，不能用 QQ 号代替 |
| `outdoor_version` | number | 否 | 户外功能版本；新版学习与打工传 `4` |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `stories` | [Story[]](#response-stories) | 活动条目列表 |
| `attributes` | [Attributes](#response-attributes) | 成长属性 |
| `career_type` | number | 职业类型，使用职业树或总览返回的值 |
| `school_stage` | number | 学习阶段，使用活动总览返回的值 |
| `last_sub_event_type` | string | 最近一次细分事件值，十进制整数字符串 |
| `guide` | [Field22](#response-stories-field-22) | 当前引导信息 |
| `server_version` | object | 服务端户外版本信息，未返回时省略 |

### response.stories[]（Story） {#response-stories}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展数据，说明待补充 |
| `field_2` | string | 扩展数据，说明待补充 |
| `field_3` | number | 扩展数据，说明待补充 |
| `field_4` | number | 扩展数据，说明待补充 |
| `field_5` | string | 扩展数据，说明待补充 |
| `field_20` | number | 扩展数据，说明待补充 |
| `field_21` | number | 扩展数据，说明待补充 |
| `field_22` | [Field22](#response-stories-field-22) | 扩展数据，说明待补充 |
| `field_23` | boolean | 扩展数据，说明待补充 |
| `outdoor_version` | number | 该活动条目的户外版本号 |
| `story_v2701` | object | 新版学习/打工条目附加信息（含 `title`、`school_stage`、`school_grade`、`career_type`、`career_level`），未返回时省略 |

### response.stories[].field_22（Field22） {#response-stories-field-22}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object[] | 扩展数据，含义暂未明确 |

### response.attributes（Attributes） {#response-attributes}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | [Field1](#response-attributes-field-1) | 扩展数据，说明待补充 |
| `field_2` | [Field1](#response-attributes-field-1) | 扩展数据，说明待补充 |
| `field_3` | [Field1](#response-attributes-field-1) | 扩展数据，说明待补充 |

### response.attributes.field_1（Field1） {#response-attributes-field-1}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | string | 名称 |
| `icon` | string | 图标地址 |
| `value` | string | 属性数值；十进制整数字符串 |
