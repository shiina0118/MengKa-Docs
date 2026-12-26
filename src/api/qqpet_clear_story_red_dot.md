# qqpet_clear_story_red_dot

清理宠物户外活动完成红点提醒。仅支持 `android` 账号。

宠物外出活动结束或产生新消息提醒后，可调用本接口清除对应活动的未读红点状态。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_clear_story_red_dot",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "page": 6000,
      "story_id": "STORY_ID",
      "pet_id": "PET_ID",
      "msg_seq": "0",
      "outdoor_version": 4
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
| `page` | number | 否 | 页面场景值；户外活动页传 `6000`，宠物首页传 `1000` |
| `story_id` | string | 否 | 要清理红点的活动 ID；按消息序号整体清理时可传 `""` |
| `pet_id` | string | 否 | 宠物 ID，不能用 QQ 号代替 |
| `msg_seq` | string | 否 | 消息序号，十进制整数字符串；无指定序号时可传 `"0"` |
| `outdoor_version` | number | 否 | 户外功能版本；新版传 `4` |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | object | 本次操作的返回数据；成功时为空对象 `{}` |
