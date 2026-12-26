# get_red_packet_detail

查询红包的领取详情，包含发包汇总信息、当前账号自己的领取记录以及分页的领取人明细列表（对应手机 QQ 9.5.0 红包详情页 `trpc.qqhb.access.MobileHbCgi` / `HBDetailCgi`）。

与 [`get_red_packet_info`](/api/get_red_packet_info)（预领取检查与获取 `claim_token`）不同，本接口用于领完红包后或任意时刻查看谁领了多少、是否领完、手气最佳等完整明细，支持通过 `offset` 分页拉取。

## 调用

```json
{
  "type": "action",
  "id": "1",
  "action": "get_red_packet_detail",
  "params": {
    "self_id": 123456789,
    "platform": "android",
    "group_id": 987654321,
    "sender_id": 234567890,
    "red_packet": {
      "listid": "LISTID_FROM_RED_PACKET",
      "authkey": "AUTHKEY_FROM_RED_PACKET"
    },
    "offset": 0
  }
}
```

## 参数

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `self_id` | number | 是 | 在线 Bot QQ 号 |
| `platform` | string | 是 | 账号平台：`android` / `pc` |
| `group_id` | number | 否 | 红包所在群号；群红包请传入群号，私聊红包可省略或传 `0` |
| `sender_id` | number | 否 | 红包发送人 QQ 号；私聊红包（`group_id` 为 `0` 或省略）时作为会话对端传入 |
| `red_packet` | [RedPacket](#red-packet) | 是 | 红包标识对象（可直接传入消息中 `red_packet` 消息段的 `data`） |
| `offset` | number | 否 | 分页偏移量，默认 `0`；翻页时传入上一次返回的 `next_offset` |

### red_packet（RedPacket） {#red-packet}

| 参数 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| `listid` | string | 是 | 红包列表 ID（`send_listid`） |
| `authkey` | string | 否 | 红包鉴权串，群聊/私聊红包建议原样传入 |

## 返回值

返回红包领取详情对象，常用字段示例：

```js
{
  retcode: '0',
  retmsg: 'ok',
  offset: 0,
  next_offset: 2,
  has_more: false,
  send_object: {
    bus_type: 2,
    channel: 1,
    is_owner: 0,
    recv_amount: 200,
    recv_num: 2,
    send_listid: '10000000000000000000000000000001',
    send_name: '发红包的人',
    send_uin: '234567890',
    sender_id: 234567890,
    lucky_uin: '123456789',
    lucky_user_id: 123456789,
    lucky_amount: 120,
    state: 2,
    total_amount: 200,
    total_num: 2,
    type: 1,
    wishing: '恭喜发财',
  },
  self_object: {
    amount: 120,
    create_time: '23:30:01',
    create_ts: '1765432101',
    is_luck: false,
    recv_list_id: 'RECV_001',
    recv_name: '自己',
    recv_uin: '123456789',
    user_id: 123456789,
  },
  recv_array: [
    {
      amount: 120,
      create_time: '23:30:01',
      create_ts: '1765432101',
      is_luck: true,
      recv_list_id: 'RECV_001',
      recv_name: '自己',
      recv_uin: '123456789',
      user_id: 123456789,
    },
    {
      amount: 80,
      create_time: '23:30:05',
      create_ts: '1765432105',
      is_luck: false,
      recv_list_id: 'RECV_002',
      recv_name: '群友A',
      recv_uin: '345678901',
      user_id: 345678901,
    },
  ],
}
```

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `retcode` | string | 业务返回码，`"0"` 表示成功 |
| `retmsg` | string | 业务返回消息 |
| `offset` | number | 本次请求的偏移量 |
| `next_offset` | number | 下一页请求应传入的 `offset` |
| `has_more` | boolean | 是否还有更多未拉取的领取记录 |
| `send_object` | object | 发包汇总信息；金额单位均为**分** |
| `self_object` | object | 当前账号自己的领取记录（未领取或服务端未返回时省略）；金额单位为**分** |
| `recv_array` | array | 领取人明细列表，无记录时为空数组 `[]`；红包领完时手气最佳项的 `is_luck` 为 `true` |
| `bubble` | object | 运营气泡信息（如有） |
