# CONSTELLATIONS · 数学群星

一座关于数学思想的交互式三维观测站。完整收录 **300 位数学家、132 项理论与成果、1,093 条关系**，从欧拉到当代数学。

[打开数学群星](https://galois37.github.io/mathematical-constellations/)

午夜蓝星场、按学科着色的柔和辉光、八面体理论节点、磨砂面板与中英文衬线排版。Three.js / 3d-force-graph 为主渲染器；WebGL 不可用时自动使用同一三维力导向坐标的 Canvas 透视渲染器，仍支持旋转、缩放、平移、悬停和相机漫游。

## 启动

需要 Node.js 22.12+（推荐 24）与 npm。Python 数据校验器需要 Python 3.10+，只用标准库。

```bash
npm ci
npm run dev
```

打开终端显示的 Vite 地址。不要直接双击 `index.html`：ES 模块、JSON 与字体资源需要 HTTP 服务。

构建静态部署包：

```bash
npm run validate
npm test
npm run build
npm run preview
```

`dist/` 可放到 GitHub Pages 或其他静态托管平台。Vite `base: './'` 兼容项目子路径，无需修改资源根路径。所有应用 JavaScript 与 KaTeX 字体均打包到本地；Google Fonts 为可选字体增强，离线时使用系统衬线与中文字体回退。

## 如何探索

- **思想星图**：球形是数学家，八面体是理论，连线区分相关研究、创立、证明、推广及理论关联。
- **学术谱系**：博士导师指向学生，光点沿传承方向流动。可以分别关闭学术影响与合作交流，只保留博士师承。
- **时间长河**：横轴按人物出生年份、理论代表性形成或发表年份排列，纵向按主要分支分带。
- **搜索**：支持中文、英文、去重音以及轻微英文拼写误差；包含常见中译名别名。按 `/` 聚焦，方向键选择，Enter 漫游。
- **学科筛选**：点击切换；Shift 点击仅保留该分支。双滑块调整年代。
- **双向漫游**：点击节点打开详情；点击导师、学生、合作者、理论标签继续飞转。页面 URL 保存所选节点，可复制分享。
- **锁定星群**：右键点击星点或使用详情的锁定按钮，固定它和相邻连线的高亮。左键继续打开其他详情。再次右键同一星点、按 Esc 或点击状态条中的「解除锁定」即可释放。切换视图时保留详情、锁定和筛选。当前视图或筛选隐藏星点时，状态条会提示，星点重新可见后恢复高亮。
- **视角**：左键旋转、滚轮缩放、右键拖动平移；触屏单指旋转、双指缩放与平移。右侧控件可重置、自动旋转或隐藏标签。打开详情时，相机在抽屉外的区域构图。
- **可访问性**：关键控件可键盘操作；搜索与关系标签提供非画布导航；遵循 `prefers-reduced-motion`。

## 完整数据

数据以真实记录落地，没有省略号占位、自动凑数的人物或为连通性捏造的师承。

| 数据 | 数量 |
| --- | ---: |
| 数学家 | 300 |
| 理论与成果 | 132 |
| 博士师承 | 126 |
| 学术影响 | 32 |
| 合作与学术交流 | 40 |
| 人物与成果关联 | 712 |
| 理论之间关联 | 183 |
| 总关系 | 1,093 |

完整网络及思想星图都只有一个连通分量，共 432 个节点，无孤立点。谱系视图保留没有收录到博士关系的人物；不会把研究主题相近或通信交流改标为博士师承。

所有 300 位人物都有唯一的 Wikidata QID、可解析的 Wikipedia 词条、实际核对的生卒信息和原创中文贡献摘要。132 个理论均有可解析的百科链接和 KaTeX 公式；131 个具有对应概念的独立 QID。几何表示论链接到明确标注的代表性 Satake 条目，不将两者错误等同。

节点大小依据本图中的关系数量、收录的博士后代数和成果数，经对数压缩映射；不声称是客观影响力排名或 Erdős 数。学科颜色表示主要领域，而非排他的学术分类。

详细来源、历史例外和字段语义见 [docs/DATA_SOURCES.md](docs/DATA_SOURCES.md)。可机器读取的完整导出位于 `public/data.json`。

## Wikidata 校准

默认完整预置数据来自 `src/data.js`，由三个显式模块组成：

| 文件 | 内容 |
| --- | --- |
| `src/data/people.js` | 完整 300 位人物 |
| `src/data/theories.js` | 完整 132 个理论、公式、条件、别名 |
| `src/data/relations.js` | 完整 1,093 条关系与来源 |
| `src/data.js` | 聚合入口与数据说明 |
| `public/data.json` | 可直接供前端与 Python 消费的完整导出 |

前端启动时优先读取同目录的 `data.json`；网络读取失败时使用完整打包预置。`npm run build` 保留已存在的 `public/data.json`，因此不会覆盖抓取脚本的更新。

首次导出或明确恢复预置数据：

```bash
npm run export:data
```

仅检查结构，不访问网络：

```bash
python fetch_wikidata.py --input public/data.json --validate-only
```

真实抓取全部人物并更新前端 JSON：

```bash
python fetch_wikidata.py --input public/data.json --output public/data.json --report wikidata-report.json
npm run build
```

先审计，保持输入与输出不变：

```bash
python fetch_wikidata.py --input public/data.json --dry-run --report wikidata-report.json
```

本地已有抓取缓存时可以重放：

```bash
python fetch_wikidata.py --input public/data.json --offline --dry-run
```

脚本分批查询 `P184`（博士导师）、`P737`（受其影响）、`P800`（代表作品），保留原始声明 ID、引用及查询日期。P184/P737 从被指导或受影响者指向源头；前端导出反转方向，表示导师至学生、影响来源至受影响者。P800 可能是书籍，不会一概转换为定理。

抓取器包含缓存、限速、重试、分页、唯一性校验、悬空关系检查、谱系环检测及原子文件写入。历史上“私人指导”“荣誉学位”“通信合作”被误记为 P184 的记录通过明确人工修订保留，不被后续更新覆盖。缺失声明只记入审计报告，不擅自删除已有关系。日期冲突默认报告；使用 `--apply-dates` 才应用无歧义差异。

## 模块结构

```text
index.html
src/
  app.ts                  搜索、筛选、详情、键盘交互、数据加载
  graph.ts                Three.js / WebGL 主渲染器
  canvas-graph.ts          无 WebGL 时的三维透视兼容渲染器
  style.css               全部响应式视觉与组件样式
  catalog.js              学科、模糊搜索、筛选与图指标
  types.ts                节点、关系、筛选类型
  data.js                 完整数据聚合
  data/people.js
  data/theories.js
  data/relations.js
public/data.json
fetch_wikidata.py
scripts/export-data.mjs
scripts/validate-data.mjs
tests/catalog.test.mjs
.github/workflows/deploy.yml
```

## 发布到 GitHub Pages

仓库的 Pages 发布来源为 **GitHub Actions**。推送到 `main` 或手动触发部署工作流后，GitHub Actions 会安装依赖、校验数据、运行测试，再构建并发布 `dist/`。Vite 使用相对资源路径，同一构建可部署到 `/mathematical-constellations/` 或域名根目录。

[查看部署记录](https://github.com/Galois37/mathematical-constellations/actions/workflows/deploy.yml)

GitHub 的官方流程说明：[Using custom workflows with GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)。

## 校验范围

`npm run validate` 检查数据规模、字段、引用 URL、重复节点与关系、悬空边、孤立点、连通分量、博士谱系有向环以及全部理论公式的 KaTeX 解析。

`npm test` 覆盖中英模糊搜索、筛选后端点完整性、博士关系隔离和多路径后代计数。构建执行 TypeScript 静态检查。实际浏览器检查包括三个视图、中文与英文搜索、关系跳转、KaTeX 详情及筛选空状态。

透视兼容渲染器沿用三维力学布局和相机交互。WebGL 渲染、浏览器验收及历次验证详见 [docs/VERIFICATION.md](docs/VERIFICATION.md)。

## 来源与许可

- [Wikidata P184](https://www.wikidata.org/wiki/Property:P184)、[P737](https://www.wikidata.org/wiki/Property:P737)、[P800](https://www.wikidata.org/wiki/Property:P800)
- [Mathematics Genealogy Project](https://mathgenealogy.org/)
- [MacTutor History of Mathematics](https://mathshistory.st-andrews.ac.uk/)
- [3d-force-graph](https://github.com/vasturiano/3d-force-graph)、[Three.js](https://threejs.org/)、[KaTeX](https://katex.org/)

应用代码与原创中文说明采用 MIT；Wikidata 结构化事实采用 CC0。Wikipedia 条目仅提供链接，不分发其原文。第三方软件与字体保留各自许可。
