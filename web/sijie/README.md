# 拾四时 · 二十四节气丝巾纹样工坊

这是独立静态网页，不改动仓库里的 Unity 项目。用新版 Chrome / Edge 打开 `src/index.html`，或在本目录运行 `python -m http.server 8000`，访问 `http://localhost:8000/src/`。

## 成巾图册

导航栏点「佩戴图册」。24 个节气各有平铺、佩戴、包柄系巾、挂墙装裱和大方巾裙五张效果图。每款都可按用途比较并进入定制。大方巾裙可带入 140 × 140 cm 概念定制单，报价待实际打样确认。

- 120 张 WebP 位于 `src/assets/showcase/`，每个节气五种用途。
- 数字模拟：同一版 V5 原 SVG 轮廓的当前默认配色，直接用作材质纹理。模特和丝绸场景由图像生成辅助，光泽、褶皱、卷边与纹理投射由程序合成。没有实拍、打样或订单。
- 四季采用松结侧系、头巾、斜披、外套垂系四种造型，季内随对应节气替换原纹样。图册显示各节气的默认方案，不是用户自定义方案的实时试戴。
- 文案来自已有节气条目；未添加新产品规格或保证。

## 离线与验证

- 单文件（需 Pillow，内嵌精简版预览）：`python qa/build_offline.py src/index.html sijie-offline.html`
- 24 款原轮廓和位置校验：`node qa/verify-preserved.cjs`
- 120 张展示图完整性校验（需 Pillow）：`python qa/verify_showcase.py`

外部参考截图、原始素材订单、私人图片均未包含。
