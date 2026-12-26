# qqpet_update_settings

按过滤掩码更新宠物的指定功能开关或保护罩状态。仅支持 `android` 账号。

## 调用流程

1. 先调用 [qqpet_get_settings](./qqpet_get_settings) 查看当前各项开关值 `response.switch_info`。
2. 调用本接口时，将需要修改的开关字段在 `request.filter` 中设为 `1`，并在 `request.switch_info` 中填入目标开关值（未列入 `filter` 掩码的开关不会被覆盖）。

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
| `filter` | [object](#request-filter) | 否 | 开关更新掩码对象；需修改某项开关时将对应位设为 `1`，未修改项保持 `0` |
| `switch_info` | [object](#request-switch-info) | 否 | 宠物通用功能开关与保护罩配置对象 |

### request.filter {#request-filter}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | number | 否 | 扩展字段，含义暂未明确 |
| `field_2` | number | 否 | 扩展字段，含义暂未明确 |
| `field_3` | number | 否 | 扩展字段，含义暂未明确 |
| `field_4` | number | 否 | 扩展字段，含义暂未明确 |
| `field_5` | number | 否 | 扩展字段，含义暂未明确 |
| `field_6` | number | 否 | 扩展字段，含义暂未明确 |
| `field_7` | number | 否 | 扩展字段，含义暂未明确 |
| `field_31` | number | 否 | 扩展字段，含义暂未明确 |
| `field_32` | number | 否 | 扩展字段，含义暂未明确 |
| `field_33` | number | 否 | 扩展字段，含义暂未明确 |
| `field_34` | number | 否 | 扩展字段，含义暂未明确 |
| `field_35` | number | 否 | 扩展字段，含义暂未明确 |
| `field_41` | number | 否 | 扩展字段，含义暂未明确 |
| `field_50` | number | 否 | 扩展字段，含义暂未明确 |
| `field_51` | number | 否 | 扩展字段，含义暂未明确 |
| `field_52` | number | 否 | 扩展字段，含义暂未明确 |
| `field_60` | number | 否 | 扩展字段，含义暂未明确 |
| `field_70` | number | 否 | 扩展字段，含义暂未明确 |

### request.switch_info {#request-switch-info}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | number | 否 | 扩展字段，含义暂未明确 |
| `field_2` | number | 否 | 扩展字段，含义暂未明确 |
| `field_3` | number | 否 | 扩展字段，含义暂未明确 |
| `field_4` | number | 否 | 扩展字段，含义暂未明确 |
| `field_5` | number | 否 | 扩展字段，含义暂未明确 |
| `field_6` | number | 否 | 扩展字段，含义暂未明确 |
| `field_7` | number | 否 | 扩展字段，含义暂未明确 |
| `field_31` | number | 否 | 扩展字段，含义暂未明确 |
| `field_32` | number | 否 | 扩展字段，含义暂未明确 |
| `field_33` | number | 否 | 扩展字段，含义暂未明确 |
| `field_34` | number | 否 | 扩展字段，含义暂未明确 |
| `field_35` | number | 否 | 扩展字段，含义暂未明确 |
| `field_41` | number | 否 | 扩展字段，含义暂未明确 |
| `field_50` | number | 否 | 扩展字段，含义暂未明确 |
| `field_51` | number | 否 | 扩展字段，含义暂未明确 |
| `field_52` | number | 否 | 扩展字段，含义暂未明确 |
| `field_60` | number | 否 | 扩展字段，含义暂未明确 |
| `field_70` | number | 否 | 扩展字段，含义暂未明确 |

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
