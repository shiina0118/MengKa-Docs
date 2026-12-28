# qqpet_get_work_events

获取宠物新版打工在指定职业下的打工事件列表、职业经验进度与刷新次数。仅支持 `android` 账号。

发起新版打工前，先通过 [qqpet_get_career_tree](./qqpet_get_career_tree) 查看已解锁的职业类型（`career_type`），再调用本接口读取该职业当前刷出的打工事件列表，从中选取可执行事件的 `event_id` 与 `event_name` 调用 [qqpet_start_story](./qqpet_start_story) 开始打工。

## 调用流程

1. 调用 [qqpet_get_career_tree](./qqpet_get_career_tree)（`outdoor_version: 4`）确认目标职业 `career_type`（`1`~`8`）已解锁；若职业下一等级满足条件待解锁，可先调用 [qqpet_unlock_career](./qqpet_unlock_career)。
2. 调用本接口查询打工事件，`outdoor_version` 固定传 `4`：
   - 常规查询：`is_refresh` 传 `false`。
   - 雇佣好友宠物一起打工：将所选好友宠物的 ID 填入 `hire_pet_id`，以获取包含协作加成的事件详情。
   - 免费刷新打工事件：当 `response.free_refresh_remain > 0` 时，传 `is_refresh: true`（不传 `used_items`）。
   - 使用刷新道具刷新打工事件：传 `is_refresh: true`、`app_id: "357"`，并在 `used_items` 中填入来自 `response.bag_items` 的刷新道具与数量。
