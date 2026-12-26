---
sidebar_position: 5
---

# 加密与安全 {#encryption--security}

[在 Cadence 中打开“加密”设置](https://app.cadence.day/settings/encryption)（[这些链接如何运作](../intro.md#open-cadence)）

## 我的数据加密了吗？ {#is-my-data-encrypted}

一部分加密了，具体如下：

- **活动名称** 和 **笔记文字** 经过 **端到端加密**：在你的设备上加密，只有你已关联的设备才能读取。我们无法读取。
- **其余一切都不是端到端加密的**：你所记录小时的时间、每个小时属于哪项活动、活动的颜色和图标、模块和时刻的记录（例如心情，或一部电影的名称和评分），以及你的账户信息。

所有发往 Cadence 的流量都使用 TLS，我们的数据库服务商也会对存储的数据进行静态加密。

## Cadence 使用哪种加密？ {#which-encryption-does-cadence-use}

文字使用 AES-256-GCM 加密，每段文字的密钥通过 X25519 为你的每台设备分别封装。早期版本的旧格式仍可读取，并会升级。更多内容见[隐私与安全](/zh/docs/features/privacy-security#how-the-encryption-works)。

## 我的密钥在哪里？ {#where-are-my-keys}

在你 iPhone 的钥匙串中。每台设备都有自己的密钥。你的设备只会向 Cadence 发布公钥。你可以在 **设置 → 隐私 → 加密** 中查看。

## 如何在新设备上使用我的数据？ {#how-do-i-use-my-data-on-a-new-device}

将它关联起来：

1. 在新设备上登录。它会显示 **关联本设备** 和一个二维码。
2. 在已有你数据的设备上：**设置 → 加密 → 关联新设备**，然后扫描该二维码。
3. 请确认两台设备显示的代码相同，然后轻点 **确认并关联**。

## 为什么我会看到“无法解密”？ {#why-do-i-see-unable-to-decrypt}

你当前使用的设备没有加密那段文字时所用的密钥，通常是因为它还没有与你的另一台设备关联。请将它关联起来（见上文）。在这种状态下，Cadence 绝不会覆盖已加密的文字，所以关联之后它就能再次读取了。

## 如果我丢失了所有设备，会怎样？ {#what-happens-if-i-lose-all-my-devices}

你的加密密钥只保存在你的设备上。如果所有保存着密钥的设备都不在了，我们无法恢复你的活动名称和笔记文字。如果开启过云同步，所有不是端到端加密的内容仍保留在你的账户中。

## Cadence 的员工能看到我的数据吗？ {#can-cadence-employees-see-my-data}

看不到你的活动名称或笔记文字。你同步到账户中、且不是端到端加密的数据受访问控制保护，但在我们的服务器上从技术上讲是可读的。（支持人员在 App 中能看到什么，见上文的说明。）你从未同步的数据则根本不在我们的服务器上。

## 位置或健康数据加密了吗？ {#is-location-or-health-data-encrypted}

它们从不离开你的 iPhone，所以不会以任何形式上传。在设备上，它们由 iOS 保护。请参阅[位置与健康](/zh/docs/faq/location-health)。

## 支持人员可以查看我的 App 吗？ {#can-support-look-at-my-app}

从 0.14.0 版起，只有在你允许时才可以，且仅限一段有限的时间。该视图是只读的，绝不会显示活动名称、笔记或你在模块中输入的内容。请参阅[在 App 中获取帮助](./troubleshooting.md#getting-help-in-the-app)。

## 我的数据会与第三方共享吗？ {#is-my-data-shared-with-third-parties}

我们不会出售你的数据，也不会为广告而共享。我们使用少数几家服务提供商来运行 Cadence（登录、数据库、分析、诊断，以及从 0.14.0 版起的订阅状态），详见[隐私政策](/zh/docs/legal/privacy#service-providers)。

## 如何报告安全问题？ {#how-do-i-report-a-security-issue}

请发邮件至 [admin@cadence.day](mailto:admin@cadence.day)，附上说明和重现步骤。请不要公开发布。
