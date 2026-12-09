# 数据来源与关系语义

本项目内置 **300 位数学家、132 个理论或定理节点**。所有人物都有独立编写的中文贡献摘要、真实身份、出生年份、Wikipedia 词条与 Wikidata 身份标识。数据覆盖欧拉时代至当代，包含八个用于导航的主分支；主分支并不表示一个人的全部研究领域。

首版整理与在线查询日期：**2026-12-08**。节点和关系上的 `sourceChecked`、`checkedAt`、`sourceUrl`、`wikidataSource` 与 `statementId` 可以追溯查询与解释依据。年份是年级精度，不显示未经统一校准的月日。

## 内置数据的生成与核对

1. 人物名单明确列出 300 个不同的人，没有由模板复制的占位人物。通过英文 Wikipedia 的规范标题、重定向与 `pageprops.wikibase_item` 解析身份，再读取 Wikidata 实体。
2. 300 个人物 QID 均检查为人类实体，排除同名消歧义页。出生与逝世年份对照 `P569`、`P570`；构建期间纠正了数条过时的在世状态。
3. 理论节点的规范页面逐条查询；131 个节点有确切的理论 QID。“几何表示论”没有直接对应的英文 Wikipedia 页面，链接明确标为其代表实例 **Satake 对应**，不把这两个概念当作同一实体。
4. 代表公式使用 KaTeX 解析校验。`formulaNote` 补充定理假设、量词及示意式的解释；理论的 `year` 是具有代表性的历史里程碑，不表示该主题由一个人在该年独立创立。
5. 人物—成果关系逐条显式映射：全体 300 人都有至少一项相关工作，没有“同一分支就自动连边”的规则。摘要与关系角色为本项目编写的释义，不是批量复制百科正文。
6. 学术关系读取 Wikidata 非弃用的 `P184` 与 `P737` 声明。原始声明 ID、查询日期、参考 URL 和参考条数在关系中保留。具有参考资料的声明也可能存在历史解释问题，因此另外处理下列学位例外。

在首次完整构建中共有 1,093 条关系：712 条人物—成果联系、183 条理论联系、126 条博士导师关系、32 条学术影响、40 条合作或直接学术交流。132 个理论均可从网络中的其他节点到达，完整图没有孤立节点。

其中 **194 条边有直接读取的 Wikidata 声明记录**：160 条来自 `P184` / `P737`，另有 34 条人物—理论关联由完整 SPARQL 核对得到确切的 `P800` 实体匹配。后者使用 `verificationScope: "entity-association"`：P800 支持“代表性工作”这一关联，具体的“提出猜想”“证明”“推广”等角色仍依据人物传记和原本的历史解释。

**纯博士谱系可以包含多个连通分量。** 缺失某个导师通常意味着此人不在这份 300 人选集内，或来源未收录该关系，不表示其没有导师。概念视图通过真实研究联系提供整体连通性，不为合并谱系而虚构博士关系。

## 关系的方向和含义

| `type` | 方向 | 含义 |
| --- | --- | --- |
| `advisor` | 导师 → 学生 | 博士论文指导关系；对应 `P184` 的反向展示。 |
| `influence` | 影响者 → 受影响者 | 理论影响、学习或非博士形式的指导；不能当作博士谱系。 |
| `collaborator` | 存储一个方向，语义对称 | 合作研究、共同工作或已说明的直接数学交流；角色文字明确具体关系。 |
| `contribution` | 人物 → 理论 | 创立、证明、推广或明确标注的相关研究。关联不等于独立创立。 |
| `theory-link` | 导航联系 | 两项理论的数学联系；不是历史因果断言，也不是博士传承。 |

节点大小使用**当前选集内的博士后代数和成果联系数**构造展示权重，不声称是完整学术影响力排行榜，也没有伪造 Erdős 数。选集外的后代不计入该展示权重。

## 历史学位的人工解释

Wikidata 的 `P184` 并不是自动正确的历史判定器。有些来自学术谱系的早期师承记录与现代博士论文指导并不等价。本项目保留原来的 `P184` 及来源，但调整展示类型。

| 原始记录 | 展示方式 | 依据与解释 |
| --- | --- | --- |
| Hardy → Ramanujan | 合作与研究指导 | Ramanujan 于 1916 年获得 Cambridge 的研究型 BA；不把这一记录直接标成现代博士关系。[MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Ramanujan/) |
| Littlewood → Ramanujan | 学术影响与研究指导 | 同一历史学位背景；保留教学与研究交流。[MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Ramanujan/) |
| Gauss → Sophie Germain | 通信与数学交流 | Germain 没有博士学位，其与 Gauss 的关系通过数学通信建立。[MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Germain/) |
| Fourier / Poisson → Dirichlet | 学术指导 | Dirichlet 获得荣誉博士；巴黎期间的学习关系不作为论文博士关系。[MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Dirichlet/) |
| d’Alembert → Laplace | 学术指导与支持 | 保留 18 世纪的指导与支持关系，不直接等同现代博士指导。[MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Laplace/) |
| Lagrange → Fourier | 学术指导 | 历史上的学习关系单独表达。[MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Fourier/) |
| Lagrange / Laplace → Poisson | 学术指导 | 综合理工学院的教师与研究指导关系单独表达。[MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Poisson/) |
| Lie → Élie Cartan | 理论影响 | Cartan 在巴黎撰写博士论文；Lie 的访问与思想影响采用较保守的关系分类。[MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Cartan/) |

