# 🏮 Diaspora-Friendly Lunar Calendar & Clock (PWA)
# 🏮 侨胞友好型农历时钟与月历 (PWA)

[![Calendar rotation test](https://github.com/ytlim1/ChineseClockCalendar/actions/workflows/rotation.yml/badge.svg?branch=main)](https://github.com/ytlim1/ChineseClockCalendar/actions/workflows/rotation.yml) [![Calendar version consistency](https://github.com/ytlim1/ChineseClockCalendar/actions/workflows/versions.yml/badge.svg?branch=main)](https://github.com/ytlim1/ChineseClockCalendar/actions/workflows/versions.yml)

A minimalist, elegant, and highly functional Progressive Web App (PWA) designed for the global Chinese diaspora. This tool bridges traditional Chinese timekeeping with modern life, offering seamless localization across Simplified Chinese, Traditional Chinese, and English.

这是一个极简、优雅且功能强大的渐进式 Web 应用 (PWA)，专为全球华人侨胞设计。该工具将传统时辰与现代生活相结合，支持简体中文、繁体中文和英文的无缝切换。

**🔗 Live Demo / 访问链接:** [https://ytlim1.github.io/ChineseClockCalendar/](https://ytlim1.github.io/ChineseClockCalendar/)

---

### Rotating artwork / 轮换背景

Backgrounds change every minute by local clock time. Normally, two seasonal paintings are followed by one painting of the current lunar year’s animal. On days 1–15 of the first regular lunar month, seasonal and zodiac paintings alternate. The seasons stay in order, and the animal alternates between ink and festive styles. Browsing other months does not affect the rotation. The English and Chinese headings follow the same lunar year.

背景按设备本地时间每五分钟轮换一次。平时每两幅四季风景画之后展示一幅当年生肖画。农历正月初一至十五，风景画与生肖画逐幅交替展示。风景画按春夏秋冬的顺序循环，生肖画则在水墨和喜庆两种风格之间轮换。浏览其他月份不会改变轮换顺序。中英文生肖年份同步更新。

The service worker caches the 28 local WebP files on the first successful online installation or update. Keep the calendar online until caching finishes. A missing image leaves the current painting or theme colour in place. Enable reduced motion on your device to disable background fades.

首次在线安装或更新成功后，应用会缓存全部 28 张本地 WebP 图片。缓存完成前请保持联网。图片加载失败时，保留当前背景或主题底色。开启设备的「减少动态效果」即可停用背景渐变。

### Phone portrait view (v14) / 手机竖屏显示（v14）

On smaller phones in portrait orientation, both zodiac paintings extend across the screen beneath the calendar. The compact layout leaves extra room for the artwork. If the monthly calendar is expanded, scroll down to view the painting below it. Desktop and landscape layouts are unchanged.

手机竖屏显示时，水墨和喜庆生肖画均可在日历下方铺满屏幕宽度。较小的屏幕采用更紧凑的布局，为画作留出更多空间。展开月历后，向下滚动即可欣赏下方的生肖画。五分钟轮换规则、桌面及横屏布局保持不变。

### 💡 Preview / 预览

| 简体中文 (Simplified) | 繁體中文 (Traditional) | English (English) |
| :---: | :---: | :---: |
| ![Simplified Mode](screenshot_simp.png) | ![Traditional Mode](screenshot_trad.png) | ![English Mode](screenshot_en.png) |

---

### ✨ Key Features / 核心功能

* **🌍 Tri-Language Localization / 三语本地化**: 
    * Seamlessly switch between **Simplified**, **Traditional**, and **English**.
    * 支持一键在**简体**、**繁体**和**英文**模式之间切换。
* **🕰️ Real-time Traditional Timekeeping / 实时传统时辰**: 
    * Displays Gregorian time alongside the **12 Shichen (时辰)**. 
    * **New:** Date headers now feature full day labels (e.g., 礼拜三 / 禮拜三).
    * 同步显示公历时间与**十二时辰**。日期标题现支持完整星期显示（如：礼拜三）。
* **📅 Intelligent Monthly Calendar / 智能交互月历**: 
    * **Smart Tooltips (En Mode Only)**: Hover over highlighted Solar Terms or Festivals in English mode to see translated names. Tooltips are hidden in Chinese modes to keep the UI clean.
    * **智能提示（仅限英文模式）**: 在英文模式下，悬停在高亮的节气或节日上可查看翻译。中文模式下自动隐藏提示，保持界面清爽。
    * **Unified Highlights**: Significant dates and Solar Terms remain highlighted across all three modes.
    * **统一高亮**: 节日与二十四节气在所有语言模式下均保持高亮。

---

### 📲 Mobile Installation / 手机安装指南 (PWA)

#### **For iPhone (Safari) / 苹果 iPhone（Safari）**

1. **Open**: Visit the [Lunar Calendar & Clock](https://ytlim1.github.io/ChineseClockCalendar/) in Safari.\
   **打开**：使用 Safari 浏览器访问农历时钟与月历。
2. **Share**: Open Safari's Share menu (the square with an upward arrow).\
   **分享**：打开 Safari 的分享菜单（带向上箭头的方框）。
3. **Add to Home Screen**: Choose **Add to Home Screen**. If the **Open as Web App** switch is available, turn it on for the app-style experience.\
   **添加到主屏幕**：选择“添加到主屏幕”。如有“作为网页 App 打开”选项，请开启，以独立网页应用的方式使用。
4. **Confirm**: Tap **Add**. Open the new icon from your Home Screen while still connected to the internet.\
   **确认**：点击“添加”，然后在保持联网的情况下，从主屏幕点击新图标打开日历。

#### **For Android (Chrome) / 安卓手机（Chrome）**

1. **Open**: Visit the [Lunar Calendar & Clock](https://ytlim1.github.io/ChineseClockCalendar/) in Chrome.\
   **打开**：使用 Chrome 浏览器访问农历时钟与月历。
2. **Menu**: Tap the three-dot menu beside the address bar.\
   **菜单**：点击地址栏旁的三个点。
3. **Add**: Choose **Install and create shortcut** or **Add to Home screen**, depending on your Chrome version. Select **Install** if it is offered; otherwise create a shortcut. A shortcut may reopen the calendar in Chrome rather than as a standalone app.\
   **添加**：根据 Chrome 版本，选择“安装并创建快捷方式”或“添加到主屏幕”。如有“安装”选项，请选择安装；否则创建快捷方式即可。快捷方式可能会在 Chrome 中打开日历，而非独立应用。
4. **Confirm**: Follow the on-screen instructions, then open the new icon while still connected to the internet.\
   **确认**：按照屏幕提示完成添加，然后在保持联网的情况下点击新图标打开日历。

**Offline use / 离线使用：** On either device, allow the first online load or update to finish before trying offline. Once caching succeeds, the calendar and all 28 paintings can be used without a connection. If a new version is not yet visible, reopen it online and allow the update to finish.

首次在线打开或更新时，请保持联网，直至缓存完成。缓存成功后，离线时也可使用日历及欣赏全部 28 幅画作。如尚未看到新版本，请联网重新打开并等待更新完成。

---

### 🛠️ Technical Stack / 技术栈

* **Algorithm Engine / 核心算法**: [lunar-javascript](https://6tail.cn/calendar/api.html).
* **Frontend / 前端**: Vanilla JavaScript (ES6+), HTML5, CSS3.
* **PWA**: `manifest.json` & Service Workers for offline access.

---

### 📄 License / 开源协议
This project is open-source and available under the **MIT License**.
本项目基于 **MIT 协议** 开源。
