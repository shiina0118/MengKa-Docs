# qqpet_get_care_config

获取宠物一键照料配置。仅支持 `android` 账号。

先读取配置，再按当前宠物状态计算预计消耗和经验，用于一键照料。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_care_config",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "version": 4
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
| `pet_id` | string | 否 | 目标宠物 ID（支持自己或好友的宠物 ID，不能用 QQ 号代替） |
| `version` | number | 否 | 操作版本；照料配置与执行示例为4，补给信息示例为2 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | [Field1](#response-field-1) | 触发一键照料所需的数值差值阈值配置 |
| `field_2` | [Field2](#response-field-2) | 照料收益、消耗换算与每日经验上限配置 |
| `field_3` | [Field3](#response-field-3) | 照料自己宠物时的说明卡片配置 |
| `field_4` | [Field3](#response-field-3) | 照料好友宠物（“照顾一下”）时的说明卡片配置 |

### response.field_1（Field1） {#response-field-1}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 心情差值阈值（`100 - 当前心情 >= 该值` 时触发可照顾） |
| `field_2` | number | 体力差值阈值（`100 - 当前体力 >= 该值` 时触发可照顾，常见默认值 `40`） |
| `field_3` | number | 清洁差值阈值（`100 - 当前清洁 >= 该值` 时触发可照顾，常见默认值 `40`） |

### response.field_2（Field2） {#response-field-2}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 每块饼干恢复的体力值 |
| `field_2` | number | 扩展数据，说明待补充 |
| `field_3` | number | 扩展数据，说明待补充 |
| `field_4` | number | 每恢复 1 点体力对应的经验增量 |
| `field_5` | number | 照料自己宠物今日剩余可获经验上限 |
| `field_6` | number | 照料好友宠物今日剩余可获经验上限 |
| `field_7` | number | 每片香皂恢复的清洁值 |
| `field_8` | number | 每恢复 1 点清洁对应的经验增量 |
| `field_9` | [Field9](#response-field-2-field-9) | 照料自己宠物的目标补满上限配置 |
| `field_10` | [Field9](#response-field-2-field-9) | 照料好友宠物的目标补满上限配置 |

### response.field_2.field_9（Field9） {#response-field-2-field-9}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 心情补满目标上限 |
| `field_2` | number | 体力补满目标上限（照料自己通常为 `100`，照料好友通常为 `80`） |
| `field_3` | number | 清洁补满目标上限（照料自己通常为 `100`，照料好友通常为 `80`） |

### response.field_3（Field3） {#response-field-3}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | boolean | 是否展示照料说明卡片 |
| `field_2` | string | 卡片图标 URL |
| `field_3` | string | 卡片主标题 |
| `field_4` | string | 卡片副标题 |
| `field_5` | string | 卡片正文说明 |
| `field_6` | string | 确认按钮文案 |
| `field_7` | string | 含义暂未明确；十进制整数字符串 |
| `field_8` | string | 含义暂未明确；十进制整数字符串 |
