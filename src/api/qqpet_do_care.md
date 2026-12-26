# qqpet_do_care

执行宠物一键照料。同时适用于照料**自己的宠物**（“一键护理”）与照料**好友的宠物**（好友宠物页“照顾一下”）。仅支持 `android` 账号。

执行会消耗照料用品或余额。预计消耗与经验必须按当前配置计算，服务端结果为准，不能用示例数量作为实际报价。

## 调用流程

1. 获取目标宠物的 `pet_id`：照料自己宠物时通过 [qqpet_get_user_pet](./qqpet_get_user_pet.md) 获取，照料好友宠物时通过 [qqpet_get_other_user_pet](./qqpet_get_other_user_pet.md) 获取。
2. 调用 [qqpet_get_care_config](./qqpet_get_care_config.md)（传入对应 `pet_id` 和 `version: 4`）读取当前照料配置，并结合目标宠物当前状态计算预计消耗与经验增量。
3. 调用本接口，将目标宠物的 `pet_id`、预计消耗与经验传入 `request`。照料好友宠物时只需将 `pet_id` 设为好友的宠物 ID，无需额外参数。
4. 检查 `response.result`；道具不足（`result === 3`）时可查看 `response.care_info` 中的缺口数量，或调用 [qqpet_get_care_supply_info](./qqpet_get_care_supply_info.md) 查询补给信息。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_do_care",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "expect_biscuit_cost": 1,
      "expect_exp_gain": 1,
      "show_card": true,
      "version": 4,
      "expect_soap_cost": 1,
      "field_7": false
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
| `pet_id` | string | 否 | 目标宠物 ID（照料自己或好友宠物均传对应 `pet_id`，不能用 QQ 号代替） |
| `expect_biscuit_cost` | number | 否 | 预期食物（饼干）消耗量，从照料配置计算 |
| `expect_exp_gain` | number | 否 | 预期经验增量，从照料配置计算 |
| `show_card` | boolean | 否 | 是否弹出/展示照料说明卡片 |
| `version` | number | 否 | 操作版本；当前一键照料（含好友“照顾一下”）使用 `4` |
| `expect_soap_cost` | number | 否 | 预期洗护用品（香皂）消耗量，从照料配置计算 |
| `field_7` | boolean | 否 | 道具不足时是否确认使用金币补购并继续照料；常规一键照料传 `false` |
| `field_8` | boolean | 否 | 扩展开关参数，常规一键照料可省略 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `result` | number | 操作结果码，见下表；请求成功不代表业务一定成功，请检查本字段 |
| `care_info` | [CareInfo](#response-care-info) | 本次照料结果（道具不足时返回缺口数量） |

结果码说明：

| `result` | 含义 |
| --- | --- |
| `1` | 照料成功 |
| `2` | 宠物当前状态良好，无需照料 |
| `3` | 照料道具不足（可在 `care_info` 查看饼干与香皂缺口） |
| `4` | 预期消耗或预期经验与服务端当前状态不匹配，请重新获取宠物状态与照料配置 |
| `5` | 金币不足 |

### response.care_info（CareInfo） {#response-care-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 道具不足时缺少的食物（饼干）数量 |
| `field_2` | number | 道具不足时缺少的洗护用品（香皂）数量 |
