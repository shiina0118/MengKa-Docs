# qqpet_get_relation_list

获取宠物关系目录。仅支持 `android` 账号。

目录范围由场景值决定。PK候选使用7；其他模式及陌生人范围受账号和版本支持情况影响，不生成替代条目。

## 调用流程

1. 首次调用时传入需要查询的 `source`，首页可以省略 `cursor`。
2. 当返回的 `has_more` 为 `true` 时，将本次返回的 `next_cursor` 原样作为下一次请求的 `cursor`，并保持 `source` 不变。
3. 当 `has_more` 为 `false` 时停止翻页。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_relation_list",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "source": 7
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
| `cursor` | string | 否 | 上一页返回的游标；首页可省略 |
| `source` | number | 否 | 目录场景；PK候选示例为7，其他场景按实际支持的值填写 |
| `field_3` | string | 否 | 扩展数据，说明待补充；十进制整数字符串 |
| `lbs` | [Lbs](#request-lbs) | 否 | 位置筛选信息 |
| `switch_lbs` | boolean | 否 | 是否启用位置筛选 |

### request.lbs（Lbs） {#request-lbs}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | number | 否 | 扩展数据，说明待补充 |
| `field_2` | number | 否 | 扩展数据，说明待补充 |
| `field_3` | string | 否 | 扩展数据，说明待补充 |
| `field_4` | string | 否 | 扩展数据，说明待补充 |
| `field_5` | string | 否 | 扩展数据，说明待补充 |
| `field_6` | string | 否 | 扩展数据，说明待补充 |
| `field_7` | string | 否 | 扩展数据，说明待补充；十进制整数字符串 |
| `field_8` | string | 否 | 扩展数据，说明待补充 |
| `field_9` | boolean | 否 | 扩展数据，说明待补充 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `items` | [Item[]](#response-items) | 条目列表 |
| `next_cursor` | string | 下一页游标 |
| `has_more` | boolean | 是否还有下一页 |
| `field_4` | number | 扩展数据，说明待补充 |
| `field_5` | [Item](#response-items) | 扩展数据，说明待补充 |
| `field_6` | [Item](#response-items) | 扩展数据，说明待补充 |
| `field_7` | [Field7](#response-field-7) | 扩展数据，说明待补充 |
| `field_8` | [Lbs](#request-lbs) | 扩展数据，说明待补充 |
| `field_9` | boolean | 扩展数据，说明待补充 |

### response.items[]（Item） {#response-items}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | [Field1](#response-items-field-1) | 扩展数据，说明待补充 |
| `field_2` | [Field2](#response-items-field-2) | 扩展数据，说明待补充 |
| `field_3` | number | 扩展数据，说明待补充 |
| `field_4` | [Field4](#response-items-field-4) | 宠物展示数值（心情、体力、清洁等；用于判断好友宠物是否可照顾） |
| `field_5` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `field_6` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `field_7` | string | 扩展数据，说明待补充 |
| `field_8` | boolean | 扩展数据，说明待补充 |
| `field_9` | string[] | 扩展数据，说明待补充 |
| `spark_brief` | [SparkBrief](#response-items-spark-brief) | 好友与当前账号的火花摘要 |
| `field_11` | number | 扩展数据，说明待补充 |
| `field_12` | [Field12](#response-items-field-12) | 扩展数据，说明待补充 |
| `field_13` | [Field13](#response-items-field-13) | 扩展数据，说明待补充 |
| `field_14` | [Field14](#response-items-field-14) | 扩展数据，说明待补充 |
| `field_15` | number | 扩展数据，说明待补充 |
| `field_16` | [Field12](#response-items-field-12) | 扩展数据，说明待补充 |
| `field_17` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `is_sick` | boolean | 宠物是否生病中；生病中时列表显示“生病中”，不展示可照顾图标 |
| `score` | string | 排行/互动分值；十进制整数字符串 |
| `field_20` | string | 扩展数据，说明待补充 |
| `coin_bag` | [CoinBag](#response-items-coin-bag) | 好友待领福袋信息；有福袋时列表优先展示福袋图标，未返回时省略 |
| `field_22` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `field_23` | string | 扩展数据，说明待补充 |

### response.items[].field_1（Field1） {#response-items-field-1}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展数据，说明待补充 |
| `field_2` | string | 扩展数据，说明待补充 |
| `field_3` | string | 扩展数据，说明待补充 |
| `field_4` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `field_5` | string | 扩展数据，说明待补充 |
| `field_6` | number | 扩展数据，说明待补充 |
| `field_7` | string | 扩展数据，说明待补充 |
| `field_8` | string | 扩展数据，说明待补充 |
| `field_9` | string | 扩展数据，说明待补充 |
| `field_10` | number | 扩展数据，说明待补充 |
| `field_11` | string | 扩展数据，说明待补充 |
| `field_12` | object | 扩展数据，含义暂未明确 |
| `field_13` | object | 扩展数据，含义暂未明确 |
| `field_14` | object | 扩展数据，含义暂未明确 |
| `field_15` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `field_16` | object | 扩展数据，含义暂未明确 |
| `field_17` | object | 扩展数据，含义暂未明确 |
| `field_18` | string | 扩展数据，说明待补充 |
| `field_50` | boolean | 扩展数据，说明待补充 |

### response.items[].field_2（Field2） {#response-items-field-2}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `field_2` | string | 扩展数据，说明待补充 |
| `field_3` | string | 扩展数据，说明待补充 |
| `field_4` | string | 扩展数据，说明待补充；十进制整数字符串 |

### response.items[].field_4（Field4） {#response-items-field-4}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | [MetricDetail](#response-items-metric-detail) | 心情数值详情（`field_3` 为当前心情值，缺省按 `100` 计算） |
| `field_2` | [MetricDetail](#response-items-metric-detail) | 体力数值详情（`field_3` 为当前体力值，缺省按 `100` 计算） |
| `field_3` | [MetricDetail](#response-items-metric-detail) | 清洁数值详情（`field_3` 为当前清洁值，缺省按 `100` 计算） |
| `field_4` | [MetricDetail](#response-items-metric-detail) | 扩展数值详情 |

### response.items[].field_4.*（MetricDetail） {#response-items-metric-detail}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展数值，说明待补充 |
| `field_2` | number | 扩展数值，说明待补充 |
| `field_3` | number | 当前展示值（通常在 `0`～`100` 之间） |
| `field_4` | number | 扩展数据，说明待补充 |
| `field_5` | string | 扩展数据，说明待补充 |
| `field_6` | number | 扩展数据，说明待补充 |

### response.items[].coin_bag（CoinBag） {#response-items-coin-bag}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `coinbag_id` | string | 待领福袋 ID，非空表示该好友当前有可领取的福袋 |

## 判断好友宠物是否可照顾

服务端不在条目中单独下发“是否可照顾”布尔值，而是由调用方结合 `items[].field_4` 与 [qqpet_get_care_config](./qqpet_get_care_config.md) 返回的差值阈值（`response.field_1`）计算：

1. 读取好友宠物当前三项数值（对应子对象未返回时按 `100` 处理）：
   - 心情：`feeling = item.field_4?.field_1?.field_3 ?? 100`
   - 体力：`hunger = item.field_4?.field_2?.field_3 ?? 100`
   - 清洁：`clean = item.field_4?.field_3?.field_3 ?? 100`
2. 与照料阈值比较（从 [qqpet_get_care_config](./qqpet_get_care_config.md) 的 `response.field_1` 获取；未查询时客户端默认兜底值为 `feelingDiff = 101`、`hungerDiff = 40`、`cleanDiff = 40`）：
   - 满足 `Math.trunc(100 - hunger) >= hungerDiff`、或 `Math.trunc(100 - clean) >= cleanDiff`、或 `Math.trunc(100 - feeling) >= feelingDiff` 之一时，即达到可照顾条件。
3. 列表展示约束：`item.is_sick === true`（生病中）时不展示可照顾状态；`item.coin_bag?.coinbag_id` 非空时，好友列表优先展示福袋入口。满足条件后可使用 [qqpet_do_care](./qqpet_do_care.md)（传入好友的 `pet_id`）执行照顾。

### response.items[].spark_brief（SparkBrief） {#response-items-spark-brief}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `spark_status` | number | 火花状态：`0` 已点亮，`1` 待重燃，`2` 未点亮；其他值暂未知 |
| `field_2` | number | 扩展数据，说明待补充 |
| `field_3` | boolean | 扩展数据，说明待补充 |
| `field_4` | string | 扩展数据，说明待补充 |
| `field_5` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `field_6` | number | 扩展数据，说明待补充 |
| `field_7` | object | 扩展数据，含义暂未明确 |
| `field_8` | number | 扩展数据，说明待补充 |
| `field_9` | boolean | 扩展数据，说明待补充 |
| `field_10` | boolean | 扩展数据，说明待补充 |

### response.items[].field_12（Field12） {#response-items-field-12}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object[] | 扩展数据，含义暂未明确 |

### response.items[].field_13（Field13） {#response-items-field-13}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `field_2` | string | 扩展数据，说明待补充 |

### response.items[].field_14（Field14） {#response-items-field-14}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 扩展数据，含义暂未明确 |
| `field_2` | object | 扩展数据，含义暂未明确 |
| `field_3` | number | 扩展数据，说明待补充 |
| `field_4` | number | 扩展数据，说明待补充 |

### response.field_7（Field7） {#response-field-7}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展数据，说明待补充 |
| `field_2` | number | 扩展数据，说明待补充 |
| `field_3` | string | 扩展数据，说明待补充 |
| `field_4` | string | 扩展数据，说明待补充 |
| `field_5` | string | 扩展数据，说明待补充 |
| `field_6` | string | 扩展数据，说明待补充 |
| `field_7` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `field_8` | string | 扩展数据，说明待补充 |
| `field_9` | boolean | 扩展数据，说明待补充 |
