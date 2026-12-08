# get_protocol_list

获取内置协议目录。协议 ID 是字符串，用于 [`add_account`](/api/add_account) 与 [`update_account`](/api/update_account) 的 `protocol` 参数；协议需要与账号的 `platform` 匹配。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "get_protocol_list",
  "params": {}
}
```

## 参数

无。

## 返回值

当前固定返回 3 条内置协议：

```json
[
  { "id": "qq_phone", "platform": "android", "ver": "9.3.90" },
  { "id": "qq_pad", "platform": "android", "ver": "9.3.90" },
  { "id": "linux", "platform": "pc", "ver": "3.2.36" }
]
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 协议 ID，作为添加、编辑账号时的 `protocol` |
| `platform` | string | 协议所属平台：`android` 或 `pc` |
| `ver` | string | 协议版本 |

`android` 平台支持 `qq_phone` 与 `qq_pad`；`pc` 平台只有 `linux`。协议 ID 是字符串，直接使用上表中的 `id`。
