# qqpet_update_settings

按过滤掩码更新宠物的指定功能开关及昼夜模式等设置。仅支持 `android` 账号。

## 调用流程

1. 先调用 [qqpet_get_settings](./qqpet_get_settings) 查看当前各项开关值 `response.switch_info`。
2. 调用本接口时，将需要修改的开关字段在 `request.filter` 中设为 `1`，并在 `request.switch_info` 中填入目标值（`request.filter` 中为 `0` 或未传的字段不会被覆盖）。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_update_settings",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "filter": {
        "field_1": 1
      },
      "switch_info": {
        "field_1": 1
      }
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
| `filter` | [object](#request-filter) | 否 | 开关更新掩码对象；需修改某项时将对应字段设为 `1`，未修改项保持 `0` 或省略 |
| `switch_info` | [object](#request-switch-info) | 否 | 宠物功能开关配置对象 |

### request.filter {#request-filter}

各项字段名与 `switch_info` 一一对应，取值 `1` 表示本次更新该项、`0` 表示保持原值不变。

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | number | 否 | 是否更新主页导航栏展示开关：`0` 不更新、`1` 更新 |
| `field_2` | number | 否 | 是否更新聊天窗口展示开关：`0` 不更新、`1` 更新 |
| `field_3` | number | 否 | 是否更新消息通知总开关：`0` 不更新、`1` 更新 |
| `field_4` | number | 否 | 是否更新宠物用户推荐开关：`0` 不更新、`1` 更新 |
| `field_5` | number | 否 | 是否更新拍一拍/戳一戳消息推送开关：`0` 不更新、`1` 更新 |
| `field_6` | number | 否 | 扩展字段（对应 `switch_info.field_6`），含义暂未明确 |
| `field_7` | number | 否 | 是否更新宠物托管至宠物之家开关：`0` 不更新、`1` 更新 |
| `field_31` | number | 否 | 是否更新状态通知开关：`0` 不更新、`1` 更新 |
| `field_32` | number | 否 | 是否更新互动通知开关：`0` 不更新、`1` 更新 |
| `field_33` | number | 否 | 是否更新接收陌生人消息开关：`0` 不更新、`1` 更新 |
| `field_34` | number | 否 | 是否更新通知合并开关：`0` 不更新、`1` 更新 |
| `field_35` | number | 否 | 是否更新活动通知开关：`0` 不更新、`1` 更新 |
| `field_41` | number | 否 | 是否更新地理位置开关：`0` 不更新、`1` 更新 |
| `field_50` | number | 否 | 是否更新被好友雇佣打工开关：`0` 不更新、`1` 更新 |
| `field_51` | number | 否 | 是否更新参与 PK 总开关：`0` 不更新、`1` 更新 |
| `field_52` | number | 否 | 是否更新参与陌生人 PK 开关：`0` 不更新、`1` 更新 |
| `field_60` | number | 否 | 扩展字段（对应 `switch_info.field_60`），含义暂未明确 |
| `field_70` | number | 否 | 是否更新昼夜模式：`0` 不更新、`1` 更新 |

### request.switch_info {#request-switch-info}

除 `field_70` 为昼夜模式枚举外，其余已确认开关字段取值均为 `0`（关闭）或 `1`（开启）。

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | number | 否 | 主页导航栏展示开关：`0` 关闭、`1` 开启 |
| `field_2` | number | 否 | 聊天窗口展示开关：`0` 关闭、`1` 开启 |
| `field_3` | number | 否 | 消息通知总开关：`0` 关闭、`1` 开启 |
| `field_4` | number | 否 | 宠物用户推荐开关：`0` 关闭、`1` 开启（开启后展示推荐，也可被其他用户添加） |
| `field_5` | number | 否 | 拍一拍/戳一戳消息推送开关：`0` 关闭、`1` 开启 |
| `field_6` | number | 否 | 扩展字段，含义暂未明确 |
| `field_7` | number | 否 | 将宠物托管至宠物之家开关：`0` 关闭、`1` 开启（开启 `field_1` 或 `field_2` 时会自动关闭） |
| `field_31` | number | 否 | 状态通知开关：`0` 关闭、`1` 开启（接收宠物出门、生病等状态消息） |
| `field_32` | number | 否 | 互动通知开关：`0` 关闭、`1` 开启（接收宠友喂食、踩踩等互动消息） |
| `field_33` | number | 否 | 接收陌生人消息开关：`0` 关闭、`1` 开启 |
| `field_34` | number | 否 | 通知合并开关：`0` 关闭、`1` 开启（开启后按一定时间间隔智能合并推送通知） |
| `field_35` | number | 否 | 活动通知开关：`0` 关闭、`1` 开启 |
| `field_41` | number | 否 | 地理位置开关：`0` 关闭、`1` 开启（用于附近等地理位置相关功能） |
| `field_50` | number | 否 | 被好友雇佣打工开关：`0` 关闭、`1` 开启（关闭后不可被好友雇佣） |
| `field_51` | number | 否 | 参与 PK 总开关：`0` 关闭、`1` 开启 |
| `field_52` | number | 否 | 参与陌生人 PK 开关：`0` 关闭、`1` 开启（关闭后仅好友可与你 PK） |
| `field_60` | number | 否 | 扩展字段，含义暂未明确 |
| `field_70` | number | 否 | 昼夜模式：`0` 跟随 QQ 通用设置、`1` 日间模式、`2` 夜间模式、`3` 跟随现实时间（6:00~18:00 为日间，其余时段为夜间） |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `switch_info` | [object](#response-switch-info) | 更新后的宠物功能开关配置对象 |

### response.switch_info {#response-switch-info}

字段结构与取值含义同 [request.switch_info](#request-switch-info)（及 [qqpet_get_settings](./qqpet_get_settings#response-switch-info)）。
