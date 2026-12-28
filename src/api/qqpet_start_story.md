# qqpet_start_story

发起宠物活动或PK。仅支持 `android` 账号。

学习、打工、冒险和PK共用此接口：

- **新版学习（`event_type: 6100`）**：先调用 [qqpet_get_study_courses](./qqpet_get_study_courses) 选择学园、年级与可执行课程，将所选课程的 `event_id` 与 `event_name` 原样传入本接口，`outdoor_version` 传 `4`。
- **新版打工（`event_type: 6400`）**：先调用 [qqpet_get_work_events](./qqpet_get_work_events) 选择职业与可执行打工事件，将所选事件的 `event_id` 与 `event_name` 原样传入本接口，`outdoor_version` 传 `4`；若雇佣好友宠物一起打工，同时在 `target` 中传入好友宠物的 `pet_id` 与好友 `uin`。
- **冒险（`event_type: 6700`）与 PK（`event_type: 6900`）**：先调用 [qqpet_get_activity_options](./qqpet_get_activity_options) 获取选项，传入服务端返回的 `event_name` 与 `sub_event_type`；PK 的对手信息填写在 `target.pet_id` 和 `target.uin` 中。

普通 PK 不传 `guard_pet_id`，不会主动请求雇佣保镖。只有明确选择保镖代打时才传入该保镖的宠物 ID，雇佣可能消耗金币。省略该字段不会解除已经生效的保镖雇佣。

学习或打工开始后，可保存本次返回的 `response.story_id`，配合发起时使用的 `pet_id` 调用[鼓励宠物](./qqpet_encourage_pet)或[查询活动过程](./qqpet_get_story_process)。

## 调用

