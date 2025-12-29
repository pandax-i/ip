# NET.CITIZEN | 网络公民终端

![License](https://img.shields.io/badge/license-MIT-green) ![Status](https://img.shields.io/badge/status-biohazard-red)

**[中文](#chinese) | [English](#english)**

---

<a name="chinese"></a>
## 🇨🇳 中文

### 简介
**NET.CITIZEN（网络公民终端）** 是一款赛博朋克风格的网页版网络环境检测工具。它通过沉浸式的科幻界面，帮助用户实时可视化数字足迹并评估网络安全风险。
### 🟢 实时演示
**👉 [Live Demo: https://ip.shanku.lol/](https://ip.shanku.lol/)**

### ✨ 主要功能
- **身份与风险核验**：自动检测公网IP、运营商、ASN信息，并智能判定当前网络环境是真人住宅IP还是代理/机器人节点。
- **隐私泄露检测**：实时检测 WebRTC 和 DNS 泄露情况，保障连接匿名性。
- **全球连接态势**：在交互式地球上可视化当前网络节点的连接状态。
- **实时链路监控**：对全球主要节点（百度、Google、GitHub等）进行主动延迟测试。
- **沉浸式体验**：全套赛博朋克视觉设计，配合机械音效，通过浏览器模拟黑客终端体验。

### 🚀 使用方法
1.  **克隆项目**：
    ```bash
    git clone https://github.com/your-username/net-citizen.git
    ```
2.  **运行**：直接在浏览器中打开 `index.html` 即可，无需编译。
3.  **配置**（可选）：
    - 建议在源码中将 `IPINFO_TOKEN` 替换为您自己在 [ipinfo.io](https://ipinfo.io/) 申请的 Token，以获得更高的查询限额。

### 🛠 技术栈
- **核心**：原生 HTML5, CSS3, JavaScript (ES6+)。
- **地图组件**：Leaflet.js + CartoDB Dark Matter 底图。
- **数据源**：IPinfo API 及多个网络连通性测试端点。

---

<a name="english"></a>
## 🌐 English

### Introduction
**NET.CITIZEN** is a Cyberpunk-style network environment detection dashboard. It allows users to visualize their digital footprint and assess network security risks in real-time through an immersive, sci-fi interface.
### 🟢 Live Demo
**👉 [Live Demo: https://ip.shanku.lol/](https://ip.shanku.lol/)**

### ✨ Features
- **Identity & Risk Analysis**: Automatically detects IP address, ISP, ASN, and determines if the current connection is residential or a proxy/bot.
- **Privacy Leak Detection**: Real-time checking for WebRTC and DNS leaks to ensure connection anonymity.
- **Global Network Situational Awareness**: Visualizes current node connections on an interactive global map.
- **Link Monitor**: Active latency monitoring to major global hubs (Google, Baidu, GitHub, etc.).
- **Immersive Experience**: Full Cyberpunk visual design coupled with mechanical sound effects for a "hacker terminal" feel.

### 🚀 Usage
1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/net-citizen.git
    ```
2.  **Open**: Simply open `index.html` in any modern browser. No build process required.
3.  **Configuration** (Optional):
    - Replace the `IPINFO_TOKEN` in the source code with your own token from [ipinfo.io](https://ipinfo.io/) for higher request limits.

### 🛠 Tech Stack
- **Core**: Vanilla HTML5, CSS3, JavaScript (ES6+).
- **Map**: Leaflet.js with CartoDB Dark Matter tiles.
- **Data**: IPinfo API, various connectivity endpoints.
