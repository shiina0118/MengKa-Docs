# qqpet_unlock_career

解锁宠物指定职业等级。仅支持 `android` 账号。

当宠物成长属性或前置职业经验已满足解锁条件时，调用本接口解锁对应的职业或更高职业等级。职业类型与等级编号应来自 [qqpet_get_career_tree](./qqpet_get_career_tree) 的查询结果。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_unlock_career",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "career_type": 1,
      "career_level": 1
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
| `career_type` | number | 否 | 职业类型，来自 [qqpet_get_career_tree](./qqpet_get_career_tree) |
| `career_level` | number | 否 | 要解锁的职业等级，来自 [qqpet_get_career_tree](./qqpet_get_career_tree) |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `result` | number | 解锁结果码；`0` 表示成功，请结合 `message` 与重新查询的职业树确认最终状态 |
| `message` | string | 服务端返回的结果说明文案 |
| `guide` | object | 解锁后的引导信息，服务端未下发时省略 |

## 使用说明

- 解锁后如需佩戴该职业头衔，请继续调用 [qqpet_equip_career](./qqpet_equip_career)；如需直接前往该职业打工，可调用 [qqpet_get_work_events](./qqpet_get_work_events)。
- 请求超时不能确定解锁是否已生效，请先重新查询 [qqpet_get_career_tree](./qqpet_get_career_tree) 核实解锁状态。
