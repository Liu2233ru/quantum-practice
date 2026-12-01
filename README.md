# 量子力学练习册 · V1.3.2 内测

[打开 GitHub Pages](https://liu2233ru.github.io/quantum-practice/)

## 教材习题

进入「教材习题」，选择你最初提供的 PDF，可一次添加多份。文件存于当前浏览器。题号链接定位到所用 PDF 的实际页码，另可直接输入任意 PDF 页码。教材中跨页的题可以继续翻页。

| 教材 | 可按题号定位 |
| --- | ---: |
| 格里菲斯中文版原书第 3 版 | 493 |
| Shankar 中文版第 2 版 | 313 |
| Cohen–Tannoudji 等中文版第一卷 | 69 |
| Cohen–Tannoudji 等中文版第二卷 | 44 |
| 格里菲斯英文第 2 版解答手册 | 370 道解答 |

每条可独立定位的题目使用教材题号，章节目录显示站内详解的覆盖数。已写站内答案的条目带「站内解析」入口。仍有教材题只有原书页码，站内解答尚待补全。英文手册按第 2 版编号，已验证的 42 组跨版对应提供直达链接。

## 站内练习

本次新增 90 道教材详解。站内练习共 508 道，其中 344 道对应四本教材目录的独立题号。格里菲斯第 5 章的 39 道和第 8 章的 30 道已全部配有解析，第 7 章的 7.1–7.13 也已补齐。Shankar 第 1 章的 1.1、1.3、1.4、1.7 四节，以及 Cohen–Tannoudji 第一卷 MⅤ、第二卷 EⅩⅢ 的练习也都有解析。

- 推导大题按小问列出推导和得分点，可逐小问录入自评分，支持半分。格里菲斯第 3 版附录 A 的 31 道习题及第 12 章的 8 道习题均有站内解析。
- 「阅读与讨论」适合概念解释与短证明，提供完整论证，题目不计分。
- 自由组卷保留每题分值，总分恰好 100 分。可选章节、难度、题型、题量。找不到精确组合时显示可达到的最高分。
- 学习记录保存在当前浏览器，旧练习沿用原分值。支持备份、导入和确认清空。未得满分的大题和答错的客观题进入错题本。

第 5.11 题的 Laughlin 波函数可参阅 [Laughlin 诺贝尔奖演讲](https://www.nobelprize.org/uploads/2018/06/laughlin-lecture.pdf)，第 5.19 题的镝原子组态可核对 [NIST 原子光谱数据](https://physics.nist.gov/PhysRefData/Handbook/Tables/dysprosiumtable1_a.htm)。第 10.23 题的库仑振幅相位约定可对照 [Argonne Ptolemy 手册](https://www.phy.anl.gov/theory/research/ptolemy/ptolemy_manual.pdf)。

## 本地运行

在项目目录运行 `python -m http.server 8000`，打开 `http://localhost:8000`。公式由随站点托管的 KaTeX 渲染，原书页面由随站点托管的 [Mozilla PDF.js](https://github.com/mozilla/pdf.js/releases/tag/v5.6.205) 渲染。

运行 `npm test` 检查题库、公式、教材索引、组卷、分项评分和旧分值兼容。
