# qqpet_report_lbs_location

上报位置信息以解析用于附近宠物与地区榜的归属区域。仅支持 `android` 账号。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "qqpet_report_lbs_location",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "request": {
      "lbs_info": {
        "field_1": 0
      }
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
| `lbs_info` | [object](#request-lbs-info) | 否 | 位置与行政区划信息 |

### request.lbs_info {#request-lbs-info}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `field_1` | number | 否 | 扩展字段，含义暂未明确 |
| `field_2` | number | 否 | 扩展字段，含义暂未明确 |
| `field_3` | string | 否 | 扩展字段，含义暂未明确 |
| `field_4` | string | 否 | 扩展字段，含义暂未明确 |
| `field_5` | string | 否 | 扩展字段，含义暂未明确 |
| `field_6` | string | 否 | 扩展字段，含义暂未明确 |
| `field_7` | string | 否 | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_8` | string | 否 | 扩展字段，含义暂未明确 |
| `field_9` | boolean | 否 | 扩展字段，含义暂未明确 |
| `field_10` | string | 否 | 扩展字段，含义暂未明确 |
| `field_11` | string | 否 | 扩展字段，含义暂未明确 |

## 返回值

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `self_id` | number | 当前 Bot QQ 号 |
| `response` | [Response](#response) | 本次操作的返回数据 |

### response（Response） {#response}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `lbs_info` | [object](#response-lbs-info) | 位置与行政区划信息 |
| `field_2` | boolean | 扩展字段，含义暂未明确 |

### response.lbs_info {#response-lbs-info}

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `field_1` | number | 扩展字段，含义暂未明确 |
| `field_2` | number | 扩展字段，含义暂未明确 |
| `field_3` | string | 扩展字段，含义暂未明确 |
| `field_4` | string | 扩展字段，含义暂未明确 |
| `field_5` | string | 扩展字段，含义暂未明确 |
| `field_6` | string | 扩展字段，含义暂未明确 |
| `field_7` | string | 扩展字段，含义暂未明确；十进制整数字符串 |
| `field_8` | string | 扩展字段，含义暂未明确 |
| `field_9` | boolean | 扩展字段，含义暂未明确 |
| `field_10` | string | 扩展字段，含义暂未明确 |
| `field_11` | string | 扩展字段，含义暂未明确 |
