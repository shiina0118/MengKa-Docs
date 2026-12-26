# qqpet_get_clothing

获取宠物商城装扮目录、分类标签与资源信息。仅支持 `android` 账号。

## 调用流程

1. 先通过 [qqpet_get_user_pet](./qqpet_get_user_pet) 获取宠物的 `pet_id` 与基础形象资源标识 `base_resource_id`。
2. 调用本接口获取装扮商城分类标签树 `tabs`、商品列表 `fir_tab_goods` 及商品字典 `goods_map`。
3. 若需查询宠物背包中已拥有的装扮或背景，请配合调用 [qqpet_get_bag_goods](./qqpet_get_bag_goods)。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_clothing",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "base_resource_id": "1001",
      "pet_id": "PET_ID",
      "client_platform": "1",
      "client_version": "9.3.80"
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
| `base_resource_id` | string | 否 | 宠物基础形象资源 ID，来自 `qqpet_get_user_pet` 返回的宠物基础资源标识；十进制整数字符串 |
| `pet_id` | string | 否 | 宠物 ID，由 `qqpet_get_user_pet` 等接口返回，不能用 QQ 号代替 |
| `client_platform` | string | 否 | 客户端平台标识，Android 端传 `"1"`；十进制整数字符串 |
| `client_version` | string | 否 | 客户端版本号（如 `"9.3.80"`） |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `goods_map` | [object[]](#response-goods-map) | 商品字典条目列表（每项包含 `key` 与 `value`） |
| `red_dot_seqs` | [object[]](#response-red-dot-seqs) | 红点序列信息列表 |
| `tabs` | [object](#response-tabs) | 商城分类标签树信息 |
| `fir_tab_goods` | [object[]](#response-fir-tab-goods) | 按一级分类分组的商品列表 |
| `field_5` | boolean | 扩展字段，含义暂未明确 |
| `field_6` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `bubble` | [object](#response-bubble) | 商城气泡提示信息，未下发时省略 |
| `resource_info` | [object](#response-resource-info) | 公共渲染资源配置信息，未下发时省略 |

### response.goods_map[] {#response-goods-map}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `key` | number | 字典键 |
| `value` | object | 字典值 |

### response.red_dot_seqs[] {#response-red-dot-seqs}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确；十进制整数字符串 |

### response.tabs {#response-tabs}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object[] | 扩展字段，含义暂未明确 |

### response.fir_tab_goods[] {#response-fir-tab-goods}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object | 扩展字段，含义暂未明确 |
| `field_2` | number | 扩展字段，含义暂未明确 |
| `field_3` | object[] | 扩展字段，含义暂未明确 |

### response.bubble {#response-bubble}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | string[] | 扩展字段，含义暂未明确 |

### response.resource_info {#response-resource-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | object[] | 扩展字段，含义暂未明确 |
| `field_2` | string | 扩展字段，含义暂未明确 |
