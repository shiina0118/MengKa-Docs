# qqpet_get_profile

获取宠物资料。仅支持 `android` 账号。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_profile",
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

此接口无需额外业务参数。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `profile` | [PetProfile](#pet-profile) | 宠物资料 |
| `field_2` | object | 扩展结果，含义暂未明确 |

<!--@include: ../../snippets/qqpet/profile.md-->
