# VPace · Windows 视频遥控器

用一套全局快捷键控制网页视频、哔哩哔哩客户端、PotPlayer 和 mpv。支持悬浮胶囊、连续播放倍速记忆和本地学习统计。

[访问 VPace 官网与安装教程](https://seven-xiaoen.github.io/VPace-Releases/) · [下载最新 Windows x64 安装包](https://github.com/SEVEN-XIAOEN/VPace-Releases/releases/latest) · [历史版本与更新说明](https://github.com/SEVEN-XIAOEN/VPace-Releases/releases)

## 安装与升级

1. 在正式发行页的 Assets 下下载名称为 VPace-Setup-版本号.exe 的安装程序。首次安装选择自己的目录，升级时请退出旧版并沿用原目录。无须下载 Source code 压缩包。
2. 从 0.9.2 起可在「设置 → 软件更新」检查正式版并一键更新。从 0.9.4 起，安装版默认启动后及每 30 分钟查询 GitHub，可随时关闭。仅在点击更新后下载，安装期间程序短暂退出。请先保存正在编辑的设置。
3. 浏览器控制需单独加载扩展。进入「播放器与连接 → 浏览器」，复制扩展目录，在 Chrome 或 Edge 的扩展管理页开启开发者模式并加载已解压的扩展。旧版首次升级到 0.5.0 时，请重新加载扩展一次并按浏览器提示确认权限。以后扩展会尝试自动重载并恢复已打开的普通网页。

## 数据与验证

更新检查会连接 GitHub，不附带播放记录、视频标题、字幕或个人配置。扩展仅在授权页面运行内置脚本，通过本机桥接与 VPace 通信。更新清单使用 Ed25519 签名，客户端验证签名和安装包 SHA-256。Windows 安装程序暂未使用 Authenticode 证书签名。首次安装请核对仓库地址和发行页列出的摘要。

本仓库提供官网下载页面、安装包与更新信息。