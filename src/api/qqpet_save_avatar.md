# qqpet_save_avatar

保存宠物头像。仅支持 `android` 账号。

先查询当前宠物，保留装扮和模型的完整对象后保存。下例保存当前外观；修改外观时，应使用账号已拥有的装扮数据。

## 调用


1. 查询当前宠物：

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_user_pet",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "example-pet-id"
    }
  }
}
```

2. 从响应 `data.response.pet` 取出 `field_2`（装扮列表）和 `field_3`（模型信息），原样填入 `request.field_1` 和 `request.field_2` 后保存：

```json
{
  "type": "action",
  "id": "2",
  "action": "qqpet_save_avatar",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "field_1": [],
      "field_2": {}
    }
  }
}
```

`field_2` 不是数组或 `field_3` 缺失时，说明宠物装扮或模型信息不完整，不应继续保存。


## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 在线 Bot QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc` |
| `request` | [Request](#request) | 是 | 本次操作的参数 |

### request（Request） {#request}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | [PetAccessory[]](#pet-accessory) | 是 | 装扮列表，来自 `qqpet_get_user_pet` 的 `response.pet.field_2` |
| `field_2` | [PetModel](#pet-model) | 是 | 模型信息，来自同次查询的 `response.pet.field_3` |
| `field_3` | object | 否 | 毛色预设项，常规保存可省略 |
| `field_4` | string[] | 否 | 扩展项，十进制整数字符串数组 |
| `field_5` | string | 否 | 扩展项，十进制整数字符串 |
| `field_99` | number | 否 | 扩展参数，常规保存可省略 |

较长的 ID 或序号请使用字符串，避免 JavaScript 数字精度丢失。不要将整个 `pet` 对象直接作为 `request`。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `pet` | object | 保存后的宠物完整信息，未返回时省略 |
| `auth_result` | object | 装扮鉴权结果信息，未返回时省略 |
| `field_100` | boolean | 扩展状态标记 |
| `toast_window` | object | 提示弹窗信息，未返回时省略 |

<!--@include: ../../snippets/qqpet/accessory.md-->

<!--@include: ../../snippets/qqpet/model.md-->
