---
title: 自建与分发
outline: deep
---

# 自建与分发

> 想基于这个 App 适配你自己的 Discuz 论坛？这里是必须改的四件事和必须守的一条许可证。

## 一条不可绕过的前提

本项目是 **GPLv3**。Fork / 修改 / 分发时：

- 保留版权声明与 `LICENSE`（GPLv3 全文）；
- 你的版本也以 GPLv3 发布，并提供源代码；
- 在 README 或关于页注明上游仓库与原始地址。

建议在 README 写明：`本分支源自 qcxs/mtbbs_app，基于 GPLv3 许可。`

## 要改的四件事

### 1. 站点信息

在 `lib/config/site_config.dart` 里把预置站点换成你的论坛地址（名称、host、字符集、头像模板等）。`assets/config/sites.json` 是运行时的站点与快捷链接配置，两者不要混。

### 2. 站点画像

站点之间的"非通用差异"集中在 `lib/config/site_profile.dart`（是否支持 Markdown、是否有圈子、字符集）。新增一个已适配站点 = 加一个常量，而不是在各处写 `host == ...`。

### 3. Android 应用标识

`android/app/build.gradle.kts` 里的 `applicationId`（当前是上游的应用 ID）。**Fork 后必须改成你自己的**，否则与官方包冲突：同设备无法共存，也无法覆盖升级。

debug / beta 变体自带 `.debug` / `.beta` 后缀，可与正式版共存。

### 4. 更新检查指向你自己

打包脚本有个 `-Repo` 参数：

| 你的情况 | 传什么 |
|---|---|
| 自己在 GitHub 发 Release | `-Repo <你的 owner/repo>` |
| 不发 Release，只是自用 | **不要传**（App 就不会检查更新，避免误装上游包） |
| 想跟上游 | `-Repo qcxs/mtbbs_app` |

判断"有没有新版"用的是 Release 发布时间与包构建时间的比较，所以 **Release 必须发在你自己的仓库**才判得准。

## 打包与发布

- 版本名来自 `pubspec.yaml`（本地）或 CI 的 `tag` 输入；构建号取 git 提交数。
- Windows 本地打包需要 Visual Studio **2022**（不要用 2026，工具链会报错）。
- GitHub Actions 的 Release 是**手动触发**：`tag` 留空 = 只打包不上架；填 `v1.0.0` = 构建并发布。
- 未配置签名密钥时使用仓库内置的**公开测试签名**（与 MT 管理器补签同一张证书），跨次构建可覆盖安装；正式分发请配置自己的签名，用户需卸载重装一次。

产物命名（后缀匹配，不强求前缀）：

```
MTBBS_android_<版本>_arm64-v8a.apk
MTBBS_windows_<版本>_x64_setup.exe
MTBBS_windows_<版本>_x64_portable.zip
```

## 适配别的 Discuz 站点

不是所有模板都长一样。适配意味着**解析器要能读懂那套 DOM**：

1. 先用内置浏览器打开目标页面，确认是克米模板、标准 Discuz，还是别的第三方模板。
2. 移动模板 / 桌面模板分别验证（很多站点两套结构完全不同）。
3. 解析失败的处理路径见[页面改版了怎么办](/fork/parse-fix)——先看诊断，再决定是加热替换规则还是改内置解析。

## 相关

- [解析与热替换](/fork/parse-fix)
- [安装与更新](/guide/install)：版本规则与签名
- [已知限制](/appendix/known-issues)