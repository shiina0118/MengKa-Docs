# qqpet_get_numeric_metrics

获取宠物数值指标。仅支持 `android` 账号。

按 `msg_types` 请求一个或多个指标类型。每个返回项除了保留原始 Base64 `payload` 外，已确认结构的指标类型还会同步返回对应的结构化字段（如 `level`、`coin`、`sickness`、`coin_bag`、`equipped_career`、`shield` 等）；单项结构化解析失败时仅记录对应的 `*_decode_error` 字段，不影响其他指标项返回。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_numeric_metrics",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "msg_types": [
        3,
        5,
        9,
        14,
        15
      ]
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
| `msg_types` | number[] | 否 | 需要查询的指标类型列表，取值见下表 |

常用指标类型与结构化字段对照：

| `msg_type` | 结构化字段 | 含义 |
| --- | --- | --- |
| `3` | `level` | 等级、当前经验、升级经验与等级红点信息 |
| `4` | `medals` | 佩戴勋章列表 |
| `5` | `coin` | 金币余额 |
| `8` | `setting` | 雇佣与 PK 权限等宠物设置 |
| `9` | `sickness` | 生病状态、康复倒计时与健康提示 |
| `10` | `photo_refresh` | 头像刷新标记与签名 |
| `11` | `school_unlock` | 学园入口解锁状态 |
| `13` | `punishment` | 处罚或封禁状态信息 |
| `14` | `coin_bag` | 福袋 ID、到期时间与领取状态 |
| `15` | `equipped_career` | 当前佩戴的职业头衔与图标 |
| `16` | `bgm` | 家园场景背景音效开关与曲目资源配置 |
| `17` | `daily_share` | 每日分享入口展示状态与红点信息 |
| `19` | `shield` | 保护罩等级与生效对象列表 |
| `20` | `rebirth` | 重生/迁移阶段状态 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `items` | [Item[]](#response-items) | 指标条目列表 |
| `field_2` | string | 扩展数据，说明待补充；十进制整数字符串 |
| `field_3` | string | 扩展数据，说明待补充；十进制整数字符串 |

### response.items[]（Item） {#response-items}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `msg_type` | number | 指标类型编号 |
| `payload` | string | 该指标类型对应的原始数据，标准 Base64 字符串 |
| `level` | [LevelMetric](#level-metric) | 仅 `msg_type = 3` 且解析成功时返回 |
| `medals` | [MedalsMetric](#medals-metric) | 仅 `msg_type = 4` 且解析成功时返回 |
| `coin` | [CoinMetric](#coin-metric) | 仅 `msg_type = 5` 且解析成功时返回 |
| `setting` | [SettingMetric](#setting-metric) | 仅 `msg_type = 8` 且解析成功时返回 |
| `sickness` | [SicknessMetric](#sickness-metric) | 仅 `msg_type = 9` 且解析成功时返回 |
| `photo_refresh` | [PhotoRefreshMetric](#photo-refresh-metric) | 仅 `msg_type = 10` 且解析成功时返回 |
| `school_unlock` | [SchoolUnlockMetric](#school-unlock-metric) | 仅 `msg_type = 11` 且解析成功时返回 |
| `punishment` | [PunishmentMetric](#punishment-metric) | 仅 `msg_type = 13` 且解析成功时返回 |
| `coin_bag` | [CoinBag](./qqpet_get_coin_bag_detail.md#coin-bag) | 仅 `msg_type = 14` 且解析成功时返回，包含福袋 ID、过期时间和领取状态 |
| `equipped_career` | [EquippedCareerMetric](#equipped-career-metric) | 仅 `msg_type = 15` 且解析成功时返回 |
| `bgm` | [BgmMetric](#bgm-metric) | 仅 `msg_type = 16` 且解析成功时返回 |
| `daily_share` | [DailyShareMetric](#daily-share-metric) | 仅 `msg_type = 17` 且解析成功时返回 |
| `shield` | [ShieldMetric](#shield-metric) | 仅 `msg_type = 19` 且解析成功时返回 |
| `rebirth` | [RebirthMetric](#rebirth-metric) | 仅 `msg_type = 20` 且解析成功时返回 |
| `*_decode_error` | string | 仅当对应类型的结构化字段解析失败时返回（如 `coin_bag_decode_error`）；原始 `payload` 与其他指标仍正常返回 |

### 等级指标（LevelMetric） {#level-metric}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `level` | number | 当前等级 |
| `exp` | number | 当前等级已获经验 |
| `next_level_exp` | number | 升至下一级所需经验 |
| `progress` | number | 当前等级进度比例 |
| `total_exp` | string | 累计总经验，十进制整数字符串 |
| `daily_exp` | number | 今日已获经验 |
| `extra_info` | object | 附加提示信息（含 `show_red_dot`、`text`），未返回时省略 |

### 佩戴勋章指标（MedalsMetric） {#medals-metric}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `items` | object[] | 勋章列表（每项含 `medal_id`、`name`、`icon`、`category`、`desc`、`level` 等） |

### 金币指标（CoinMetric） {#coin-metric}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `balance` | string | 当前金币余额，十进制整数字符串 |

### 设置指标（SettingMetric） {#setting-metric}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `accept_all_employ` | number | 是否允许所有好友雇佣（`1` 为开启） |
| `accept_all_pk` | number | 是否允许 PK（`1` 为开启） |
| `accept_stranger_pk` | number | 是否允许陌生人 PK（`1` 为开启） |
| `field_*` | number | 其他保留设置开关值 |

### 生病状态指标（SicknessMetric） {#sickness-metric}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `sickness_info` | [SicknessInfo](#sickness-info) | 生病与治疗康复信息，健康或未下发时可能省略，需同时判断 `sickness_type !== 0` |
| `guest_health_ring_msg` | string | 访客视角健康环提示文案 |

### 生病详情（SicknessInfo） {#sickness-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `recover_countdown` | number | 剩余康复倒计时（秒） |
| `latest_recover_time` | string | 预计康复完成时间（Unix 秒级时间戳），十进制整数字符串 |
| `sickness_type` | number | 疾病类型；`0` 表示健康无疾病 |
| `medicine_id` | string | 已服用的药品 ID；非空表示正在治疗康复中 |
| `reason` | string | 生病原因说明文案 |
| `recover_behavior` | object | 康复动作表现信息，未返回时省略 |
| `sick_time` | string | 生病发生时间，十进制整数字符串 |

### 头像刷新指标（PhotoRefreshMetric） {#photo-refresh-metric}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `flag` | number | 刷新标记（`1` 表示需要刷新头像） |
| `avatar_sign` | string | 头像签名字符串 |

### 学园入口解锁指标（SchoolUnlockMetric） {#school-unlock-metric}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `long_press_unlocked` | boolean | 长按入口是否已解锁 |
| `main_page_unlocked` | boolean | 首页学园入口是否已解锁 |

### 处罚状态指标（PunishmentMetric） {#punishment-metric}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展数据，十进制整数字符串 |
| `field_2` | boolean | 扩展数据，含义暂未明确 |
| `legacy_blocked` | boolean | 是否处于限制状态 |
| `legacy_msg` | string | 限制提示文案 |
| `items` | object[] | 分主体处罚明细列表（含 `subject`、`blocked`、`msg` 等） |

### 当前装备职业指标（EquippedCareerMetric） {#equipped-career-metric}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `name` | string | 当前装备的职业头衔名称 |
| `jump_url` | string | 职业跳转地址 |
| `icon` | string | 职业图标地址 |

### 背景音效指标（BgmMetric） {#bgm-metric}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `configs` | object[] | 场景音效分类与音频资源列表 |
| `scene_audio_switch` | boolean | 是否开启家园场景音效 |

### 每日分享指标（DailyShareMetric） {#daily-share-metric}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `show_entry` | boolean | 是否展示每日分享入口 |
| `red_dot` | object | 每日分享红点与提示文案信息，未下发时省略 |

### 保护罩指标（ShieldMetric） {#shield-metric}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `items` | object[] | 保护罩列表（每项含 `subject` 及 `shield.level`） |

### 重生迁移指标（RebirthMetric） {#rebirth-metric}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `stage` | number | 重生迁移阶段值 |
| `field_2`、`field_3` | number | 扩展数据，含义暂未明确 |
| `tip` | string | 阶段提示文案 |
| `field_5` | string | 扩展数据，十进制整数字符串 |
| `field_6` | boolean | 扩展数据，含义暂未明确 |

## 获取福袋 ID {#coin-bag}

调用本接口时使用以下业务参数。自己的福袋填写自己的宠物 ID；好友福袋填写好友的宠物 ID。

```json
{
  "pet_id": "TARGET_PET_ID",
  "msg_types": [14]
}
```

从 `response.items` 中找到 `msg_type = 14` 的项，读取 `coin_bag.coinbag_id`，再调用 [查询福袋详情](./qqpet_get_coin_bag_detail.md) 或 [领取福袋金币](./qqpet_snatch_coin_bag.md)。不要将 Base64 `payload` 当作福袋 ID。

没有返回类型 `14` 的项、`coinbag_id` 为空、`status = 4` 或 `end_ts` 已到期时，本次没有可用福袋；`opened_by_me = true` 或 `status = 3` 表示已领取或已收走。最终是否可领取以服务端结果为准。
