# qqpet_update_profile

更新宠物资料。仅支持 `android` 账号。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_update_profile",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "filter": {
        "field_1": 1
      },
      "profile": {
        "pet_name": "Momo"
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
| `filter` | [Filter](#request-filter) | 否 | 要更新的资料项开关 |
| `profile` | [PetProfile](#pet-profile) | 否 | 宠物资料 |
| `field_3` | string | 否 | 扩展参数，说明待补充 |
| `field_4` | string | 否 | 扩展参数，说明待补充 |

### request.filter（Filter） {#request-filter}

| 参数 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 更新宠物名称等对应资料项时置为 `1` |
| `field_2` ~ `field_8` | number | 其他资料字段更新掩码开关（更新对应项时置为 `1`） |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `freq_limit` | object | 更新频率限制信息，服务端未下发时省略 |
| `field_3` | string | 扩展结果，说明待补充 |
| `field_4` | string | 扩展结果，说明待补充 |

<!--@include: ../../snippets/qqpet/profile.md-->
