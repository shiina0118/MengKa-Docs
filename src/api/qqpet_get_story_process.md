# qqpet_get_story_process

获取宠物活动过程。仅支持 `android` 账号。

读取活动过程文字、继续查询提示，以及学习或打工活动的可用道具、持有数量和已使用数量。此接口不执行鼓励、购买或消耗道具操作；根据返回提示控制查询间隔。

## 道具库存读取

1. 从活动启动结果或 [qqpet_get_story_info](./qqpet_get_story_info) 获取当前活动的 `story_id`，连同对应的 `pet_id` 查询；`outdoor_version` 使用 `4`。
2. 遍历 `response.store_items[].bag_items[]`。道具 ID 为 `bag_item.item_id`，拥有数量为 `bag_item.marketing_entries.ownership.quantity`。
3. 同时检查分组的 `enabled`、`total_use_limit` 和道具的 `usable`、`use_limit`、`used_count`。`used_count`、`used_items` 是本次活动已使用数量，不是剩余库存。
4. 商品价格、效果与实际商品 ID 可另查 [qqpet_get_prop_catalog](./qqpet_get_prop_catalog)；确认可用后，使用 [qqpet_use_props](./qqpet_use_props) 消耗道具。

持有对象缺少时，数量未知；`store_items` 为空也不代表账号没有任何道具。不要把价格或购买数量选择器当作库存。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_story_process",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "story_id": "STORY_ID",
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
| `story_id` | string | 否 | 活动状态返回的任务 ID |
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
| `process_info` | [ProcessInfo](#response-process-info) | 活动过程信息 |
| `need_next_request` | number | 是否需要继续获取过程；1表示需要 |
| `timeout` | string | 下次过程查询的等待时间，以返回值为准；十进制整数字符串 |
| `together_info` | [TogetherInfo](#response-together-info) | 一起活动的信息 |
| `event_type` | number | 活动类型：6100 学习、6400 工作、6700 冒险、6900 PK |
| `career_type` | number | 职业类型，使用职业树或总览返回的值 |
| `school_stage` | number | 学习阶段，使用活动总览返回的值 |
| `field_8` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `field_9` | boolean | 扩展数据，说明待补充 |
| `field_10` | [Field10](#response-field-10) | 扩展数据，说明待补充 |
| `field_11` | [Field10](#response-field-10) | 扩展数据，说明待补充 |
| `field_12` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `field_13` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `field_14` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `hiree_process` | object | 协作打工被雇佣方过程信息，未返回时省略 |
| `store_items` | [PropStore[]](#prop-store) | 本次活动的道具分组；未提供时为 `[]` |
| `end_info_extra_tip` | [PropRewardTip](#prop-reward-tip) | 活动增益提示，未返回时省略 |
| `used_items` | [UsedProp[]](#used-prop) | 本次活动已使用道具，不是剩余库存 |
| `process_v2701` | [ProcessV2701](#process-v2701) | 新版学习/打工活动过程详情，未返回时省略 |
| `guide` | object | 引导信息，未返回时省略 |

### response.process_info（ProcessInfo） {#response-process-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `items` | [Item[]](#response-process-info-items) | 条目列表 |

### response.process_info.items[]（Item） {#response-process-info-items}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `time` | string | 条目时间值；十进制整数字符串 |
| `left_seconds` | number | 剩余秒数 |
| `content` | string | 过程文字 |

### response.together_info（TogetherInfo） {#response-together-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展数据，说明待补充 |
| `field_2` | string | 扩展数据，说明待补充 |
| `field_3` | string | 扩展数据，说明待补充 |

### response.field_10（Field10） {#response-field-10}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | [Field1](#response-field-10-field-1) | 扩展数据，说明待补充 |
| `field_2` | [Field2](#response-field-10-field-2) | 扩展数据，说明待补充 |
| `field_3` | number | 扩展数据，说明待补充 |
| `field_4` | number | 扩展数据，说明待补充 |

### response.field_10.field_1（Field1） {#response-field-10-field-1}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展数据，说明待补充 |
| `field_2` | string | 扩展数据，说明待补充 |
| `field_3` | string | 扩展数据，说明待补充 |
| `field_4` | string | 扩展数据，说明待补充 |
| `field_5` | string | 扩展数据，说明待补充 |
| `field_6` | string | 扩展数据，说明待补充 |

### response.field_10.field_2（Field2） {#response-field-10-field-2}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object[] | 扩展数据，含义暂未明确 |

### 活动道具分组（PropStore） {#prop-store}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `enabled` | boolean | 本分组道具功能是否启用 |
| `bag_items` | [OutdoorProp[]](#outdoor-prop) | 道具及可用状态 |
| `total_use_limit` | string | 活动总使用上限，十进制整数字符串；不要自行将 `0` 或负值解释为无限制 |

### 新版活动过程详情（ProcessV2701） {#process-v2701}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `stages` | [StoryStage[]](#story-stage) | 活动分阶段进展节点列表 |
| `event_id` | string | 新版课程或打工事件 ID |
| `event_name` | string | 课程或打工事件名称（耗时展示回退时也会参考） |
| `study_process` | [StudyCourseProcess](./qqpet_get_study_courses#study-course-process) | 多课时课程的当前课时进度，非学习活动省略 |
| `field_5` | boolean | 宠物当前是否处于疲劳状态 |
| `field_6` | boolean | 扩展数据，含义暂未明确 |
| `start_time` | string | 活动开始时间戳（秒），十进制整数字符串 |
| `end_time` | string | 原定预计结束时间戳（秒，不含加速道具缩减），十进制整数字符串 |
| `deducted_seconds` | string | 使用加速道具已缩减的总秒数，十进制整数字符串 |
| `real_end_time` | string | 当前实际预计结束时间戳（秒），十进制整数字符串 |
| `left_seconds` | string | 当前剩余秒数，十进制整数字符串 |
| `rewards` | [RewardItem[]](./qqpet_get_study_courses#reward-item) | 当前预计或已获得的奖励明细列表 |
| `study_ui` | [StudyEventUI](./qqpet_get_study_courses#study-event-ui) | 新版学习界面视觉配置，非学习活动省略 |
| `work_ui` | [WorkEventUI](./qqpet_get_work_events#work-event-ui) | 新版打工界面视觉配置，非打工活动省略 |

### 活动阶段节点（StoryStage） {#story-stage}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 阶段名称 |
| `field_2` | number | 阶段状态枚举值：`1` 未开始（默认）、`2` 进行中、`3` 已完成 |
| `field_3` | string | 该阶段配图地址 |

### 活动道具（OutdoorProp） {#outdoor-prop}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `bag_item` | [PropBagItem](#prop-bag-item) | 道具信息，未返回时省略 |
| `usable` | boolean | 当前是否允许使用；仍需同时检查库存与次数限制 |
| `unusable_reason` | number | 不可使用原因，具体枚举含义暂未明确 |
| `use_limit` | string | 本道具在当前活动中的使用上限，十进制整数字符串 |
| `used_count` | string | 本道具在当前活动中已使用数量，十进制整数字符串 |
| `field_6` | [OutdoorPropExtra](./qqpet_get_work_events#outdoor-prop-extra) | 道具恢复倒计时与数值加成明细，未返回时省略 |
| `field_7` | string | 道具所属商城 `app_id`（如 `"356"` 学习道具、`"357"` 打工道具），十进制整数字符串 |
| `field_8` | string | 道具效果简述文案（为空时回退商品名称） |
| `field_9` | string | 道具卡片背景图片地址 |
| `field_10` | boolean | 是否隐藏数量角标 |

本接口返回查询时的状态；与使用操作并发时可能发生变化，以服务端最终使用结果为准。不要根据 `usable` 单独认定一定能成功。

<!--@include: ../../snippets/qqpet/prop_inventory.md-->

<!--@include: ../../snippets/qqpet/prop_goods.md-->
