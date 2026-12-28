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
| `tab` | number | 成长图鉴分类标签枚举值：`1` 学习、`2` 职业（打工）、`3` 活动 |
| `album_id` | string | 成长图鉴相册 ID，取自 `qqpet_get_growth_albums` 返回结果 |
| `title` | string | 相册标题 |
| `collected_count` | number | 当前已收集卡片数量 |
| `total_count` | number | 总数量 |
| `featured_card` | [object](#response-featured-card) | 相册封面或代表收集卡信息 |
| `card_groups` | [object[]](#response-card-groups) | 收集卡分组与卡片列表 |
| `desc` | string | 描述说明文案 |
| `guide` | [object](#response-guide) | 新手或阶段引导信息，未下发时省略 |

### response.featured_card（CollectionCard） {#response-featured-card}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 收集卡 ID |
| `field_2` | number | 卡片类型枚举值（如 `1` 常规/课程卡、`2` 毕业卡展示“毕业于”日期、`3` 含底部叠加文案） |
| `field_3` | string | 卡片名称 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | boolean | 是否已收集获得 |
| `field_6` | number | 卡片品质枚举值（如 `1`~`3` 或 `1101`~`1105` 等档位） |
| `field_7` | boolean | 是否具备高品级优先展示标记 |
| `field_8` | string | 获得时间戳（秒），十进制整数字符串；未获得时为 `"0"` |
| `field_9` | string | 未获得时的获取途径或解锁提示文案 |
| `field_10` | string | 点击行动按钮的跳转链接 |
| `field_11` | string | 卡片主图/动态图地址 |
| `field_12` | string | 卡片前景/边框叠加图地址 |
| `field_13` | string | 卡片静态底图地址 |
| `field_14` | boolean | 是否为新获得卡片（展示 `NEW` 标记） |
| `field_15` | string | 扩展字段，含义暂未明确 |
| `field_16` | string | 扩展字段，含义暂未明确 |
| `field_17` | string | 类型 `3` 卡片底部叠加展示的附加文案 |
| `field_18` | string | 行动按钮文案（如“去学习”“去打工”） |

### response.card_groups[] {#response-card-groups}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string | 分组标题名称 |
| `field_2` | string | 所属子分组/阶段名称（用于页签或二级归类） |
| `field_3` | boolean | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | [CollectionCard[]](#response-featured-card) | 该分组内的收集卡列表 |
| `field_6` | number | 扩展字段，含义暂未明确 |
| `field_7` | number | 扩展字段，含义暂未明确 |
| `field_8` | number | 子分组/阶段排序编号 |
| `field_9` | string | 分组副标题或补充说明文案 |

### response.guide {#response-guide}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object[] | 扩展字段，含义暂未明确 |
