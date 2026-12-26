---
title: "微信静默登录助手"
published: 2026-12-26
description: "WeChatQuietLogin · 登录 Windows 后，帮已授权的微信账号点击「进入微信」，完成后自动退出。"
image: "../../assets/cunchao/PanelPreview.png"
tags: ["Windows 10 / 11", "免安装", "v1.0.0"]
status: "published"
link:
  - label: "下载免安装版"
    icon: "material-symbols:download-rounded"
    value: "https://github.com/cunchao-xu/WeChatQuietLogin/releases/latest/download/WeChatQuietLogin.zip"
  - label: "版本与校验值"
    icon: "material-symbols:history"
    value: "https://github.com/cunchao-xu/WeChatQuietLogin/releases/latest"
  - label: "查看源码"
    icon: "fa7-brands:github"
    value: "https://github.com/cunchao-xu/WeChatQuietLogin"
---

*上图使用模拟日志。程序包含五套主题，图中为默认的 GPT 龙娘。*

## 这台电脑能用吗？

适合已在本机授权、启动微信后会停在「进入微信」按钮的个人电脑。需要 Windows 10 或 11、.NET Framework 4.8 及以上的 4.x 版本，以及官方微信桌面客户端。

**扫码、手机确认和重新授权仍然要自己完成。** 这是非官方辅助工具，仅限本人或获得授权的账号与设备。公共或多人共享的电脑请勿开启自动登录。

## 第一次使用

1. **下载并全部解压。** 选择上方「下载免安装版」，把 `WeChatQuietLogin.zip` 解压到长期保留、可写入的目录。看到 `src` 和 `build.ps1` 说明下载的是源码，请到发布页的 Assets 里找到同名 ZIP。
2. **先做一次检测。** 打开微信，保持登录窗口可见，再双击 `WeChatQuietLogin.exe`，点「一键测试」。测试只检查当前窗口，不会点击登录。
3. **开启自启动。** 确认能找到按钮后，打开「开机自启动」。下次登录 Windows 桌面时助手会静默运行，微信本身的窗口仍可能显示。「安装」只用于登记程序和开始菜单入口。

## 安全与排查

程序没有商业代码签名。遇到未知发布者提示时，先确认来源和发布页提供的 SHA-256 校验值，保留系统安全防护。没有自动登录时，先点「查看全部」查看本机日志，再按 [一键测试结果排查](/posts/wechat-check/)。

## 暂停或移除

临时停用时关闭「开机自启动」。要删除程序时先在面板里卸载，确认自启动已关闭，再按需备份配置和日志，最后删除解压目录。

[完整使用手册和免责声明](https://github.com/cunchao-xu/WeChatQuietLogin#readme) · [历史版本](https://github.com/cunchao-xu/WeChatQuietLogin/releases)
