import { defineConfig, type DefaultTheme } from "vitepress";

const base = process.env.DOCS_BASE || "/";

function findSidebarTitle(items: DefaultTheme.SidebarItem[], link: string): string | undefined {
  for (const item of items) {
    if (item.link === link) return item.text;
    const title = item.items && findSidebarTitle(item.items, link);
    if (title) return title;
  }
}

export default defineConfig({
  base,
  lang: "zh-CN",
  title: "Meng Ka 开发文档",
  titleTemplate: ":title | Meng Ka",
  transformPageData(pageData, { siteConfig }) {
    if (!pageData.relativePath.startsWith("api/")) return;
    const link = "/" + pageData.relativePath.replace(/(?:index)?\.md$/, "");
    const title = findSidebarTitle(siteConfig.site.themeConfig.sidebar["/api/"], link);
    if (title) return { title };
  },
  description: "Meng Ka API 参考文档",
  cleanUrls: true,
  head: [
    ["link", { rel: "icon", type: "image/png", sizes: "192x192", href: `${base}pwa-192x192.png` }],
    ["link", { rel: "apple-touch-icon", href: `${base}apple-touch-icon.png` }],
    ["link", { rel: "manifest", href: `${base}manifest.webmanifest` }],
    ["meta", { name: "theme-color", content: "#4268d6" }],
  ],
  themeConfig: {
    logo: "/logo-transparent.png",
    siteTitle: "Meng Ka",
    nav: [
      { text: "快速开始", link: "/guide/" },
      { text: "API", link: "/api/get_bot_list" },
      { text: "事件", link: "/events/" },
    ],
    sidebar: {
      "/guide/": [
        {
          text: "开发指南",
          items: [
            { text: "快速开始", link: "/guide/" },
            { text: "正向 WebSocket", link: "/guide/forward-websocket" },
            { text: "反向 WebSocket", link: "/guide/reverse-websocket" },
            { text: "WebSocket API 格式", link: "/guide/protocol" },
            { text: "消息段", link: "/guide/message-segments" },
            { text: "登录流程", link: "/guide/login-flow" },
          ],
        },
      ],
      "/api/": [
        {
          text: "账号相关",
          items: [
            {
              text: "账号管理",
              collapsed: true,
              items: [
                { text: "获取 Bot 列表", link: "/api/get_bot_list" },
                { text: "获取 Bot 信息", link: "/api/get_bot_info" },
                { text: "查询 QQ 钱包余额", link: "/api/get_wallet_balance" },
                { text: "查询社交限制", link: "/api/get_social_lock_status" },
                { text: "设置 Bot 头像", link: "/api/set_qq_avatar" },
                { text: "添加账号", link: "/api/add_account" },
                { text: "编辑账号", link: "/api/update_account" },
                { text: "离线账号", link: "/api/offline_account" },
                { text: "删除账号", link: "/api/delete_account" },
              ],
            },
            {
              text: "登录相关",
              collapsed: true,
              items: [
                { text: "获取协议列表", link: "/api/get_protocol_list" },
                { text: "获取设备目录", link: "/api/get_device_profile_list" },
                { text: "检查登录缓存", link: "/api/check_cache" },
                { text: "缓存登录", link: "/api/cache_login" },
                { text: "取消登录", link: "/api/cancel_login" },
              ],
            },
            {
              text: "NT 登录",
              collapsed: true,
              items: [
                { text: "密码登录", link: "/api/ntlogin_login_account" },
                { text: "提交滑块验证", link: "/api/ntlogin_submit_slider" },
                { text: "查询安全验证方式", link: "/api/ntlogin_get_security_verify_methods" },
                { text: "获取安全验证二维码", link: "/api/ntlogin_get_security_verify_qr" },
                { text: "查询安全验证二维码状态", link: "/api/ntlogin_query_security_verify_qr" },
                { text: "获取短信验证码", link: "/api/ntlogin_get_sms" },
                { text: "提交短信验证码", link: "/api/ntlogin_check_sms" },
                { text: "其他方式验证后继续登录", link: "/api/ntlogin_retry_security_verify" },
              ],
            },
            {
              text: "WT 登录",
              collapsed: true,
              items: [
                { text: "密码登录", link: "/api/wtlogin_login_account" },
                { text: "提交滑块验证", link: "/api/wtlogin_submit_slider" },
                { text: "获取短信验证码", link: "/api/wtlogin_get_sms" },
                { text: "提交短信验证码", link: "/api/wtlogin_check_sms" },
                { text: "查询短信验证提示", link: "/api/wtlogin_get_security_verify_methods" },
              ],
            },
            {
              text: "扫码登录",
              collapsed: true,
              items: [
                { text: "获取登录二维码", link: "/api/get_login_qr" },
                { text: "查询登录二维码状态", link: "/api/query_login_qr" },
                { text: "扫描应用登录二维码", link: "/api/scan_qr" },
                { text: "确认应用登录二维码", link: "/api/auth_qr" },
              ],
            },
            {
              text: "身份验证",
              collapsed: true,
              items: [
                { text: "提交验证码", link: "/api/submit_identity_captcha" },
                { text: "验证手机号", link: "/api/submit_identity_phone" },
                { text: "确认短信", link: "/api/confirm_identity_sms" },
              ],
            },
            {
              text: "凭据类",
              collapsed: true,
              items: [
                { text: "获取 skey", link: "/api/get_skey" },
                { text: "获取 User-Agent", link: "/api/get_user_agent" },
                { text: "获取 clientkey", link: "/api/get_client_key" },
                { text: "获取 PsKey", link: "/api/get_ps_key" },
                { text: "第三方 SDK 授权", link: "/api/sdk_auth_api" },
                { text: "获取农场登录 code", link: "/api/get_qq_classic_farm_code" },
              ],
            },
            {
              text: "任务类",
              collapsed: true,
              items: [
                { text: "获取等级加速任务", link: "/api/get_level_tasks" },
                { text: "执行等级加速任务", link: "/api/execute_level_tasks" },
                { text: "查询 QQ 会员福利签到状态", link: "/api/qqvip_get_welfare_sign_state" },
                { text: "QQ 会员福利签到", link: "/api/qqvip_welfare_sign" },
                { text: "查询 QQ 达人信息与补登卡", link: "/api/qqdaren_get_info" },
                { text: "上报 QQ 达人补登卡任务", link: "/api/qqdaren_report_task" },
                { text: "使用 QQ 达人补登卡", link: "/api/qqdaren_use_card" },
              ],
            },
          ],
        },
        {
          text: "好友相关",
          items: [
            {
              text: "消息类",
              collapsed: true,
              items: [
                { text: "发送好友消息", link: "/api/send_friend_msg" },
                { text: "撤回好友消息", link: "/api/recall_friend_msg" },
              ],
            },
            {
              text: "媒体类",
              collapsed: true,
              items: [
                { text: "上传好友图片", link: "/api/upload_friend_image" },
                { text: "获取好友语音 URL", link: "/api/get_friend_voice_url" },
                { text: "获取好友视频和封面 URL", link: "/api/get_friend_video_url" },
              ],
            },
            {
              text: "功能类",
              collapsed: true,
              items: [
                { text: "获取好友列表", link: "/api/get_friend_list" },
                { text: "同意好友申请", link: "/api/approve_friend_apply" },
                { text: "拒绝好友申请", link: "/api/reject_friend_apply" },
                { text: "查询好友申请", link: "/api/get_friend_system_notifications" },
                { text: "查询过滤通知", link: "/api/get_filtered_friend_notifications" },
                { text: "同意过滤好友申请", link: "/api/approve_filtered_friend_apply" },
                { text: "删除过滤通知", link: "/api/delete_filtered_friend_notification" },
                { text: "获取好友在线状态", link: "/api/get_friend_status" },
                { text: "设置好友备注", link: "/api/set_friend_remark" },
                { text: "删除好友", link: "/api/delete_friend" },
                { text: "同意群聊邀请", link: "/api/approve_group_invite" },
                { text: "获取用户资料", link: "/api/get_user_profile" },
                { text: "获取 QQ 等级图标", link: "/api/get_qq_level_icons" },
                { text: "点赞用户资料", link: "/api/like_user_profile" },
                { text: "获取发出的资料点赞", link: "/api/get_sent_profile_likes" },
                { text: "获取收到的资料点赞", link: "/api/get_received_profile_likes" },
                { text: "删除资料点赞记录", link: "/api/delete_profile_like" },
                { text: "获取好友动态", link: "/api/get_qzone_friend_feeds" },
                { text: "发布空间动态", link: "/api/publish_qzone_feed" },
                { text: "点赞好友动态", link: "/api/like_qzone_feed" },
                { text: "取消好友动态点赞", link: "/api/unlike_qzone_feed" },
              ],
            },
          ],
        },
        {
          text: "群聊相关",
          items: [
            {
              text: "消息类",
              collapsed: true,
              items: [
                { text: "发送群聊消息", link: "/api/send_group_msg" },
                { text: "获取群聊合并转发消息", link: "/api/get_group_forward_msg" },
                { text: "获取群历史消息", link: "/api/get_group_history_messages" },
                { text: "上传群聊合并转发消息", link: "/api/upload_group_forward_msg" },
                { text: "撤回群聊消息", link: "/api/recall_group_msg" },
                { text: "设置群消息表情回应", link: "/api/set_group_msg_reaction" },
              ],
            },
            {
              text: "媒体类",
              collapsed: true,
              items: [
                { text: "上传群聊图片", link: "/api/upload_group_image" },
                { text: "上传群聊语音", link: "/api/upload_group_voice" },
                { text: "上传群聊视频", link: "/api/upload_group_video" },
                { text: "获取群聊语音 URL", link: "/api/get_group_voice_url" },
                { text: "获取群聊视频和封面 URL", link: "/api/get_group_video_url" },
              ],
            },
            {
              text: "红包类",
              collapsed: true,
              items: [
                { text: "查询红包详细信息", link: "/api/get_red_packet_info" },
                { text: "查询红包领取详情", link: "/api/get_red_packet_detail" },
                { text: "查询群内可领取红包", link: "/api/get_group_red_packets" },
                { text: "领取红包", link: "/api/grab_red_packet" },
                { text: "上传语音红包口令", link: "/api/upload_red_packet_voice" },
                { text: "领取群聊语音红包", link: "/api/grab_group_voice_red_packet" },
              ],
            },
            {
              text: "功能类",
              collapsed: true,
              items: [
                { text: "获取群聊列表", link: "/api/get_group_list" },
                { text: "获取群分享链接", link: "/api/get_group_share_link" },
                { text: "获取群分享 ARK 卡片", link: "/api/get_group_share_ark" },
                { text: "查询入群方式", link: "/api/get_group_join_info" },
                { text: "申请加入群聊", link: "/api/join_group" },
                { text: "获取群聊成员列表", link: "/api/get_group_member_list" },
                { text: "获取群聊系统通知", link: "/api/get_group_system_notifications" },
                { text: "同意加入群聊申请", link: "/api/approve_group_apply" },
                { text: "拒绝加入群聊申请", link: "/api/reject_group_apply" },
                { text: "设置群聊管理员", link: "/api/set_group_admin" },
                { text: "群聊打卡", link: "/api/sign_group" },
                { text: "设置群聊成员禁言", link: "/api/set_group_mute" },
                { text: "设置群聊全员禁言", link: "/api/set_group_mute_all" },
                { text: "设置群名片", link: "/api/set_group_card" },
                { text: "设置群聊专属头衔", link: "/api/set_group_special_title" },
                { text: "设置群消息接收方式", link: "/api/set_group_msg_mask" },
                { text: "移出群聊成员", link: "/api/kick_group_member" },
                { text: "退出群聊", link: "/api/leave_group" },
              ],
            },
          ],
        },
        {
          text: "聊天精灵（秋秋人）",
          items: [
            {
              text: "合养邀请",
              collapsed: true,
              items: [
                { text: "获取邀请合养 ARK 卡片", link: "/api/qmate_get_invite_ark" },
                { text: "确认发起合养邀请", link: "/api/qmate_confirm_invite" },
                { text: "接受合养邀请", link: "/api/qmate_accept_invite" },
                { text: "查询合养邀请状态", link: "/api/qmate_get_adoption_info" },
                { text: "解除合养", link: "/api/qmate_dissolve" },
              ],
            },
            {
              text: "孵化与状态",
              collapsed: true,
              items: [
                { text: "获取精灵信息", link: "/api/qmate_get_info" },
                { text: "孵化精灵", link: "/api/qmate_hatch" },
                { text: "上报孵化连击", link: "/api/qmate_report_incubation_combo" },
              ],
            },
            {
              text: "任务与奖励",
              collapsed: true,
              items: [
                { text: "获取精灵任务", link: "/api/qmate_get_tasks" },
                { text: "上报任务动作", link: "/api/qmate_report_task_action" },
                { text: "领取任务奖励", link: "/api/qmate_claim_task_reward" },
              ],
            },
            {
              text: "背包道具",
              collapsed: true,
              items: [
                { text: "获取精灵背包", link: "/api/qmate_get_inventory" },
                { text: "使用精灵道具", link: "/api/qmate_use_item" },
              ],
            },
          ],
        },
        {
          text: "QQ宠物",
          items: [
            {
              text: "宠物与资料",
              collapsed: true,
              items: [
                { text: "获取用户宠物", link: "/api/qqpet_get_user_pet" },
                { text: "领养宠物", link: "/api/qqpet_adopt_pet" },
                { text: "获取待领养宠物", link: "/api/qqpet_get_candidate_pets" },
                { text: "获取他人宠物", link: "/api/qqpet_get_other_user_pet" },
                { text: "获取宠物资料", link: "/api/qqpet_get_profile" },
                { text: "保存宠物头像", link: "/api/qqpet_save_avatar" },
                { text: "更新宠物资料", link: "/api/qqpet_update_profile" },
                { text: "检查宠物灰度资格", link: "/api/qqpet_check_user_in_gray" },
                { text: "获取宠物升级配置", link: "/api/qqpet_get_upgrade_config" },
                { text: "获取宠物展示数值", link: "/api/qqpet_get_display_value" },
                { text: "获取宠物数值指标", link: "/api/qqpet_get_numeric_metrics" },
                { text: "获取宠物通用设置", link: "/api/qqpet_get_settings" },
                { text: "更新宠物通用设置", link: "/api/qqpet_update_settings" },
                { text: "获取宠物资料名片卡", link: "/api/qqpet_get_profile_card" },
                { text: "获取宠物音色列表", link: "/api/qqpet_get_voice_list" },
                { text: "清空宠物对话记忆", link: "/api/qqpet_clear_chat_memory" },
                { text: "上报宠物形象刷新完成", link: "/api/qqpet_report_avatar_refresh" },
              ],
            },
            {
              text: "喂养与照料",
              collapsed: true,
              items: [
                { text: "喂养宠物", link: "/api/qqpet_feeding" },
                { text: "获取宠物喂食次数信息", link: "/api/qqpet_get_feed_times_info" },
                { text: "获取宠物喂食红点", link: "/api/qqpet_get_feed_red_dot" },
                { text: "推送宠物喂食消息", link: "/api/qqpet_push_feed_msg" },
                { text: "上报喂食红点", link: "/api/qqpet_report_feed_red_dot" },
                { text: "领取宠物每日食物", link: "/api/qqpet_claim_daily_food" },
                { text: "领取宠物打卡奖励", link: "/api/qqpet_claim_checkin_food" },
                { text: "获取宠物行为反应", link: "/api/qqpet_get_reaction" },
                { text: "获取宠物一键照料配置", link: "/api/qqpet_get_care_config" },
                { text: "执行宠物一键照料", link: "/api/qqpet_do_care" },
                { text: "获取宠物照料补给信息", link: "/api/qqpet_get_care_supply_info" },
                { text: "设置宠物一键照料配置", link: "/api/qqpet_set_care_config" },
              ],
            },
            {
              text: "福袋",
              collapsed: true,
              items: [
                { text: "查询宠物福袋详情", link: "/api/qqpet_get_coin_bag_detail" },
                { text: "领取宠物福袋金币", link: "/api/qqpet_snatch_coin_bag" },
                { text: "获取宠物福袋分享卡片", link: "/api/qqpet_get_coin_bag_template_ark" },
                { text: "获取宠物福袋随机分享卡片", link: "/api/qqpet_get_coin_bag_random_share_ark" },
                { text: "上报宠物福袋分享翻倍", link: "/api/qqpet_report_coin_bag_share" },
              ],
            },
            {
              text: "每日分享",
              collapsed: true,
              items: [
                { text: "查询宠物每日分享面板", link: "/api/qqpet_get_daily_share_panel" },
                { text: "获取宠物每日分享卡片", link: "/api/qqpet_get_daily_share_ark" },
                { text: "上报宠物每日分享结果", link: "/api/qqpet_report_daily_share" },
                { text: "领取宠物每日分享奖励", link: "/api/qqpet_claim_daily_share" },
              ],
            },
            {
              text: "装扮与套装",
              collapsed: true,
              items: [
                { text: "获取宠物装扮", link: "/api/qqpet_get_clothing" },
                { text: "查询宠物礼包与领取状态", link: "/api/qqpet_get_gifts" },
                { text: "领取宠物免费礼包", link: "/api/qqpet_claim_gift" },
                { text: "领取宠物广告礼包", link: "/api/qqpet_claim_ad_gift" },
                { text: "查询宠物 SVIP 专属礼包", link: "/api/qqpet_get_svip_gift_info" },
                { text: "领取宠物 SVIP 专属礼包", link: "/api/qqpet_claim_svip_gift" },
                { text: "获取我的宠物套装", link: "/api/qqpet_get_my_suits" },
                { text: "获取宠物装扮红点", link: "/api/qqpet_get_clothing_red_dot" },
                { text: "删除宠物套装", link: "/api/qqpet_remove_one_suit" },
                { text: "上报宠物装扮红点", link: "/api/qqpet_report_clothing_red_dot" },
                { text: "保存宠物套装", link: "/api/qqpet_save_one_suit" },
                { text: "获取宠物背包装扮", link: "/api/qqpet_get_bag_goods" },
                { text: "批量查询装扮商品资源", link: "/api/qqpet_batch_get_goods_resource_ids" },
                { text: "设置宠物家园背景", link: "/api/qqpet_set_home_background" },
              ],
            },
            {
              text: "活动与故事",
              collapsed: true,
              items: [
                { text: "查询宠物状态", link: "/api/qqpet_get_pet_status" },
                { text: "获取宠物学习学园与课程", link: "/api/qqpet_get_study_courses" },
                { text: "获取宠物打工事件列表", link: "/api/qqpet_get_work_events" },
                { text: "发起宠物活动或PK", link: "/api/qqpet_start_story" },
                { text: "鼓励宠物", link: "/api/qqpet_encourage_pet" },
                { text: "获取宠物活动详情", link: "/api/qqpet_get_story_info" },
                { text: "获取宠物活动过程", link: "/api/qqpet_get_story_process" },
                { text: "处理宠物故事后续", link: "/api/qqpet_do_after_story_info" },
                { text: "获取宠物故事结算卡片", link: "/api/qqpet_get_story_settlement" },
                { text: "清理宠物故事完成红点", link: "/api/qqpet_clear_story_red_dot" },
                { text: "获取宠物故事历史记录", link: "/api/qqpet_get_story_history" },
                { text: "获取其他宠物状态", link: "/api/qqpet_get_other_pet_status_info" },
                { text: "获取宠物故事状态", link: "/api/qqpet_get_pet_story_status" },
                { text: "获取宠物活动道具目录", link: "/api/qqpet_get_prop_catalog" },
                { text: "使用宠物活动道具", link: "/api/qqpet_use_props" },
                { text: "获取宠物活动选项", link: "/api/qqpet_get_activity_options" },
                { text: "获取宠物活动总览与属性", link: "/api/qqpet_get_activity_overview" },
              ],
            },
            {
              text: "职业、战力与勋章",
              collapsed: true,
              items: [
                { text: "获取宠物职业树", link: "/api/qqpet_get_career_tree" },
                { text: "解锁宠物职业等级", link: "/api/qqpet_unlock_career" },
                { text: "装备宠物职业", link: "/api/qqpet_equip_career" },
                { text: "获取宠物实时战力", link: "/api/qqpet_get_pk_power" },
                { text: "获取宠物勋章图鉴", link: "/api/qqpet_get_medal_gallery" },
                { text: "获取宠物勋章详情", link: "/api/qqpet_get_medal_detail" },
                { text: "佩戴宠物勋章", link: "/api/qqpet_equip_medal" },
                { text: "卸下宠物勋章", link: "/api/qqpet_unequip_medal" },
                { text: "移除宠物 PK 保镖", link: "/api/qqpet_remove_pk_bodyguard" },
              ],
            },
            {
              text: "互动与关系",
              collapsed: true,
              items: [
                { text: "获取 C2C 宠物信息", link: "/api/qqpet_get_c2c_pet_info" },
                { text: "设置 C2C 宠物信息", link: "/api/qqpet_set_c2c_pet_info" },
                { text: "设置 C2C 宠物开关", link: "/api/qqpet_set_c2c_pet_switch" },
                { text: "宠物点赞", link: "/api/qqpet_like" },
                { text: "查询宠物获赞数", link: "/api/qqpet_query_like_count" },
                { text: "获取宠物关系目录", link: "/api/qqpet_get_relation_list" },
                { text: "获取宠物互动消息摘要", link: "/api/qqpet_get_interaction_messages" },
                { text: "删除宠物互动记录", link: "/api/qqpet_delete_interaction_record" },
                { text: "获取宠物互动历史", link: "/api/qqpet_get_interaction_history" },
                { text: "摸一摸好友宠物", link: "/api/qqpet_touch_friend_pet" },
                { text: "提醒好友关心宠物", link: "/api/qqpet_poke_friend_pet" },
                { text: "获取宠物获赞列表", link: "/api/qqpet_get_like_list" },
                { text: "获取宠物火花好友列表", link: "/api/qqpet_get_spark_list" },
                { text: "查询好友宠物拍一拍提示", link: "/api/qqpet_get_pat_info" },
                { text: "上报宠物拍一拍提示曝光", link: "/api/qqpet_report_pat_exposure" },
              ],
            },
            {
              text: "商店与物品",
              collapsed: true,
              items: [
                { text: "获取宠物食物商品", link: "/api/qqpet_get_food_shop" },
                { text: "购买宠物食物", link: "/api/qqpet_buy_food" },
                { text: "获取宠物洗护用品目录", link: "/api/qqpet_get_bath_catalog" },
                { text: "获取宠物洗护用品库存", link: "/api/qqpet_get_bath_inventory" },
                { text: "使用宠物洗护用品", link: "/api/qqpet_use_bath_item" },
                { text: "购买宠物商城商品", link: "/api/qqpet_place_order" },
                { text: "查询商城购买协议状态", link: "/api/qqpet_get_purchase_agreement" },
                { text: "确认商城购买协议", link: "/api/qqpet_confirm_purchase_agreement" },
                { text: "批量查询宠物货币账户", link: "/api/qqpet_get_currency_accounts" },
                { text: "校验宠物商品下单余额", link: "/api/qqpet_check_order_balance" },
                { text: "查询宠物货币收支流水", link: "/api/qqpet_get_currency_flows" },
                { text: "查询单币种账户余额", link: "/api/qqpet_get_currency_balance" },
                { text: "查询宠物充值与兑换档位", link: "/api/qqpet_get_recharge_products" },
                { text: "预览钻石兑换代金券", link: "/api/qqpet_preview_voucher_exchange" },
                { text: "使用钻石兑换代金券", link: "/api/qqpet_exchange_voucher" },
                { text: "创建宠物钻石充值参数", link: "/api/qqpet_create_diamond_recharge" },
              ],
            },
            {
              text: "生病、等级与技能",
              collapsed: true,
              items: [
                { text: "查询宠物病情与药品", link: "/api/qqpet_get_sickness_doctor" },
                { text: "购买并喂食宠物药品", link: "/api/qqpet_take_medicine" },
                { text: "获取宠物等级与每日任务", link: "/api/qqpet_get_level_tasks" },
                { text: "获取宠物等级奖励列表", link: "/api/qqpet_get_level_rewards" },
                { text: "解锁领取宠物等级奖励", link: "/api/qqpet_unlock_level_reward" },
                { text: "清理宠物等级红点", link: "/api/qqpet_clear_level_red_dot" },
                { text: "获取宠物技能列表", link: "/api/qqpet_get_skills" },
              ],
            },
            {
              text: "邮箱",
              collapsed: true,
              items: [
                { text: "获取宠物邮件列表", link: "/api/qqpet_get_mail_list" },
                { text: "获取宠物未读邮件", link: "/api/qqpet_get_unread_mails" },
                { text: "批量获取宠物邮件详情", link: "/api/qqpet_batch_get_mails" },
                { text: "上报宠物邮件已读", link: "/api/qqpet_report_mail_read" },
                { text: "领取单封宠物邮件奖励", link: "/api/qqpet_claim_mail_reward" },
                { text: "一键领取宠物邮件奖励", link: "/api/qqpet_batch_claim_mail_rewards" },
                { text: "删除宠物邮件", link: "/api/qqpet_delete_mail" },
              ],
            },
            {
              text: "盲盒",
              collapsed: true,
              items: [
                { text: "查询宠物盲盒配置", link: "/api/qqpet_get_blind_box_config" },
                { text: "查询宠物盲盒抽取结果", link: "/api/qqpet_get_blind_box_draw_result" },
                { text: "查询宠物盲盒签到面板", link: "/api/qqpet_get_blind_box_checkin_panel" },
                { text: "执行宠物盲盒签到", link: "/api/qqpet_do_blind_box_checkin" },
                { text: "获取宠物盲盒分享卡片", link: "/api/qqpet_get_blind_box_share_ark" },
              ],
            },
            {
              text: "成长图鉴与日记",
              collapsed: true,
              items: [
                { text: "获取宠物成长图鉴列表", link: "/api/qqpet_get_growth_albums" },
                { text: "获取宠物成长图鉴详情", link: "/api/qqpet_get_growth_album_detail" },
                { text: "获取宠物日记月历", link: "/api/qqpet_get_diary_calendar" },
                { text: "获取宠物单日日记详情", link: "/api/qqpet_get_diary_detail" },
                { text: "查询宠物日记红点", link: "/api/qqpet_get_diary_red_dot" },
                { text: "清理宠物日记红点", link: "/api/qqpet_clear_diary_red_dot" },
                { text: "点赞宠物日记", link: "/api/qqpet_like_diary" },
                { text: "取消点赞宠物日记", link: "/api/qqpet_unlike_diary" },
              ],
            },
            {
              text: "群宠物与排行榜",
              collapsed: true,
              items: [
                { text: "获取宠物群聊列表", link: "/api/qqpet_get_pet_groups" },
                { text: "获取群成员宠物列表", link: "/api/qqpet_get_group_pets" },
                { text: "设置群聊宠物展示开关", link: "/api/qqpet_set_group_pet_auth" },
                { text: "获取好友宠物战力排行榜", link: "/api/qqpet_get_friend_power_rank" },
                { text: "获取宠物地区排行榜", link: "/api/qqpet_get_region_rank" },
                { text: "获取附近宠物列表", link: "/api/qqpet_get_nearby_pets" },
                { text: "获取校友宠物列表", link: "/api/qqpet_get_schoolmate_pets" },
                { text: "获取可邀请领养好友列表", link: "/api/qqpet_get_invite_friends" },
                { text: "上报宠物位置信息", link: "/api/qqpet_report_lbs_location" },
                { text: "查询好友页标签红点", link: "/api/qqpet_get_friend_tab_red_dots" },
                { text: "清理好友页标签红点", link: "/api/qqpet_clear_friend_tab_red_dots" },
              ],
            },
            {
              text: "更换领养与重生卡",
              collapsed: true,
              items: [
                { text: "上报宠物领养完成标识", link: "/api/qqpet_set_adopt_flag" },
                { text: "查询宠物更换领养资格", link: "/api/qqpet_get_rebirth_confirm" },
                { text: "执行宠物更换领养", link: "/api/qqpet_rebirth_pet" },
                { text: "获取宠物重生卡预览", link: "/api/qqpet_get_rebirth_card_preview" },
                { text: "准备重生卡更换领养", link: "/api/qqpet_prepare_rebirth_by_card" },
                { text: "查询重生卡继承资产", link: "/api/qqpet_get_rebirth_assets" },
                { text: "使用重生卡更换领养", link: "/api/qqpet_rebirth_by_card" },
                { text: "查询重生资产迁移进度", link: "/api/qqpet_get_rebirth_migration_status" },
              ],
            },
            {
              text: "资源、规则与上报",
              collapsed: true,
              items: [
                { text: "获取宠物事件规则", link: "/api/qqpet_get_event_rule" },
                { text: "获取宠物页面规则", link: "/api/qqpet_get_page_rules" },
                { text: "上报宠物事件", link: "/api/qqpet_report_event" },
                { text: "宠物心跳", link: "/api/qqpet_heart_beat" },
                { text: "获取宠物家园资源", link: "/api/qqpet_get_home_resource" },
                { text: "设置宠物设备信息", link: "/api/qqpet_set_device_info" },
                { text: "上报宠物行为", link: "/api/qqpet_report_action" },
                { text: "获取宠物增量资源", link: "/api/qqpet_get_incr_resource" },
                { text: "获取宠物资源", link: "/api/qqpet_get_resource" },
                { text: "获取宠物资源详情", link: "/api/qqpet_get_resource_detail" },
                { text: "获取宠物资源序列", link: "/api/qqpet_get_sequence" },
                { text: "上报宠物引导完成", link: "/api/qqpet_report_guide" },
                { text: "获取宠物运营入口配置", link: "/api/qqpet_get_operation_entries" },
                { text: "上报运营入口红点已读", link: "/api/qqpet_report_operation_entry_red_dot" },
                { text: "获取宠物家园弹窗列表", link: "/api/qqpet_get_popups" },
                { text: "确认宠物家园弹窗已读", link: "/api/qqpet_ack_popups" },
              ],
            },
          ],
        },
        {
          text: "QQ音乐",
          items: [
            {
              text: "登录相关",
              collapsed: true,
              items: [
                { text: "登录", link: "/api/qqmusic_login" },
                { text: "刷新登录票据", link: "/api/qqmusic_refresh_ticket" },
              ],
            },
            {
              text: "会员相关",
              collapsed: true,
              items: [
                { text: "获取会员信息", link: "/api/qqmusic_get_vip_info" },
                { text: "每日签到", link: "/api/qqmusic_daily_sign" },
              ],
            },
            {
              text: "金币类",
              collapsed: true,
              items: [
                { text: "获取金币数量", link: "/api/qqmusic_get_coin_balance" },
                { text: "金币签到", link: "/api/qqmusic_coin_sign" },
              ],
            },
            {
              text: "歌曲类",
              collapsed: true,
              items: [
                { text: "搜索歌曲", link: "/api/qqmusic_search_song" },
                { text: "查询歌曲信息", link: "/api/qqmusic_get_song_info" },
                { text: "获取下载链接", link: "/api/qqmusic_get_song_url" },
              ],
            },
          ],
        },
        {
          text: "元宝",
          items: [
            {
              text: "登录相关",
              collapsed: true,
              items: [
                { text: "登录", link: "/api/yuanbao_login" },
                { text: "刷新登录票据", link: "/api/yuanbao_refresh_ticket" },
              ],
            },
            {
              text: "会话相关",
              collapsed: true,
              items: [
                { text: "获取模型列表", link: "/api/yuanbao_get_model_list" },
                { text: "创建会话", link: "/api/yuanbao_create_conversation" },
                { text: "删除会话", link: "/api/yuanbao_delete_conversation" },
              ],
            },
          ],
        },
      ],
      "/events/": [
        {
          text: "事件参考",
          items: [
            { text: "事件概述", link: "/events/" },
          ],
        },
        {
          text: "账号相关",
          items: [
            {
              text: "状态类",
              collapsed: true,
              items: [
                { text: "Bot 上线", link: "/events/bot_online" },
                { text: "Bot 离线", link: "/events/bot_offline" },
              ],
            },
          ],
        },
        {
          text: "好友相关",
          items: [
            {
              text: "消息类",
              collapsed: true,
              items: [
                { text: "好友消息", link: "/events/friend_message" },
                { text: "好友消息撤回", link: "/events/friend_recall" },
              ],
            },
            {
              text: "通知类",
              collapsed: true,
              items: [
                { text: "好友点赞", link: "/events/friend_like" },
                { text: "好友申请", link: "/events/friend_apply" },
                { text: "新增好友", link: "/events/friend_increase" },
                { text: "好友关系移除", link: "/events/friend_decrease" },
              ],
            },
          ],
        },
        {
          text: "群聊相关",
          items: [
            {
              text: "消息类",
              collapsed: true,
              items: [
                { text: "群聊消息", link: "/events/group_message" },
                { text: "群聊消息撤回", link: "/events/group_recall" },
              ],
            },
            {
              text: "通知类",
              collapsed: true,
              items: [
                { text: "入群申请", link: "/events/group_apply" },
                { text: "成员加入", link: "/events/group_increase" },
                { text: "成员退出", link: "/events/group_decrease" },
                { text: "成员禁言", link: "/events/group_mute" },
              ],
            },
          ],
        },
      ],
    },
    search: {
      provider: "local",
      options: {
        translations: {
          button: {
            buttonText: "搜索",
            buttonAriaLabel: "搜索文档",
          },
          modal: {
            displayDetails: "显示详细列表",
            resetButtonTitle: "清除搜索",
            backButtonTitle: "返回",
            noResultsText: "没有找到结果",
            footer: {
              selectText: "选择",
              selectKeyAriaLabel: "回车键",
              navigateText: "切换",
              navigateUpKeyAriaLabel: "向上键",
              navigateDownKeyAriaLabel: "向下键",
              closeText: "关闭",
              closeKeyAriaLabel: "Esc 键",
            },
          },
        },
      },
    },
    outline: {
      level: [2, 3],
      label: "本页内容",
    },
    docFooter: {
      prev: "上一页",
      next: "下一页",
    },
    returnToTopLabel: "返回顶部",
    sidebarMenuLabel: "目录",
    darkModeSwitchLabel: "外观",
    lightModeSwitchTitle: "切换到浅色模式",
    darkModeSwitchTitle: "切换到深色模式",
    footer: {
      message: "Meng Ka 开发文档",
      copyright: "Meng Ka",
    },
  },
});
