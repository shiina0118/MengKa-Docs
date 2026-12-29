# 查询 QQ 达人信息与补登卡

`qqdaren_get_info`：查询当前 Bot 的 QQ 连续登录达人天数、断签区间、今日是否已领取补登卡，以及补登卡列表与操作序号。仅支持 `android` 账号。

本接口只查询，不领取也不消耗补登卡。上报任务时长领取补登卡使用 [qqdaren_report_task](./qqdaren_report_task)，使用补登卡补登断签使用 [qqdaren_use_card](./qqdaren_use_card)。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqdaren_get_info",
  "params": {
    "self_id": 123456789,
    "platform": "android"
  }
}
```

## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 在线 Bot QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc`（仅 `android` 账号可执行） |
| `card_index` | number | 否 | 补登卡列表分页起始索引，默认 `0` |
| `card_num` | number | 否 | 单次拉取补登卡数量，默认 `60`，取值范围 `1`～`200` |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | QQ 达人信息与补登卡列表 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `daren_threshold_days` | number | 成为 QQ 达人所需连续登录天数（通常为 `30`） |
| `login_days` | number | 当前连续登录天数 |
| `is_daren` | boolean | 当前是否已达到 QQ 达人门槛 |
| `sequence` | number | 补登卡操作序号；调用 [qqdaren_use_card](./qqdaren_use_card) 时需原样回传 |
| `is_broken` | boolean | 当前是否存在可补登的登录中断 |
| `broken_days` | number | 当前断签天数（未断签时为 `0`） |
| `available_cards` | number | 当前可用（未过期且未使用）的补登卡数量 |
| `has_got_card_today` | boolean | 今日（UTC+8）是否已领取补登卡 |
| `basic_infos` | [BasicInfo[]](#basic-info) | 基础达人天数条目列表 |
| `login_info` | [LoginDateInfo](#login-date-info) | 详细连续登录与断签日期信息；服务端未返回时省略 |
| `cards` | [LoginCard[]](#login-card) | 补登卡列表；无卡时为 `[]` |
| `raw_data` | object | 服务端返回的原始业务 JSON 对象 |

### 基础条目（BasicInfo） {#basic-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `uin` | number | QQ 号 |
| `login_days` | number | 连续登录天数 |

### 日期对象（DarenDate） {#daren-date}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `year` | number | 年 |
| `month` | number | 月（`1`～`12`） |
| `day` | number | 日（`1`～`31`） |

### 登录详情（LoginDateInfo） {#login-date-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `login_days` | number | 当前连续登录天数 |
| `login_start_date` | [DarenDate](#daren-date) | 本轮连续登录起始日期；未返回时省略 |
| `gap_start_date` | [DarenDate](#daren-date) | 断签起始日期；未断签时省略 |
| `gap_end_date` | [DarenDate](#daren-date) | 断签结束日期；未断签时省略 |
| `next_level_date` | [DarenDate](#daren-date) | 预计达成下一里程碑的日期；未返回时省略 |
| `now_thousandth` | number | 当前超越全国用户比例（千分位整数，如 `815` 表示 `81.5%`） |
| `next_thousandth` | number | 下一里程碑超越比例（千分位整数） |
| `next_level_days` | number | 距下一里程碑还需连续登录天数 |
| `is_broken` | boolean | 是否存在断签 |
| `broken_days` | number | 断签天数 |

### 补登卡（LoginCard） {#login-card}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `card_id` | number | 补登卡 ID，可在 [qqdaren_use_card](./qqdaren_use_card) 中指定使用 |
| `type` | number | 补登卡来源类型（`1` 普通、`2` 小游戏/小程序、`3` 其他） |
| `smallroute_game_id` | number | 来源小游戏 ID；仅部分 `type=2` 卡片返回 |
| `out_of_date` | boolean | 是否已过期 |
| `is_used` | boolean | 是否已使用 |
| `available` | boolean | 当前是否可用（未过期且未使用） |
| `start_date` | [DarenDate](#daren-date) | 获得日期；未返回时省略 |
| `end_date` | [DarenDate](#daren-date) | 有效期截止日期；未返回时省略 |

## 调用建议与错误处理

1. 先调用本接口检查 `has_got_card_today`、`available_cards`、`is_broken` 与 `sequence`。
2. 如需补登断签，请保存本次返回的 `sequence`（以及可选的可用 `card_id`）传给 [qqdaren_use_card](./qqdaren_use_card)。

账号离线、非 `android` 平台账号、`self_id` 或 `platform` 不匹配、参数非法或服务端返回错误码时，调用会报错。
