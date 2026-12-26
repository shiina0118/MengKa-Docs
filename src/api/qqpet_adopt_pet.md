# qqpet_adopt_pet

领养宠物。仅支持 `android` 账号。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_adopt_pet",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet": {
        "field_1": "123",
        "profile": {
          "pet_name": "Momo"
        }
      },
      "field_2": 1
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
| `pet` | [Pet](#pet) | 否 | 宠物信息 |
| `field_2` | number | 否 | 扩展参数，说明待补充 |
| `field_3` | string | 否 | 扩展参数，含义暂未明确 |
| `field_50` | string | 否 | 扩展参数，含义暂未明确 |
| `field_99` | number | 否 | 扩展参数，说明待补充 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `pet` | [Pet](#pet) | 宠物信息 |

<!--@include: ../../snippets/qqpet/pet.md-->

<!--@include: ../../snippets/qqpet/profile.md-->

<!--@include: ../../snippets/qqpet/accessory.md-->

<!--@include: ../../snippets/qqpet/model.md-->
