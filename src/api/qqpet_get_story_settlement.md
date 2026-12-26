# qqpet_get_story_settlement

查询宠物已完成户外活动（学习、打工、冒险、PK）的结算详情卡片。仅支持 `android` 账号。

本接口用于只读查询某次已完成活动的结算结果与收益明细（例如从 [qqpet_get_story_history](./qqpet_get_story_history) 历史记录点击查看单次结算卡片），不会主动召回正在外出的宠物。活动刚到期需要触发结算领奖或提前召回时，请使用 [qqpet_do_after_story_info](./qqpet_do_after_story_info)。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_story_settlement",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "story_id": "STORY_ID",
      "msg_seq": "1001",
      "from": 2,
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
| `story_id` | string | 否 | 活动 ID，来自 [qqpet_get_story_history](./qqpet_get_story_history) 或活动状态接口，须原样传递 |
| `msg_seq` | string | 否 | 对应消息或历史记录序号，十进制整数字符串（如历史记录中的 `records[].msg_seq`）；无序号时传 `"0"` |
| `from` | number | 否 | 查看来源场景值；从历史记录查看结算详情时传 `2` |
| `outdoor_version` | number | 否 | 户外功能版本；新版学习与打工传 `4`，也可原样传入历史记录条目的 `outdoor_version` |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `items` | [SettlementItem[]](#settlement-item) | 结算卡片列表 |

### 结算卡片（SettlementItem） {#settlement-item}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `event_title` | object | 事件标题信息（`field_1` 为标题文本） |
| `event_info` | object | 事件基础信息（`field_1` 为描述文本） |
| `event_result` | object | 通用数值增减与奖励明细列表 |
| `pk_info` | object | PK 对阵宠物摘要，非 PK 活动未返回时省略 |
| `background_info` | object | 结算背景与站位信息 |
| `story_id` | string | 本次活动的 `story_id` |
| `pet_id` | string | 宠物 ID |
| `result_grade` | number | 结算评级枚举值 |
| `story_items` | object[] | 活动关联道具条目列表 |
| `end_time` | string | 结束时间戳（秒），十进制整数字符串 |
| `event_type` | number | 活动类型：`6100` 学习、`6400` 打工、`6700` 冒险、`6900` PK |
| `event_name` | string | 活动名称 |
| `sub_event_type` | string | 细分事件值，十进制整数字符串 |
| `study_end` | object | 学习活动结算详情（评语、额外提示与奖励结果），非学习活动省略 |
| `work_end` | object | 打工活动结算详情（收支明细、雇佣双方信息与评语），非打工活动省略 |
| `adventure_end` | object | 冒险活动结算详情（明信片与图鉴进度），非冒险活动省略 |
| `pk_end` | object | PK 活动结算详情（对战回合与胜负信息），非 PK 活动省略 |
| `end_v2701` | [EndInfoV2701](#end-info-v2701) | 新版学习/打工扩展结算信息（含课程课时进度、职业经验进度与收集卡），未返回时省略 |

### 新版扩展结算信息（EndInfoV2701） {#end-info-v2701}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `event_id` | string | 新版课程或打工事件 ID |
| `event_name` | string | 课程或打工事件名称 |
| `cover_url` | string | 封面图片地址 |
| `end_time` | string | 结束时间戳（秒），十进制整数字符串 |
| `summary` | string | 结算摘要文案 |
| `has_card` | boolean | 本次是否获得收集卡片 |
| `collection_card` | object | 获得的收集卡片详情，未获得时省略 |
| `study_end_v2701` | object | 新版学习课时与学分结算详情，非学习时省略 |
| `work_end_v2701` | object | 新版打工职业经验与收集结算详情，非打工时省略 |
| `field_30` | object | 扩展数据，含义暂未明确 |
