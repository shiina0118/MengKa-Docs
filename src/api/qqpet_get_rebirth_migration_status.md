# qqpet_get_rebirth_migration_status

轮询使用重生卡更换领养后的宠物资产异步迁移状态。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_get_rebirth_migration_status",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "pet_id": "PET_ID"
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

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `stage` | number | 重生资产迁移阶段枚举值 |
| `progress` | number | 当前等级经验进度比例 |
| `total` | number | 迁移总步骤数 |
| `msg` | string | 服务端返回提示信息 |
| `field_5` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `is_finished` | boolean | 资产迁移是否已全部完成 |
