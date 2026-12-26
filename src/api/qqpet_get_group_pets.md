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
| `members` | [object[]](#response-members) | 群成员列表 |
| `extra` | string | 分页透传游标；首页传空字符串 `""` 或省略，后续翻页原样传入上一页返回的 `extra`，不要自行构造 |
| `has_more` | boolean | 是否还有下一页数据 |
| `pets` | [object[]](#response-pets) | 群成员宠物列表 |

### response.members[] {#response-members}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 扩展字段，含义暂未明确 |
| `field_2` | object | 扩展字段，含义暂未明确 |
| `field_3` | boolean | 扩展字段，含义暂未明确 |
| `field_4` | object | 扩展字段，含义暂未明确 |

### response.pets[] {#response-pets}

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
