# qqpet_get_growth_album_detail

查询指定成长图鉴相册内的收集卡分组、数量与卡片详情。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_growth_album_detail",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "album_id": "ALBUM_ID",
      "pass_through": ""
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
| `pet_id` | string | 否 | 宠物 ID，由 `qqpet_get_user_pet` 等接口返回，不能用 QQ 号代替 |
| `album_id` | string | 否 | 成长图鉴相册 ID，取自 `qqpet_get_growth_albums` 返回结果 |
| `pass_through` | string | 否 | 透传上下文字符串，常规查询可省略 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `tab` | number | 成长图鉴分类标签枚举值（学习或打工） |
| `album_id` | string | 成长图鉴相册 ID，取自 `qqpet_get_growth_albums` 返回结果 |
| `title` | string | 相册标题 |
| `collected_count` | number | 当前已收集卡片数量 |
| `total_count` | number | 总数量 |
| `featured_card` | [object](#response-featured-card) | 相册封面或代表收集卡信息 |
| `card_groups` | [object[]](#response-card-groups) | 收集卡分组与卡片列表 |
| `desc` | string | 描述说明文案 |
| `guide` | [object](#response-guide) | 新手或阶段引导信息，未下发时省略 |

### response.featured_card {#response-featured-card}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | number | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | boolean | 扩展字段，含义暂未明确 |
| `field_6` | number | 扩展字段，含义暂未明确 |
| `field_7` | boolean | 扩展字段，含义暂未明确 |
| `field_8` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_9` | string | 扩展字段，含义暂未明确 |
| `field_10` | string | 扩展字段，含义暂未明确 |
| `field_11` | string | 扩展字段，含义暂未明确 |
| `field_12` | string | 扩展字段，含义暂未明确 |
| `field_13` | string | 扩展字段，含义暂未明确 |
| `field_14` | boolean | 扩展字段，含义暂未明确 |
| `field_15` | string | 扩展字段，含义暂未明确 |
| `field_16` | string | 扩展字段，含义暂未明确 |
| `field_17` | string | 扩展字段，含义暂未明确 |
| `field_18` | string | 扩展字段，含义暂未明确 |

### response.card_groups[] {#response-card-groups}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |
| `field_3` | boolean | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | object[] | 扩展字段，含义暂未明确 |
| `field_6` | number | 扩展字段，含义暂未明确 |
| `field_7` | number | 扩展字段，含义暂未明确 |
| `field_8` | number | 扩展字段，含义暂未明确 |
| `field_9` | string | 扩展字段，含义暂未明确 |

### response.guide {#response-guide}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object[] | 扩展字段，含义暂未明确 |
