# qqpet_get_growth_albums

按标签查询学习或打工成长图鉴相册分组与收集进度。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_growth_albums",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID",
      "tab": 1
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
| `tab` | number | 否 | 成长图鉴分类标签枚举值：`1` 学习、`2` 职业（打工）、`3` 活动 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `sections` | [object[]](#response-sections) | 成长图鉴相册分组与收集进度列表 |
| `guide` | [object](#response-guide) | 新手或阶段引导信息，未下发时省略 |

### response.sections[] {#response-sections}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 分组标题名称 |
| `field_2` | number | 分组排序/类型编号 |
| `field_3` | [AlbumCard[]](#response-album-card) | 该分组下的成长图鉴相册卡片列表 |
| `field_6` | [CollectionCard](./qqpet_get_growth_album_detail#response-featured-card) | 该分组的代表/特别收集卡信息，未下发时省略 |

### response.sections[].field_3[]（AlbumCard） {#response-album-card}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 相册 ID（`album_id`），查询 [qqpet_get_growth_album_detail](./qqpet_get_growth_album_detail) 时传入 `request.album_id` |
| `field_2` | string | 相册标题名称 |
| `field_3` | string | 相册封面图片地址 |
| `field_4` | boolean | 该相册是否已解锁 |
| `field_5` | string | 未解锁时的提示文案 |
| `field_6` | number | 当前已收集卡片数量 |
| `field_7` | number | 该相册卡片总数 |

### response.guide {#response-guide}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object[] | 扩展字段，含义暂未明确 |
