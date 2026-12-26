# qqpet_report_clothing_red_dot

上报宠物装扮商城指定节点或分类标签红点已读。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_report_clothing_red_dot",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "base_resource_id": "1001",
      "node_type": 1,
      "tab_id": "TAB_ID",
      "app_id": "357"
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
| `node_type` | number | 否 | 装扮红点节点类型枚举值 |
| `tab_id` | string | 否 | 分类标签 ID |
| `app_id` | string | 否 | 业务应用 ID；十进制整数字符串 |

64 位整数参数支持传入十进制整数字符串，避免 JavaScript 数字精度丢失。

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | object | 本次操作的返回数据；操作成功通常返回空对象 `{}`（若服务端附带未公开扩展数据，保留在 `_unknown_fields` Base64 字符串数组中） |