3. 从 `response.events[]` 中选择 `detail.button.can_do` 为 `true` 的事件。
4. 调用 [qqpet_start_story](./qqpet_start_story)，传入 `event_type: 6400`、`pet_id`、所选事件的 `event_id`、`event_name` 以及 `outdoor_version: 4`；若雇佣好友宠物一起打工，同时在 `target` 中填入好友宠物的 `pet_id` 与好友 `uin`。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_work_events",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "career_type": 1,
      "is_refresh": false,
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
| `pet_id` | string | 否 | 当前宠物 ID，不能用 QQ 号代替 |
| `hire_pet_id` | string | 否 | 拟雇佣一起打工的好友宠物 ID；独自打工时省略 |
| `career_type` | number | 否 | 职业类型（`1`~`8`），来自 [qqpet_get_career_tree](./qqpet_get_career_tree) |
| `is_refresh` | boolean | 否 | 是否刷新打工事件列表；刷新操作可能消耗免费刷新次数或刷新道具，超时请勿自动重试 |
| `app_id` | string | 否 | 使用打工道具刷新时传 `"357"`（十进制整数字符串）；不消耗道具时省略 |
| `used_items` | [UsedProp[]](#used-prop) | 否 | 使用道具刷新打工事件时消耗的道具条目列表 |
| `outdoor_version` | number | 否 | 户外功能版本；新版打工固定传 `4` |
| `pass_through` | string | 否 | 透传上下文字符串，常规查询可省略 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `career_name` | string | 当前职业名称 |
| `bg_url` | string | 职业场景背景图片地址 |
| `cover_url` | string | 职业封面图片地址 |
| `icon_url` | string | 职业图标地址 |
| `is_unlocked` | boolean | 当前职业是否已解锁 |
| `unlock_tips` | string | 未解锁时的解锁条件说明 |
| `desc` | string | 职业介绍文案 |
| `career_type` | number | 当前职业类型 |
| `career_level` | number | 当前职业等级 |
| `events` | [WorkEvent[]](#work-event) | 当前刷出的可选打工事件列表 |
| `career_item` | [CareerProgress](#career-progress) | 当前职业头衔与经验进度 |
| `event_uis` | [WorkEventUI[]](#work-event-ui) | 打工事件视觉配置列表 |
| `bag_items` | [OutdoorProp[]](#outdoor-prop) | 当前拥有的打工相关背包道具列表 |
| `free_refresh_remain` | number | 今日剩余免费刷新次数 |
| `guide` | object | 职业升级或新事件引导信息，服务端未下发时省略 |

### 打工事件条目（WorkEvent） {#work-event}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `event_name` | string | 打工事件名称；发起打工时原样传入 `qqpet_start_story` 的 `request.event_name` |
| `cover_url` | string | 事件封面图片地址 |
| `event_id` | string | 打工事件 ID；发起打工时原样传入 `qqpet_start_story` 的 `request.event_id`，不要自行构造 |
| `is_locked` | boolean | 该打工事件是否处于锁定状态（`true` 表示尚未解锁，卡片呈锁定样式） |
| `is_new` | boolean | 是否为新事件（`true` 时卡片右上角展示 `NEW` 角标） |
| `event_level` | number | 委托品质等级，数值越大品质越高、同等耗时下报酬越高：`1` 蓝、`2` 紫、`3` 橙、`4` 红、`5` 彩（最高品质，客户端对 `>= 5` 展示高亮出场动效）；未下发时为 `0` |
| `is_recommended` | boolean | 是否为推荐事件 |
| `ui_id` | string | 关联的品质视觉配置 ID（对应 `event_uis[].ui_id`） |
| `detail` | [CourseDetail](./qqpet_get_study_courses#course-detail) | 事件耗时、消耗、奖励、雇佣加成、收集明信片与按钮可执行状态 |
| `is_ongoing` | boolean | 当前是否正在执行该打工事件 |
| `ongoing_text` | string | 进行中展示文案 |

### 职业经验进度（CareerProgress） {#career-progress}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | string | 职业名称 |
| `level_name` | string | 当前职业等级头衔名称 |
| `current_exp` | number | 当前等级已积累职业经验 |
| `max_exp` | number | 升级所需职业经验上限 |
| `career_type` | number | 职业类型 |
| `career_level` | number | 职业等级 |
| `icon_url` | string | 职业等级图标地址 |

### 打工事件视觉配置（WorkEventUI） {#work-event-ui}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `ui_id` | string | 视觉配置 ID，与 `events[].ui_id` 对应 |
| `bg_url` | string | 品质边框图片地址（含对应品质的卡片边框与左上角宝石角标） |
| `cover_url` | string | 品质边框闪光叠加图片地址（高品质事件下发，未配置时为空字符串） |

### 可用打工道具（OutdoorProp） {#outdoor-prop}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `bag_item` | [PropBagItem](#prop-bag-item) | 道具信息，未返回时省略 |
| `usable` | boolean | 当前是否可使用 |
| `unusable_reason` | number | 不可使用原因枚举值 |
| `use_limit` | string | 使用上限，十进制整数字符串 |
| `used_count` | string | 已使用数量，十进制整数字符串 |
| `field_6` | [OutdoorPropExtra](#outdoor-prop-extra) | 道具恢复倒计时与数值加成明细，未返回时省略 |
| `field_7` | string | 道具所属商城 `app_id`（如 `"356"` 学习道具、`"357"` 打工道具），十进制整数字符串 |
| `field_8` | string | 道具效果简述文案（为空时回退商品名称） |
| `field_9` | string | 道具卡片背景图片地址 |
| `field_10` | boolean | 是否隐藏数量角标 |

### 道具附加效果（OutdoorPropExtra） {#outdoor-prop-extra}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | boolean | 是否处于冷却/恢复倒计时中 |
| `field_2` | string | 冷却/恢复结束时间戳（秒），十进制整数字符串 |
| `field_3` | [OutdoorPropEffect](#outdoor-prop-effect) | 道具加速与属性/金币加成明细，未返回时省略 |

### 道具加成明细（OutdoorPropEffect） {#outdoor-prop-effect}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 加速缩减的秒数，十进制整数字符串 |
| `field_2` | string | 金币加成数值，十进制整数字符串 |
| `field_11` | string | 智力加成数值，十进制整数字符串 |
| `field_12` | string | 力量加成数值，十进制整数字符串 |
| `field_13` | string | 魅力加成数值，十进制整数字符串 |
| `field_14` | string | 随机属性加成数值，十进制整数字符串 |
| `field_15` | boolean | 扩展数据，含义暂未明确 |

<!--@include: ../../snippets/qqpet/prop_inventory.md-->

<!--@include: ../../snippets/qqpet/prop_goods.md-->
