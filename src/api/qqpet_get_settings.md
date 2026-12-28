# qqpet_get_settings

查询当前账号的宠物展示位置、消息通知、互动权限及昼夜模式等功能开关设置。仅支持 `android` 账号。

修改指定开关请使用 [qqpet_update_settings](./qqpet_update_settings)。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_settings",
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
| `platform` | string | 是 | 账号平台：`android` / `pc` |
| `request` | object | 否 | 本接口无需业务参数，可省略或传 `{}` |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `switch_info` | [object](#response-switch-info) | 宠物功能开关配置对象 |

### response.switch_info {#response-switch-info}

除 `field_70` 为昼夜模式枚举外，其余已确认开关字段取值均为 `0`（关闭）或 `1`（开启）。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 主页导航栏展示开关：`0` 关闭、`1` 开启 |
| `field_2` | number | 聊天窗口展示开关：`0` 关闭、`1` 开启 |
| `field_3` | number | 消息通知总开关：`0` 关闭、`1` 开启 |
| `field_4` | number | 宠物用户推荐开关：`0` 关闭、`1` 开启（开启后展示推荐，也可被其他用户添加） |
| `field_5` | number | 拍一拍/戳一戳消息推送开关：`0` 关闭、`1` 开启 |
| `field_6` | number | 扩展字段，含义暂未明确 |
| `field_7` | number | 将宠物托管至宠物之家开关：`0` 关闭、`1` 开启（开启 `field_1` 或 `field_2` 时会自动关闭） |
| `field_31` | number | 状态通知开关：`0` 关闭、`1` 开启（接收宠物出门、生病等状态消息） |
| `field_32` | number | 互动通知开关：`0` 关闭、`1` 开启（接收宠友喂食、踩踩等互动消息） |
| `field_33` | number | 接收陌生人消息开关：`0` 关闭、`1` 开启 |
| `field_34` | number | 通知合并开关：`0` 关闭、`1` 开启（开启后按一定时间间隔智能合并推送通知） |
| `field_35` | number | 活动通知开关：`0` 关闭、`1` 开启 |
| `field_41` | number | 地理位置开关：`0` 关闭、`1` 开启（用于附近等地理位置相关功能） |
| `field_50` | number | 被好友雇佣打工开关：`0` 关闭、`1` 开启（关闭后不可被好友雇佣） |
| `field_51` | number | 参与 PK 总开关：`0` 关闭、`1` 开启 |
| `field_52` | number | 参与陌生人 PK 开关：`0` 关闭、`1` 开启（关闭后仅好友可与你 PK） |
| `field_60` | number | 扩展字段，含义暂未明确 |
| `field_70` | number | 昼夜模式：`0` 跟随 QQ 通用设置、`1` 日间模式、`2` 夜间模式、`3` 跟随现实时间（6:00~18:00 为日间，其余时段为夜间） |