这些例外存有 `originalProperty: "P184"` 与 `interpretationNote`，更新脚本会继续保留。Galois 没有被赋予虚构的博士导师。Noether 的论文导师不因她后来与 Hilbert 合作而被改为 Hilbert。

## Wikidata 更新脚本

`fetch_wikidata.py` 仅依赖 Python 3.10 及以上版本的标准库，无须安装额外包。脚本以完整预置数据为底稿，在线核对后输出相同的 `{ metadata, nodes, links }` 结构。

```bash
# 无网络地检查完整图：数量、唯一 ID、边端点、重复边、孤立点与博士谱系环。
python fetch_wikidata.py --input public/data.json --validate-only

# 在线核对全部人物，并保持中文摘要、理论节点、来源和历史解释。
python fetch_wikidata.py --input public/data.json --output public/data.json

# 先查看审计结果，不替换数据；可用 --limit 做小批次检查。
python fetch_wikidata.py --input public/data.json --dry-run --limit 12

# 已有相同请求缓存时，可以离线重放核对。
python fetch_wikidata.py --input public/data.json --output public/data.json --offline

# 日期不一致默认记录在报告中；审核后可显式采用唯一日期值。
python fetch_wikidata.py --input public/data.json --output public/data.json --apply-dates
```

默认审计文件为 `wikidata-report.json`，可用 `--report` 指定路径。缓存位于 `.cache/wikidata`，默认有效期七天。脚本采用分批 `VALUES` 查询、结果分页、请求间隔、指数退避和 `Retry-After` 处理。查询失败或验证不通过时，原数据文件不会被部分覆盖。

开发时已对完整 300 人运行真实 SPARQL 查询，并用相同缓存离线重跑。所有选集内的博士导师声明均能对照，十条历史解释被保留。日期核对发现一处年份冲突和六处并列出生日期：其中 Schur 的 Wikidata 儒略历声明经 SPARQL 归一化后成为 1876，而 [MacTutor](https://mathshistory.st-andrews.ac.uk/Biographies/Schur/) 与 [Deutsche Biographie](https://www.deutsche-biographie.de/sfz117820.html) 均记载 1875。本项目保留传记来源的 1875；`dateOverrides` 中经过解释的日期即使在 `--apply-dates` 下也不会被覆盖。Tarski 的并列年份同样未被自动覆盖；另外五处多值记录的年份相同，不影响当前年级精度展示。

### 与前端构建配合

`src/data.js` 是完整预置数据的聚合入口；`scripts/export-data.mjs` 将它导出为 `public/data.json`。开发服务器与生产构建都会使用更新后的 `public/data.json`。`npm run build` 仅在该文件不存在时自动导出预置数据，不会覆盖已存在的在线校准结果：

```bash
python fetch_wikidata.py --input public/data.json --output public/data.json
npm run build
```

如需明确恢复预置数据，执行 `npm run export:data`。保留 `src/data.js` 让网络读取失败时仍具有完整数据；长期维护时应把已经审核的变化同步回对应的源文件。

### 三种属性严格分开

- [`P184` — doctoral advisor](https://www.wikidata.org/wiki/Property:P184)：子项是学生，值是导师；前端反向显示为导师指向学生。
- [`P737` — influenced by](https://www.wikidata.org/wiki/Property:P737)：影响关系；不会自动升级成博士导师或合作关系。
- [`P800` — notable work](https://www.wikidata.org/wiki/Property:P800)：代表作品或工作，可能是书、论文、定理或其他实体。脚本只在值的 QID **确切匹配现有理论节点**时添加人物—成果联系，不把所有书名变成定理。

来源中没有的边保留待审，不把“未检索到”解释为“已证伪”。选集外的导师、受影响者或作品写入报告的 `outsideRoster`，不为了增加边数而塞入身份不明的节点。代表性实例的百科链接不会被误解析为宽泛理论的确切 QID；已有经过核对的 QID 也不会被页面级 QID 替换。

## 可复核的源入口

- [Wikidata SPARQL API](https://www.wikidata.org/wiki/Wikidata:SPARQL_query_service/API)
- [Wikidata Query Service 手册](https://www.mediawiki.org/wiki/Wikidata_Query_Service/User_Manual)
- [Mathematics Genealogy Project](https://genealogy.ams.org/)
- [MacTutor History of Mathematics](https://mathshistory.st-andrews.ac.uk/Biographies/)
- 每个人物与理论节点的 `sources`，以及每条学术关系的 `referenceUrls`。

Wikidata 声明是结构化检索的基础，具体历史含义仍需要出处与上下文。这里把机器读取、作者编写的概念联系、人工解释过的历史例外分开记录，便于进一步修订。
