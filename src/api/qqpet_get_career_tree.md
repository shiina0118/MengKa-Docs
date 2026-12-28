# qqpet_get_career_tree

获取宠物职业树及各职业等级解锁状态。仅支持 `android` 账号。

满足解锁条件时可调用 [qqpet_unlock_career](./qqpet_unlock_career) 解锁职业等级；佩戴头衔使用 [qqpet_equip_career](./qqpet_equip_career)；查询该职业的打工事件使用 [qqpet_get_work_events](./qqpet_get_work_events)。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_career_tree",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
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
| `pet_id` | string | 否 | 宠物 ID，不能用 QQ 号代替 |
| `outdoor_version` | number | 否 | 户外功能版本；新版传 `4` |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `pet_id` | string | 宠物 ID，不能用 QQ 号代替 |
| `attributes` | [Attributes](#response-attributes) | 成长属性 |
| `careers` | [Career[]](#response-careers) | 职业条目列表 |

### response.attributes（Attributes） {#response-attributes}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | [AttrItem](#response-attributes-field-1) | 力量属性 |
| `field_2` | [AttrItem](#response-attributes-field-1) | 智力属性 |
| `field_3` | [AttrItem](#response-attributes-field-1) | 魅力属性 |

### response.attributes.field_1（AttrItem） {#response-attributes-field-1}

`attributes.field_1`、`field_2`、`field_3` 均使用该结构。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 属性名称 |
| `field_2` | string | 属性图标地址 |
| `field_3` | string | 当前属性值，十进制整数字符串 |

### response.careers[]（Career） {#response-careers}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 职业类型编号（`career_type`） |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | string | 职业名称 |
| `field_4` | [CareerNode[]](#response-careers-field-4) | 该职业各职级节点列表 |

### response.careers[].field_4[]（CareerNode） {#response-careers-field-4}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 职级头衔名称（未解锁时页面展示为 `???`） |
| `field_2` | string | 已解锁/待解锁状态的职级图标地址 |
| `field_3` | number | 职业等级编号（`career_level`）：`100` 见习、`200` 初级、`300` 中级、`400` 高级、`500` 大师 |
| `field_4` | boolean | 是否已解锁 |
| `field_5` | boolean | 当前是否已佩戴该职级头衔 |
| `field_6` | boolean | 是否已激活展示（`field_4` 与 `field_6` 同时为 `true` 时可佩戴） |
| `field_7` | object | 职级详情对象；含旧版条件/简介/升职说明（`field_1`~`field_3`）、解锁奖励（`field_4`、`field_5`）以及新版晋升条件与奖励详情（`field_8`） |
| `field_8` | boolean | 是否为占位节点（`true` 时作为空白占位，不展示节点内容） |
| `field_9` | string | 未解锁状态的职级图标地址 |
| `field_10` | number | 该职级星级上限（总星数） |
| `field_11` | number | 该职级当前已点亮星数 |
| `field_12` | boolean | 是否已满足晋升条件、待晋升解锁 |
| `field_13` | string | 晋升所需金币费用，十进制整数字符串 |
| `field_14` | boolean | 是否展示“去学习”引导按钮 |
| `field_15` | boolean | 是否展示“去打工”引导按钮 |
