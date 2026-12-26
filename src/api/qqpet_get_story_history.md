# qqpet_get_story_history

分页获取宠物户外活动（学习、打工、冒险、PK）的历史记录列表。仅支持 `android` 账号。

首页查询时 `cursor_seq` 传 `"0"`；当返回的 `response.is_end` 为 `false` 时，将 `response.next_seq` 原样传入下一次请求的 `cursor_seq` 继续翻页。需要查看某条历史记录的完整结算卡片时，可取该条目的 `story_id`、`msg_seq` 与 `outdoor_version` 调用 [qqpet_get_story_settlement](./qqpet_get_story_settlement)。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_story_history",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "cursor_seq": "0",
      "count": 20,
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
| `cursor_seq` | string | 否 | 分页游标序号，十进制整数字符串；首页传 `"0"`，后续传上一页返回的 `response.next_seq` |
| `count` | number | 否 | 单页拉取条数，示例为 `20` |
| `pet_id` | string | 否 | 宠物 ID，不能用 QQ 号代替 |
| `outdoor_version` | number | 否 | 户外功能版本；新版传 `4`（客户端兼容传 `2` 或 `4`） |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `records` | [StoryHistoryRecord[]](#story-history-record) | 户外活动历史记录列表 |
| `is_end` | boolean | 是否已到达最后一页；`false` 表示还有下一页，`true` 表示没有更多记录 |
| `next_seq` | string | 下一页游标序号，十进制整数字符串；`is_end` 为 `false` 时用于下一次请求 |
| `field_4` | string | 扩展数据，十进制整数字符串，含义暂未明确 |

### 历史记录条目（StoryHistoryRecord） {#story-history-record}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `story_id` | string | 该次活动的 `story_id`，可用于调用 [qqpet_get_story_settlement](./qqpet_get_story_settlement) |
| `msg_seq` | string | 该条记录的消息序号，十进制整数字符串 |
| `title` | string | 活动标题 |
| `result_grade` | number | 结算评级枚举值 |
| `time_text` | string | 时间展示文本 |
| `event_result` | object | 简要奖励与数值变化列表 |
| `event_type` | number | 活动类型：`6100` 学习、`6400` 打工、`6700` 冒险、`6900` PK |
| `outdoor_version` | number | 该条记录产生时的户外版本号，查询结算卡片时可原样传入 |
| `summary` | string | 记录摘要描述文案 |
