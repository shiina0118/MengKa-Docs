# WebSocket API 格式

本页说明插件与 Meng Ka 之间的请求、响应和事件格式。插件可以使用任意语言，按以下 JSON 格式收发 WebSocket 文本消息。

## API 请求

```json
{
  "type": "action",
  "id": "1",
  "action": "get_group_list",
  "params": {
    "self_id": 123456789,
    "platform": "android"
  }
}
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `type` | string | 固定为 `action` |
| `id` | string | 请求标识；需要响应时必须提供，省略时 Meng Ka 不回复 |
| `action` | string | API 名称 |
| `params` | object | API 参数对象，字段见各 API 页面的“参数” |

### 账号标识

账号由 `self_id` 与 `platform` 共同确定：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | Bot 的 QQ 号 |
| `platform` | string | 账号平台：`android` 或 `pc` |

同一 QQ 可以在 `android` 和 `pc` 平台各有一个账号，因此调用账号相关 API 时必须同时传入这两个字段。`protocol` 是账号属性，取值 `qq_phone`、`qq_pad` 或 `linux`，只在添加、编辑账号时选择；`android` 平台支持 `qq_phone`、`qq_pad`，`pc` 平台只支持 `linux`。协议取值见 [`get_protocol_list`](/api/get_protocol_list)。

## 请求大小限制

每条 API 请求的完整 JSON 按 UTF-8 计算，最多 **4 MiB（4,194,304 字节）**，包含 `type`、`id`、`action`、`params` 等所有字段。

插件应在发送前自行检查大小。直接发送超限消息会被关闭连接（关闭码 `1009`），并影响该连接上其他尚未完成的调用。

Base64 音频必须连同请求字段一起计算；3 MiB 的原始音频编码后再加上 JSON 字段会超限。较大文件应使用后端可访问的 HTTP(S) 地址或后端本地路径。

## API 响应

成功：

```json
{
  "type": "action_result",
  "id": "1",
  "ok": true,
  "data": {}
}
```

失败：

```json
{
  "type": "action_result",
  "id": "1",
  "ok": false,
  "error": "bot 未在线"
}
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `type` | string | 固定为 `action_result` |
| `id` | string | 对应请求的 `id` |
| `ok` | boolean | 是否成功 |
| `data` | any | 成功时出现，API 返回值，结构见各 API 页面的“返回值” |
| `error` | string | 失败时出现，错误信息 |
| `status` | string | 账号功能受限时为 `restricted`；查询超限时为 `queries_beyond_limit` |
| `errCode` | number | 上述限制状态出现时返回，本次请求的原始整数限制码 |

插件使用 `id` 关联请求与响应，同一连接上尚未完成的请求应使用不同的 `id`。插件应自行设置等待超时：建议默认 30 秒，媒体、红包、头像和批量任务等 API 适当延长。不需要结果时可以省略 `id`，Meng Ka 仍会执行请求，但不会回复，执行失败也无法得知。

同一连接上的 action 会并发执行，当前每连接最多同时运行 16 个；响应顺序不保证与请求顺序一致，必须按 `id` 匹配结果。

### 账号功能受限

账号当前部分功能使用受限时，API 返回以下结果：

```json
{
  "type": "action_result",
  "id": "1",
  "ok": false,
  "status": "restricted",
  "errCode": -10201,
  "error": "账号当前部分功能使用受限"
}
```

插件通过 `status === "restricted"` 识别该结果，无需匹配 `error` 文本。`ok: false` 表示本次操作未完成。这个结果只说明本次请求受到限制，不表示所有功能不可用，也不应缓存成永久限制状态。

`errCode` 保留本次请求的原始限制码，便于区分和记录具体结果；上例的 `-10201` 仅为示例，实际以响应值为准。

### 查询超限

查询被服务端以 `-10303` 拒绝时，API 返回：

```json
{
  "type": "action_result",
  "id": "1",
  "ok": false,
  "status": "queries_beyond_limit",
  "errCode": -10303,
  "error": "queries beyond limit"
}
```

插件通过 `status === "queries_beyond_limit"` 识别本次查询超限。该结果不会使账号离线、清除登录缓存或触发自动重登，也不会作为成功的空结果返回。其他错误码不自动归入这个状态。

收到该状态后应暂停连续重试，避免反复提交相同查询。响应不提供具体限额或恢复时间，不应据此自行触发账号重新登录。

## 事件帧

```json
{
  "type": "event",
  "data": {
    "self_id": 123456789,
    "platform": "android",
    "protocol": "qq_phone",
    "post_type": "group_message"
  }
}
```

上例只列出所有事件共有的字段，各事件的其他字段见[事件参考](/events/)。

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `type` | string | 固定为 `event` |
| `data` | [EventData](#event-data) | 事件内容，结构由 `data.post_type` 决定 |

### data（EventData） {#event-data}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 接收事件的 Bot QQ 号 |
| `platform` | string | 接收事件的账号平台：`android` 或 `pc` |
| `protocol` | string | 接收事件的账号当前协议：`qq_phone`、`qq_pad` 或 `linux` |
| `post_type` | string | 事件大类，取值见[事件概述](/events/#公共字段) |
| …… | | 其他字段随事件类型而定 |

`self_id + platform` 定位账号；`protocol` 是该账号当前使用的协议，回复消息或调用其他账号 API 时使用事件中的 `self_id` 和 `platform` 即可。

## 心跳

正向与反向连接均使用 WebSocket Ping/Pong 控制帧维持连接。请确认所用 WebSocket 库能自动回复 Pong 控制帧。

## API 作用域

账号管理和登录类 API 可以操作绑定节点下的离线或登录中账号。其余 Bot API
需要通过 `self_id` 和 `platform` 指定在线 Bot。
调用时必须满足：

- Bot 属于插件服务绑定的节点。
- 需要 `self_id` 的 API 传入有效账号，以及对应的 `platform`（`android` 或 `pc`）。
- 非账号管理和登录类 API 对应的 Bot 当前在线。

不满足条件时会收到 `ok: false` 的 `action_result`。
