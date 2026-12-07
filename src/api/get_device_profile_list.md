# get_device_profile_list

获取内置设备目录。设备由服务端内置、不可增删改；`device` 是字符串名称，用于 [`add_account`](/api/add_account) 与 [`update_account`](/api/update_account) 的 `device` 参数，且必须与账号的 `platform` 匹配。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "get_device_profile_list",
  "params": {}
}
```

## 参数

无。

## 返回值

返回设备数组，每项字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `device` | string | 设备名称，作为添加、编辑账号时的 `device` |
| `name` | string | 设备显示名称，仅用于展示 |
| `platform` | string | 设备所属平台：`android` 或 `pc` |
| `kind` | string | 设备类型：`android-phone` 或 `pc-linux` |
| `primary` | boolean | 是否为默认的 `android` 设备 |
| `brand` | string | 品牌 |
| `model` | string | 型号 |

当前固定返回 6 个内置设备：

```json
[
  { "device": "sm-s741n", "name": "Galaxy S26 FE", "platform": "android", "kind": "android-phone", "primary": true, "brand": "samsung", "model": "SM-S741N" },
  { "device": "sm-a276k", "name": "Galaxy A27", "platform": "android", "kind": "android-phone", "primary": false, "brand": "samsung", "model": "SM-A276K" },
  { "device": "sm-s942n", "name": "Galaxy S26", "platform": "android", "kind": "android-phone", "primary": false, "brand": "samsung", "model": "SM-S942N" },
  { "device": "sm-s947n", "name": "Galaxy S26+", "platform": "android", "kind": "android-phone", "primary": false, "brand": "samsung", "model": "SM-S947N" },
  { "device": "sm-s948b", "name": "Galaxy S26 Ultra", "platform": "android", "kind": "android-phone", "primary": false, "brand": "samsung", "model": "SM-S948B" },
  { "device": "rainyun-vfpcn1dd", "name": "RainYun Debian 13 (QEMU)", "platform": "pc", "kind": "pc-linux", "primary": false, "brand": "RainYun", "model": "vfpCN1dd" }
]
```

`android` 平台账号使用目录中 `platform` 为 `android` 的设备（`kind` 为 `android-phone`），`pc` 平台账号使用 `platform` 为 `pc` 的设备（`kind` 为 `pc-linux`）。`primary` 为 `true` 的设备是默认的 `android` 设备。

设备列表固定随服务端提供，没有创建、修改或删除设备的接口。添加或编辑账号时省略 `device`、传入不存在的名称，或使用与账号平台不匹配的设备都会失败。
