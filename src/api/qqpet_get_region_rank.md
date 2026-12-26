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
      "region_rank_type": 1,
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
| `score_type` | number | 否 | 地区榜评分维度枚举值 |
| `region_rank_type` | number | 否 | 地区榜行政区划级别枚举值（如省、市、区县） |
| `lbs_info` | [object](#request-lbs-info) | 否 | 位置与行政区划信息 |
| `switch_lbs` | boolean | 否 | 是否启用或切换位置过滤 |

### request.lbs_info {#request-lbs-info}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | number | 否 | 扩展字段，含义暂未明确 |
| `field_2` | number | 否 | 扩展字段，含义暂未明确 |
| `field_3` | string | 否 | 扩展字段，含义暂未明确 |
| `field_4` | string | 否 | 扩展字段，含义暂未明确 |
| `field_5` | string | 否 | 扩展字段，含义暂未明确 |
| `field_6` | string | 否 | 扩展字段，含义暂未明确 |
| `field_7` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_8` | string | 否 | 扩展字段，含义暂未明确 |
| `field_9` | boolean | 否 | 扩展字段，含义暂未明确 |
| `field_10` | string | 否 | 扩展字段，含义暂未明确 |
| `field_11` | string | 否 | 扩展字段，含义暂未明确 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `items` | [object[]](#response-items) | 返回的数据条目列表 |
| `self_rank` | number | 当前账号自身的排名序号 |
| `self_pet` | [object](#response-self-pet) | 当前账号自身的宠物榜单条目信息 |
| `my_lbs` | [object](#response-my-lbs) | 账号已保存的归属位置信息 |
| `current_lbs` | [object](#response-current-lbs) | 本次识别的实时位置信息 |
| `show_changed_tips` | boolean | 是否提示归属位置发生变化 |
| `period` | [object](#response-period) | 榜单统计周期信息 |

### response.items[] {#response-items}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 扩展字段，含义暂未明确 |
| `field_2` | object | 扩展字段，含义暂未明确 |
| `field_3` | number | 扩展字段，含义暂未明确 |
| `field_4` | object | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_6` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_7` | string | 扩展字段，含义暂未明确 |
| `field_8` | boolean | 扩展字段，含义暂未明确 |
| `field_9` | string[] | 扩展字段，含义暂未明确 |
| `field_10` | object | 扩展字段，含义暂未明确 |
| `field_11` | number | 扩展字段，含义暂未明确 |
| `field_12` | object | 扩展字段，含义暂未明确 |
| `field_13` | object | 扩展字段，含义暂未明确 |
| `field_14` | object | 扩展字段，含义暂未明确 |
| `field_15` | number | 扩展字段，含义暂未明确 |
| `field_16` | object | 扩展字段，含义暂未明确 |
| `field_17` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_18` | boolean | 扩展字段，含义暂未明确 |
| `field_19` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_20` | string | 扩展字段，含义暂未明确 |
| `field_21` | object | 扩展字段，含义暂未明确 |
| `field_22` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_23` | string | 扩展字段，含义暂未明确 |

### response.self_pet {#response-self-pet}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 扩展字段，含义暂未明确 |
| `field_2` | object | 扩展字段，含义暂未明确 |
| `field_3` | number | 扩展字段，含义暂未明确 |
| `field_4` | object | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_6` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_7` | string | 扩展字段，含义暂未明确 |
| `field_8` | boolean | 扩展字段，含义暂未明确 |
| `field_9` | string[] | 扩展字段，含义暂未明确 |
| `field_10` | object | 扩展字段，含义暂未明确 |
| `field_11` | number | 扩展字段，含义暂未明确 |
| `field_12` | object | 扩展字段，含义暂未明确 |
| `field_13` | object | 扩展字段，含义暂未明确 |
| `field_14` | object | 扩展字段，含义暂未明确 |
| `field_15` | number | 扩展字段，含义暂未明确 |
| `field_16` | object | 扩展字段，含义暂未明确 |
| `field_17` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_18` | boolean | 扩展字段，含义暂未明确 |
| `field_19` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_20` | string | 扩展字段，含义暂未明确 |
| `field_21` | object | 扩展字段，含义暂未明确 |
| `field_22` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_23` | string | 扩展字段，含义暂未明确 |

### response.my_lbs {#response-my-lbs}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | number | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确 |
| `field_6` | string | 扩展字段，含义暂未明确 |
| `field_7` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_8` | string | 扩展字段，含义暂未明确 |
| `field_9` | boolean | 扩展字段，含义暂未明确 |
| `field_10` | string | 扩展字段，含义暂未明确 |
| `field_11` | string | 扩展字段，含义暂未明确 |

### response.current_lbs {#response-current-lbs}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | number | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确 |
| `field_6` | string | 扩展字段，含义暂未明确 |
| `field_7` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_8` | string | 扩展字段，含义暂未明确 |
| `field_9` | boolean | 扩展字段，含义暂未明确 |
| `field_10` | string | 扩展字段，含义暂未明确 |
| `field_11` | string | 扩展字段，含义暂未明确 |

### response.period {#response-period}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 扩展字段，含义暂未明确 |
| `field_2` | object | 扩展字段，含义暂未明确 |
| `field_3` | object | 扩展字段，含义暂未明确 |
| `field_4` | number | 扩展字段，含义暂未明确 |