发起新版学习（新版打工只需将 `event_type` 改为 `6400` 并替换为打工事件的 `event_id` 与 `event_name`）：

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_start_story",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "event_type": 6100,
      "pet_id": "PET_ID",
      "event_name": "COURSE_NAME",
      "event_id": "EVENT_ID",
      "outdoor_version": 4
    }
  }
}
```

发起 PK：

```json
{
  "type": "action",
  "id": "2",
  "action": "qqpet_start_story",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "event_type": 6900,
      "pet_id": "PET_ID",
      "target": {
        "pet_id": "TARGET_PET_ID",
        "uin": "987654321"
      },
      "event_name": "PK",
      "sub_event_type": "6901",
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
| `event_type` | number | 否 | 活动类型：`6100` 学习、`6400` 打工、`6700` 冒险、`6900` PK |
| `pet_id` | string | 否 | 宠物 ID，不能用 QQ 号代替 |
| `field_3` | string | 否 | 扩展数据，说明待补充 |
| `target` | [Target](#request-target) | 否 | 对方宠物及主人信息（PK 对手或协作打工被雇佣方） |
| `guard_pet_id` | string | 否 | PK 保镖的宠物 ID；普通 PK 省略，只有主动选择保镖代打时传入；不能填对手 QQ 号 |
| `event_name` | string | 否 | 所选课程、打工事件或活动选项的名称，原样使用查询返回值 |
| `sub_event_type` | string | 否 | 活动选项返回的细分事件值，十进制整数字符串（也接受 JSON 整数）；PK 示例为 `"6901"`，新版学习与打工使用 `event_id` 时可省略 |
| `event_id` | string | 否 | 新版学习课程或打工事件的标识，来自 [qqpet_get_study_courses](./qqpet_get_study_courses) 或 [qqpet_get_work_events](./qqpet_get_work_events)，须原样传入 |
| `outdoor_version` | number | 否 | 户外功能版本；新版学习与打工固定传 `4` |
| `pass_through` | string | 否 | 透传上下文字符串，常规调用可省略 |

### request.target（Target） {#request-target}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `pet_id` | string | 否 | 宠物 ID，不能用 QQ 号代替 |
| `uin` | string | 否 | 主人 QQ 号 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `story_id` | string | 本次活动的任务 ID |
| `field_2` | string | 距离下一阶段/步骤剩余秒数；十进制整数字符串 |
| `begin_info` | [BeginInfo](#response-begin-info) | 活动开场提示信息 |
| `status_info` | [StatusInfo](#response-status-info) | 活动状态信息 |
| `pk_battle` | [PkBattle](#response-pk-battle) | PK 双方与战斗信息，非 PK 活动未返回时省略 |
| `begin_info_v2701` | [BeginInfoV2701](#response-begin-info-v2701) | 新版学习与打工启动详情，未返回时省略 |
| `guide` | object | 活动触发的引导信息，未返回时省略 |

### response.begin_info（BeginInfo） {#response-begin-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 活动开场提示文案 |

### response.begin_info_v2701（BeginInfoV2701） {#response-begin-info-v2701}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `event_type` | number | 活动类型（`6100` 学习、`6400` 打工等） |
| `event_name` | string | 课程或打工事件名称 |
| `stages` | [StoryStage[]](./qqpet_get_story_process#story-stage) | 活动分阶段进展节点列表 |
| `start_time` | string | 活动开始时间戳（秒），十进制整数字符串 |
| `end_time` | string | 原定预计结束时间戳（秒，不含加速道具缩减），十进制整数字符串 |
| `deducted_seconds` | string | 使用加速道具已缩减的总秒数，十进制整数字符串 |
| `real_end_time` | string | 当前实际预计结束时间戳（秒），十进制整数字符串 |
| `school_stage` | number | 学园阶段编号 |
| `study_info` | object | 发起方用户快照（含学园阶段 `field_31`、年级 `field_32`、职业类型 `field_33`、职业等级 `field_34` 等），未返回时省略 |
| `career_info` | object | 事件快照信息，未返回时省略 |
| `field_33` | object | 协作方/对方用户快照（结构同 `study_info`，协作打工时返回被雇佣方快照），未返回时省略 |
| `event_id` | string | 本次启动的课程或打工事件 ID |
| `outdoor_version` | number | 户外功能版本 |

### response.status_info（StatusInfo） {#response-status-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 状态码：`0` 空闲、`2` 学习中、`51` 打工中、`101` 冒险中、`151` PK 中 |
| `field_2` | string | 剩余秒数，十进制整数字符串 |
| `field_3` | string | 总时长（秒），十进制整数字符串 |
| `field_4` | string | 开始时间（Unix 秒级时间戳），十进制整数字符串 |
| `field_5` | boolean | 协作打工中是否处于被雇佣角色 |
| `field_6` | [TargetUser](#response-status-info-field-6) | 协作打工另一方信息 |
| `field_7` | string | 已通过鼓励累计扣减的时长（秒），十进制整数字符串 |
| `outdoor_version` | number | 本次活动的户外版本号 |

### response.status_info.field_6（TargetUser） {#response-status-info-field-6}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 对方宠物 ID |
| `field_2` | string | 对方主人 QQ 号 |
| `field_3` | string | 对方宠物头像地址 |
| `field_4` | string | 对方主人头像地址 |
| `field_5` | string | 对方宠物名称 |
| `field_6` | string | 对方主人昵称 |

### response.pk_battle（PkBattle） {#response-pk-battle}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | [PkBattleSide](#response-pk-battle-field-1) | 参战方信息 1（如发起方/己方宠物） |
| `field_2` | [PkBattleSide](#response-pk-battle-field-1) | 参战方信息 2（如对手宠物） |
| `field_3` | [PkBattleSide](#response-pk-battle-field-1) | 参战方信息 3（如己方保镖） |
| `field_4` | [PkBattleSide](#response-pk-battle-field-1) | 参战方信息 4（如对方保镖） |
| `field_5` | number | PK 类型枚举值，具体枚举映射暂未明确 |
| `field_6` | boolean | 扩展状态标记，含义暂未明确 |

### response.pk_battle.field_1（PkBattleSide） {#response-pk-battle-field-1}

`pk_battle.field_1`～`field_4` 均使用该结构。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 主属性类型：`1` 智力、`2` 力量、`3` 魅力、`10` 综合 |
| `field_2` | number | 扩展战斗数值，含义暂未明确 |
| `field_3` | number | 扩展战斗数值，含义暂未明确 |
| `field_4` | number | 扩展战斗数值，含义暂未明确 |
| `field_5` | string | 扩展文案，含义暂未明确 |
| `field_6` | string | 扩展文案，含义暂未明确 |
| `field_7` | object | 参战宠物基础信息对象，子字段含义暂未明确 |
