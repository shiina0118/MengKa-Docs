# qqpet_get_settings

查询当前账号的宠物通用功能开关、自动协作与保护罩设置。仅支持 `android` 账号。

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
| `switch_info` | [object](#response-switch-info) | 宠物通用功能开关与保护罩配置对象 |

### response.switch_info {#response-switch-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | number | 扩展字段，含义暂未明确 |
| `field_3` | number | 扩展字段，含义暂未明确 |
| `field_4` | number | 扩展字段，含义暂未明确 |
| `field_5` | number | 扩展字段，含义暂未明确 |
| `field_6` | number | 扩展字段，含义暂未明确 |
| `field_7` | number | 扩展字段，含义暂未明确 |
| `field_31` | number | 扩展字段，含义暂未明确 |
| `field_32` | number | 扩展字段，含义暂未明确 |
| `field_33` | number | 扩展字段，含义暂未明确 |
| `field_34` | number | 扩展字段，含义暂未明确 |
| `field_35` | number | 扩展字段，含义暂未明确 |
| `field_41` | number | 扩展字段，含义暂未明确 |
| `field_50` | number | 扩展字段，含义暂未明确 |
| `field_51` | number | 扩展字段，含义暂未明确 |
| `field_52` | number | 扩展字段，含义暂未明确 |
| `field_60` | number | 扩展字段，含义暂未明确 |
| `field_70` | number | 扩展字段，含义暂未明确 |
