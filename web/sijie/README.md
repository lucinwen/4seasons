# 拾四时 · 24 节气丝巾纹样工坊

这个目录是独立的静态网页。主仓库的 Unity 项目不需要重新导入或构建。

- 体验网页：用 Chrome 或 Edge 打开 `src/index.html`；也可在此目录运行 `python -m http.server 8000`，然后打开 `http://localhost:8000/src/`。
- 打包成单 HTML：`python qa/build_offline.py src/index.html sijie-offline.html`。
- 纹样一致性回归：在本目录用 Node.js 运行 `node qa/verify-preserved.cjs`。

这版沿用 V5 的满铺矢量底纹、中心折纹、花枝位置和卷边，移除了新增色带与通用白色圆章。24 款可独立开关组件、换色、自由拼合和下载 SVG / PNG。V5 配色可切回，但不会恢复误加的图标。购买区只是定制流程演示，不收款或收集地址。

纹样底稿为本项目 AI 辅助插画，网页使用其矢量译本。外部参考图与对比截图不在此公开分支。
