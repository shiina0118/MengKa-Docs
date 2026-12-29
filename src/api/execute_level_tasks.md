# execute_level_tasks

按数组顺序执行指定的 QQ 等级加速任务。

当前按账号 `platform` 分支：`android` 执行，`pc` 暂时跳过，不发送对应业务请求。`pc` 返回的数据为 `{ self_id, platform, protocol, skipped: true, reason: "PC 平台暂时跳过此功能" }`，调用方应先检查 `skipped`。

## 调用


```json
{
  "type": "action",
  "id": "1",
  "action": "execute_level_tasks",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "tasks": [
      "每日登录QQ经典农场",
      "创建小游戏擂台并取得成绩"
    ]
  }
}
```


## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 在线 Bot QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc` |
| `tasks` | string[] | 是 | 非空任务标题数组 |

当前支持的任务标题：

- `去日签卡打一次卡`
- `每日登录QQ经典农场`
- `去看免费小说`
- `体验任一款小游戏15s`
- `创建小游戏擂台并取得成绩`
- `看10秒漫剧`
- `完成视频任务获得加速时长`
- `发布一条空间说说`
- `参与盲盒签并成功发布至空间`
- `点赞一条好友动态`
- `浏览十条空间好友动态`
- `加一位好友`
- `去QQ会员福利社领福利券`
- `听歌领金币兑换加速`
- `去元宝体验技能`

`创建小游戏擂台并取得成绩` 会选择游戏列表中的第一个游戏，未授权时先授权。已有该游戏的有效自建擂台时直接结束，否则创建一个。该任务当前不提交游戏分数，实际加速完成情况以 [`get_level_tasks`](/api/get_level_tasks) 返回的 `is_done` 为准。

`去元宝体验技能` 会用该账号登录元宝并体验一次技能；当天已完成时直接返回成功。首次登录元宝可能需要安全验证，此时该任务失败，`error` 中包含官方验证链接。用手机打开链接完成验证后，重新提交该任务即可。

`听歌领金币兑换加速` 在领取听歌金币触发官方安全验证时，任务返回失败，`error` 中包含唤起手机 QQ 音乐的官方验证链接。手机上的 QQ 音乐需先登录同一个 QQ 账号，打开该链接唤起 QQ 音乐完成验证后，再重新提交该任务即可。

盲盒签任务还接受 `参与盲盒签并成功发布空间` 和 `参与盲盒并成功发布至空间` 这两个标题。

从 [`get_level_tasks`](/api/get_level_tasks) 返回的任务中选择上述支持的完整标题。提交前会校验整个数组；出现未知标题或空字符串时，整批拒绝，不执行任何任务。

校验通过后按数组顺序执行。某个任务失败时仍会继续后面的任务，全部尝试结束后再返回 `ok: false`，`error` 包含失败的任务标题。已完成的任务不会撤销；重试时只提交需要重试的任务，避免重复发布动态等操作。

## 返回值

### 全部执行成功（`android`）

全部任务执行成功时返回 `ok: true`，`data` 为 `null`：

```json
{
  "type": "action_result",
  "id": "1",
  "ok": true,
  "data": null
}
```

### `pc` 平台跳过

`platform` 为 `pc` 时不执行任务，返回 `ok: true`，`data` 中标记 `skipped: true`：

```json
{
  "type": "action_result",
  "id": "1",
  "ok": true,
  "data": {
    "self_id": 123456789,
    "platform": "pc",
    "protocol": "linux",
    "skipped": true,
    "reason": "PC 平台暂时跳过此功能"
  }
}
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `platform` | string | 账号平台，此处为 `pc` |
| `protocol` | string | 当前账号协议，此处为 `linux` |
| `skipped` | boolean | 固定为 `true`，表示本次未执行业务请求 |
| `reason` | string | 跳过原因 |

### 失败响应

请求校验失败或存在任务执行失败时返回 `ok: false`，不返回 `data`，`error` 为错误原因。

**1. 参数 / 标题校验失败**（整批拒绝，不执行任何任务）：

```json
{
  "type": "action_result",
  "id": "1",
  "ok": false,
  "error": "不支持的等级任务: \"未知任务\""
}
```

**2. 单个或多个任务执行失败**（每条失败格式为 `任务 "<标题>": <失败原因>`，多个任务失败时以换行符 `\n` 拼接）：

```json
{
  "type": "action_result",
  "id": "1",
  "ok": false,
  "error": "任务 \"每日登录QQ经典农场\": 请求超时，请稍后重试\n任务 \"看10秒漫剧\": 服务端请求失败，请查看服务端日志"
}
```

**3. `去元宝体验技能` 触发安全验证（如滑块验证）**：

登录或注册元宝触发官方安全验证（常见业务码 `57002` / `57004`）时，`error` 中会直接附带官方验证链接（优先使用服务端返回的 `safeVerifyUrl`，否则拼接为 `https://yuanbao.tencent.com/e/login?safeVerifyCode=...`）：

```json
{
  "type": "action_result",
  "id": "1",
  "ok": false,
  "error": "任务 \"去元宝体验技能\": 元宝联合登录需要官方安全验证（57002），请用手机打开完成后重试: https://yuanbao.tencent.com/e/login?safeVerifyCode=EXAMPLE_VERIFY_CODE"
}
```

> 首次未注册账号在自动注册阶段触发时，前缀可能为 `元宝联合注册`。用手机打开 `error` 中的链接完成验证后，再单独重新提交 `去元宝体验技能` 即可。

**4. `听歌领金币兑换加速` 触发安全验证**：

领取 QQ 音乐金币触发官方安全验证（常见业务码 `109999` / `109998`）时，`error` 中会附带唤起手机 QQ 音乐的官方验证链接：

```json
{
  "type": "action_result",
  "id": "1",
  "ok": false,
  "error": "任务 \"听歌领金币兑换加速\": QQ音乐领金币需要官方安全验证（109999），请用手机打开完成后重试: https://y.qq.com/m/openmusic.html?noclose=1&api=ui.openUrl&url=https%3A%2F%2Fc.y.qq.com%2Fr%2Ffy6U%3F_wv%3D8192%26validatetype%3D10%26appid%3D51532%26uid%3D123456789%26captype%3D6%26disturblevel%3D2"
}
```

> 该验证依赖 QQ 音乐客户端登录态 Cookie，直接在普通浏览器打开内层验证地址无法绑定账号完成校验。请确保手机上的 QQ 音乐 App 已登录对应 QQ 账号，再用手机打开 `error` 中的 `openmusic.html` 链接唤起 QQ 音乐完成验证，随后单独重新提交 `听歌领金币兑换加速` 即可。

若执行期间触发账号功能受限或查询超限，响应会按[通用响应格式](/guide/protocol#api-响应)附带 `status`（`restricted` / `queries_beyond_limit`）与 `errCode`。
