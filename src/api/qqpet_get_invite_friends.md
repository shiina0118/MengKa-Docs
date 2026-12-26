# qqpet_get_invite_friends

分页查询可邀请领养宠物的好友列表及邀请活动信息。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_invite_friends",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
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
| `extra` | string | 否 | 分页透传游标；首页传空字符串 `""` 或省略，后续翻页原样传入上一页返回的 `extra`，不要自行构造 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `friends` | [object[]](#response-friends) | 可邀请领养宠物的好友资料列表 |
| `extra` | string | 分页透传游标；首页传空字符串 `""` 或省略，后续翻页原样传入上一页返回的 `extra`，不要自行构造 |
| `has_more` | boolean | 是否还有下一页数据 |
| `invite_activity` | [object](#response-invite-activity) | 邀请好友领养活动配置信息 |

### response.friends[] {#response-friends}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |

### response.invite_activity {#response-invite-activity}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | boolean | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_3` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_4` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_6` | string | 扩展字段，含义暂未明确 |
| `field_7` | string | 扩展字段，含义暂未明确 |
| `field_8` | string | 扩展字段，含义暂未明确 |
| `field_9` | string | 扩展字段，含义暂未明确 |
| `field_10` | string | 扩展字段，含义暂未明确 |
| `field_11` | string[] | 扩展字段，含义暂未明确 |
