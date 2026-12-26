# qqpet_get_currency_flows

按币种与收支类型分页查询宠物货币流水明细。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_currency_flows",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "currency_type": 1,
      "filter_type": 0,
      "count": 20,
      "cursor": "",
      "user_info": {
        "field_1": 1
      }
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
| `currency_type` | number | 否 | 货币类型枚举值（如金币、钻石、代金券） |
| `filter_type` | number | 否 | 流水收支筛选类型枚举值（全部、收入或支出） |
| `count` | number | 否 | 单页请求条数或已确认数量 |
| `cursor` | string | 否 | 分页游标；首页传空字符串 `""` 或省略，后续翻页原样传入上一页返回的 `next_cursor` |
| `user_info` | [object](#request-user-info) | 否 | 调用端平台与版本信息 |

### request.user_info {#request-user-info}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | number | 否 | 扩展字段，含义暂未明确 |
| `field_2` | number | 否 | 扩展字段，含义暂未明确 |
| `field_3` | string | 否 | 扩展字段，含义暂未明确 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `items` | [object[]](#response-items) | 返回的数据条目列表 |
| `next_cursor` | string | 下一页分页游标；当 `has_more` 为 `true` 时原样回传至下一页请求 |
| `has_more` | boolean | 是否还有下一页数据 |

### response.items[] {#response-items}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | number | 扩展字段，含义暂未明确 |
| `field_3` | number | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_6` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_7` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
