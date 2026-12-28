# qqpet_get_study_courses

获取宠物新版学习的学园、年级与课程列表。仅支持 `android` 账号。

新版学习采用**学园（`school_stage`）→ 年级（`school_grade`）→ 课程（`courses[]`）**三级结构。发起学习前应通过本接口获取课程列表，从中选取可执行课程的 `event_id` 与 `event_name`，再调用 [qqpet_start_story](./qqpet_start_story) 启动学习。

## 调用流程

1. 获取当前宠物的 `pet_id`（可通过 [qqpet_get_user_pet](./qqpet_get_user_pet) 查询）。
2. 调用本接口，`outdoor_version` 固定传 `4`：
   - 首次打开或直接定位最高已解锁进度时，可传 `school_stage: 0`、`school_grade: 0`、`force_highest: true`。
   - 切换指定学园（`1`~`4`）或指定年级（取自 `response.school.grades[].grade`）时，传入目标 `school_stage`、`school_grade`，并将 `force_highest` 设为 `false`。
3. 在 `response.courses[]` 中选择课程，检查 `detail.button.can_do` 是否为 `true`（不可执行时 `detail.button.toast_msg` 或 `detail.locked_info` 会给出原因）。
4. 调用 [qqpet_start_story](./qqpet_start_story)，传入 `event_type: 6100`、`pet_id`、所选课程的 `event_id`、`event_name` 以及 `outdoor_version: 4`。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_study_courses",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "school_stage": 0,
      "school_grade": 0,
      "force_highest": true,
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
| `school_stage` | number | 否 | 学园阶段：`0` 为自动定位当前学园，`1`~`4` 为指定学园 |
| `school_grade` | number | 否 | 年级编号：`0` 为自动定位当前年级，也可传 `school.grades[].grade` 查询指定年级 |
| `force_highest` | boolean | 否 | 是否直接定位最高已解锁的学园与年级；手动切换学园或年级时传 `false` |
| `outdoor_version` | number | 否 | 户外功能版本；新版学习固定传 `4` |
| `pass_through` | string | 否 | 透传上下文字符串，常规查询可省略 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `school` | [SchoolInfo](#school-info) | 当前学园与年级进度信息 |
| `tags` | [CourseTag[]](#course-tag) | 课程筛选标签列表 |
| `event_uis` | [StudyEventUI[]](#study-event-ui) | 课程界面视觉配置列表 |
| `attributes` | [Attributes](#attributes) | 宠物当前成长属性 |
| `courses` | [StudyCourse[]](#study-course) | 当前学园与年级下的可选课程列表 |
| `guide` | object | 升级或毕业引导信息，服务端未下发时省略 |

### 学园信息（SchoolInfo） {#school-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | string | 当前学园名称 |
| `grades` | [SchoolGrade[]](#school-grade) | 当前学园包含的年级列表 |
| `current_grade` | [SchoolGrade](#school-grade) | 当前所处年级信息 |
| `bg_url` | string | 学园背景图片地址 |
| `is_graduated` | boolean | 当前学园是否已毕业 |
| `school_stage` | number | 当前学园阶段编号（`1`~`4`） |
| `field_7` | string | 扩展数据，含义暂未明确 |
| `is_all_graduated` | boolean | 是否已完成全部学园学业 |
| `highest_school_stage` | number | 已解锁的最高学园阶段编号 |
| `highest_school_grade` | number | 已解锁的最高年级编号 |

### 年级信息（SchoolGrade） {#school-grade}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | string | 年级名称（如“一年级”） |
| `is_locked` | boolean | 该年级是否尚未解锁 |
| `is_graduated` | boolean | 该年级学分是否已修满毕业 |
| `current_credit` | number | 当前已修学分 |
| `max_credit` | number | 该年级毕业所需总学分 |
| `grade` | number | 年级编号，可回传至 `request.school_grade` 切换查看该年级课程 |

### 课程标签（CourseTag） {#course-tag}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `tag_id` | number | 标签 ID，与 `courses[].tag_ids` 对应 |
| `name` | string | 标签名称 |
| `field_3` | boolean | 是否默认选中该标签 |
| `icon` | string | 标签图标地址 |

### 课程视觉配置（StudyEventUI） {#study-event-ui}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `ui_id` | string | 视觉配置 ID，与 `courses[].ui_id` 对应 |
| `bg_url` | string | 背景图片地址 |
| `cover_url` | string | 封面图片地址 |
| `field_13` | string | 扩展数据，含义暂未明确 |
| `icon_url` | string | 图标地址 |
| `theme_color` | string | 主题色值 |
| `bottom_panel_ui` | [BottomPanelUI](#bottom-panel-ui) | 底部面板图片配置 |
| `process_icons` | [ProcessIcon[]](#process-icon) | 学习阶段图标列表 |

### 底部面板视觉配置（BottomPanelUI） {#bottom-panel-ui}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 底部面板背景图片地址 |
| `field_2` | string | 底部面板装饰/前景图片地址 |

### 阶段图标（ProcessIcon） {#process-icon}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 课时阶段节点值，与 `study_process.step_values` 对应 |
| `field_2` | string | 对应阶段的图标地址 |

### 成长属性（Attributes） {#attributes}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | [AttributeItem](#attribute-item) | 力量属性 |
| `field_2` | [AttributeItem](#attribute-item) | 智力属性 |
| `field_3` | [AttributeItem](#attribute-item) | 魅力属性 |

### 属性条目（AttributeItem） {#attribute-item}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | string | 属性名称 |
| `icon` | string | 属性图标地址 |
| `value` | string | 属性当前数值，十进制整数字符串 |

### 课程条目（StudyCourse） {#study-course}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `event_name` | string | 课程名称；发起学习时原样传入 `qqpet_start_story` 的 `request.event_name` |
| `cover_url` | string | 课程封面图片地址 |
| `event_id` | string | 课程事件 ID；发起学习时原样传入 `qqpet_start_story` 的 `request.event_id`，不要自行构造 |
| `is_locked` | boolean | 该课程是否处于锁定状态（`true` 表示尚未解锁；课程是否已修满全部课时请看 `detail.study_process.is_finished`） |
| `tag_ids` | number[] | 课程所属标签 ID 列表 |
| `is_recommended` | boolean | 是否为当前推荐课程 |
| `ui_id` | string | 关联的视觉配置 ID |
| `desc` | string | 课程说明文案 |
| `detail` | [CourseDetail](#course-detail) | 课程耗时、消耗、奖励、进度及可执行按钮信息 |
| `is_ongoing` | boolean | 当前是否正在学习该课程 |
| `ongoing_text` | string | 进行中展示文案 |

### 课程详情（CourseDetail） {#course-detail}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `cost_time_text` | string | 预计耗时展示文案 |
| `cost` | [EventCost](#event-cost) | 体力或金币等消耗明细 |
| `reward` | [EventReward](#event-reward) | 学分、属性或物品等奖励明细 |
| `desc` | string | 详细描述 |
| `study_process` | [StudyCourseProcess](#study-course-process) | 多课时课程的当前课时进度 |
| `hire` | object | 协作附加信息，学习课程一般不返回 |
| `locked_info` | [LockedInfo](#locked-info) | 未解锁时的锁定原因与解锁条件说明，未返回时省略 |
| `work_collect` | [WorkCollect](#work-collect) | 打工纪念卡收集进度信息，学习课程一般不返回 |
| `field_20` | boolean | 宠物当前是否处于疲劳状态 |
| `field_21` | boolean | 宠物当前是否生病 |
| `field_22` | string | 疲劳状态说明文案 |
| `button` | [EventButton](#event-button) | 操作按钮与可执行状态 |

### 锁定说明（LockedInfo） {#locked-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展数据，含义暂未明确 |
| `field_2` | string | 未解锁原因或解锁条件提示文案 |
| `field_3` | string | 前往解锁的跳转链接 |
| `field_10` | boolean | 是否需要先完成前置课程 |
| `field_11` | [PreCourseLocation](#pre-course-location) | 前置课程定位信息，无前置课程时省略 |

### 前置课程定位（PreCourseLocation） {#pre-course-location}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 前置课程事件 ID（`event_id`） |
| `field_2` | number | 前置课程所属学园阶段编号（`school_stage`） |
| `field_3` | number | 前置课程所属年级编号（`school_grade`） |
| `field_4` | string | 前置课程名称 |

### 打工纪念卡收集进度（WorkCollect） {#work-collect}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 已收集纪念卡数量 |
| `field_2` | number | 该事件纪念卡总数 |
| `field_3` | [WorkCollectCard[]](#work-collect-card) | 各纪念卡收集状态列表 |
| `field_4` | boolean | 是否已全部集齐 |
| `field_5` | string | 跳转对应成长图鉴详情的链接 |

### 纪念卡收集状态（WorkCollectCard） {#work-collect-card}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 纪念卡图片地址或标识 |
| `field_2` | boolean | 该纪念卡是否尚未收集（`false` 表示已收集） |

### 消耗明细（EventCost） {#event-cost}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `title` | string | 消耗标题 |
| `items` | [CostItem[]](#cost-item) | 消耗项目列表 |
| `desc` | string | 消耗补充说明 |

### 消耗项（CostItem） {#cost-item}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | string | 消耗资源名称 |
| `icon` | string | 消耗资源图标地址 |
| `amount` | string | 消耗数量，十进制整数字符串 |

### 奖励明细（EventReward） {#event-reward}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `title` | string | 奖励标题 |
| `items` | [RewardItem[]](#reward-item) | 奖励项目列表 |
| `field_10` | boolean | 扩展数据，含义暂未明确 |
| `field_11` | boolean | 扩展数据，含义暂未明确 |

### 奖励项（RewardItem） {#reward-item}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展数据，含义暂未明确 |
| `name` | string | 奖励名称 |
| `icon` | string | 奖励图标地址 |
| `amount` | string | 奖励总数量，十进制整数字符串（含雇佣加成时包含 `field_12` 部分） |
| `field_5` | string | 扩展数据，含义暂未明确 |
| `field_6` | string | 奖励卡片背景图片地址 |
| `field_7` | string | 奖励说明提示文案 |
| `type` | number | 奖励类型枚举值 |
| `field_11` | string | 扩展数据，十进制整数字符串，含义暂未明确 |
| `field_12` | string | 雇佣好友一起打工时的额外加成数量，十进制整数字符串；无加成时为 `"0"` |

### 课时进度（StudyCourseProcess） {#study-course-process}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `current_step` | number | 当前已完成课时数 |
| `total_steps` | number | 课程总课时数 |
| `step_values` | number[] | 各课时阶段节点值 |
| `is_finished` | boolean | 是否已完成全部课时 |

### 操作按钮状态（EventButton） {#event-button}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `is_owner_need_care` | boolean | 自己宠物当前是否需要先照顾/清理 |
| `is_hiree_need_care` | boolean | 被雇佣的好友宠物当前是否需要先照顾/清理 |
| `can_do` | boolean | 当前是否允许发起该活动（`true` 表示可执行） |
| `toast_msg` | string | 不可发起时的提示原因文案 |
| `button_text` | string | 操作按钮展示文案（如“开始打工”“去学习”） |
