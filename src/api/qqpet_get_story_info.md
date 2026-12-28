# qqpet_get_story_info

获取宠物活动详情。仅支持 `android` 账号。

读取指定任务的详细状态。`story_id` 来自活动状态或启动结果。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_story_info",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "page": 6000,
      "pet_id": "PET_ID",
      "story_id": "STORY_ID",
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
| `page` | number | 否 | 页面场景值；活动详情示例为6000，行为反应示例为1000 |
| `pet_id` | string | 否 | 宠物 ID，不能用 QQ 号代替 |
| `story_id` | string | 否 | 活动状态返回的任务 ID |
| `outdoor_version` | number | 否 | 户外功能版本；新版传 `4` |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | [StoryEntry[]](#response-field-1) | 户外活动入口列表（学习、打工、冒险等入口配置与受限状态） |
| `status_info` | [StatusInfo](#response-status-info) | 当前进行中的活动状态信息 |
| `field_3` | string | 当前进行中活动的任务 ID（`story_id`） |
| `field_4` | string | 距离下一活动阶段剩余秒数；十进制整数字符串 |
| `field_5` | [BeginInfo](#response-field-5) | 活动开场提示信息 |
| `field_6` | [UnreadStory](#response-field-6) | 未读已完成活动摘要（用于引导查看已结束活动结算） |
| `pk_battle` | [PkBattle](#response-pk-battle) | PK 双方与战斗信息 |
| `field_8` | string | 当前进行中活动的细分事件类型（`sub_event_type`）；十进制整数字符串 |
| `field_9` | string | 已完成活动展示信息字符串（非空时用于在主页展示已完成活动标识） |
| `season_red_dot` | object | 赛季红点信息（`field_1` 布尔标记、`field_2` 文案、`field_3` 数值），未返回时省略 |
| `field_100` | [GuideResp](#response-field-1-field-22) | 活动引导信息（`field_1[]` 为引导条目列表） |
| `server_version` | object | 服务端户外版本信息（`field_1` 为服务端户外版本号），未返回时省略 |

### response.field_1[]（StoryEntry） {#response-field-1}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 活动入口标题 |
| `field_2` | string | 扩展文案，含义暂未明确 |
| `field_3` | number | 活动类型：`6100` 学习、`6400` 打工、`6700` 冒险、`6900` PK |
| `field_4` | number | 入口限制状态：`0` 正常可进入，非 `0` 表示受限或维护中 |
| `field_5` | string | 入口受限提示文案（`field_4` 非 `0` 时展示） |
| `field_20` | number | 当前职业类型编号（`career_type`） |
| `field_21` | number | 当前学园阶段编号（`school_stage`） |
| `field_22` | [GuideResp](#response-field-1-field-22) | 该入口关联的引导信息 |
| `field_23` | boolean | 扩展状态标记，含义暂未明确 |
| `outdoor_version` | number | 户外功能版本号 |
| `story_v2701` | object | 新版学习/打工附加信息（含 `title`、`school_stage`、`school_grade`、`career_type`、`career_level`），未返回时省略 |

### response.field_1[].field_22（GuideResp） {#response-field-1-field-22}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object[] | 引导条目列表，子字段具体含义暂未明确 |

### response.status_info（StatusInfo） {#response-status-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 活动状态码：`0` 空闲、`2` 学习中、`51` 打工中、`101` 冒险中、`151` PK 中 |
| `field_2` | string | 活动剩余时长（秒）；十进制整数字符串 |
| `field_3` | string | 活动总时长（秒）；十进制整数字符串 |
| `field_4` | string | 活动开始时间（Unix 秒级时间戳）；十进制整数字符串 |
| `field_5` | boolean | 协作打工中是否处于被雇佣角色 |
| `field_6` | [TargetUser](#response-status-info-field-6) | 协作打工另一方宠物与主人信息 |
| `field_7` | string | 已通过鼓励累计扣减的时长（秒）；十进制整数字符串 |
| `outdoor_version` | number | 本次进行中活动的户外版本号 |

### response.status_info.field_6（TargetUser） {#response-status-info-field-6}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 对方宠物 ID |
| `field_2` | string | 对方主人 QQ 号 |
| `field_3` | string | 对方宠物头像地址 |
| `field_4` | string | 对方主人头像地址 |
| `field_5` | string | 对方宠物名称 |
| `field_6` | string | 对方主人昵称 |

### response.field_5（BeginInfo） {#response-field-5}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 活动开场提示文案 |

### response.field_6（UnreadStory） {#response-field-6}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 未读活动消息序号；十进制整数字符串 |
| `field_2` | string | 未读已完成活动的任务 ID（`story_id`） |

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
