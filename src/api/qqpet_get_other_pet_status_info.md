# qqpet_get_other_pet_status_info

获取其他宠物状态。仅支持 `android` 账号。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_other_pet_status_info",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "friend_pet_id": "FRIEND_PET_ID",
      "friend_uin": "123456789",
      "pet_id": "PET_ID",
      "field_4": 0,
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
| `friend_pet_id` | string | 否 | 业务参数 |
| `friend_uin` | string | 否 | 好友 QQ 号 |
| `pet_id` | string | 否 | 宠物 ID |
| `field_4` | number | 否 | 扩展参数，说明待补充 |
| `outdoor_version` | number | 否 | 户外功能版本；当前传 `2` 或 `4` |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 扩展结果，含义暂未明确 |
| `field_2` | object | 扩展结果，含义暂未明确 |
| `field_3` | string | 扩展结果，说明待补充 |
