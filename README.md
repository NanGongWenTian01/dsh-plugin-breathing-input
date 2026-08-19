# dsh-plugin-breathing-input

DeepSeek Harness Web UI 的呼吸灯输入框增强插件（基于 Cordis 微内核架构开发）。

## 🌟 功能特性

- **✨ 动态呼吸光晕**：输入框获得焦点时呈现柔和、优雅的呼吸灯明暗交替效果（`2.4s ease-in-out`）。
- **🌗 双主题自适应**：完美兼容 DeepSeek 默认亮色模式与夜间暗色模式。
- **🔌 原生插件架构**：采用标准的 Cordis 插件协议，通过 `webServer.tapIndex` 零侵入式挂载与热生效。
- **⚙️ 支持自定义配置**：支持自由调节呼吸周期（`duration`）、呼吸灯颜色（`lightColor` / `darkColor`）以及开关（`enabled`）。

## 📁 插件目录结构

```
E:\DeepSeek Harness\dsh-plugin-breathing-input
├── package.json        # 插件元信息与依赖
├── lib/
│   ├── index.js        # Cordis 服务端 apply 入口与 tapIndex 注入逻辑
│   └── client.js       # 客户端动态样式挂载模块
├── scripts/
│   └── install.mjs     # 一键安装脚本（自动配置 ~/.dsh/profiles/web）
├── test.mjs            # 单元测试
└── README.md           # 插件使用文档
```

## 🚀 安装与启用

在插件目录下运行一键安装脚本：

```powershell
cd "E:\DeepSeek Harness\dsh-plugin-breathing-input"
node scripts/install.mjs
```

安装脚本会自动将本插件注册进 `~/.dsh/profiles/web/cordis.patch.yml` 与 `package.json`。

## ⚙️ 配置说明

在 `~/.dsh/profiles/web/cordis.patch.yml` 中支持如下参数微调：

```yaml
- insert:
    - id: ui-breathing-input
      name: 'dsh-plugin-breathing-input'
      config:
        enabled: true
        duration: '2.4s'
        lightColor: 'rgba(77, 171, 247, 0.8)'
        darkColor: 'rgba(116, 192, 252, 0.9)'
```
