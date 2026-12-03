# PDF 图片图库生成器

用 Poppler 提取 PDF 内嵌图片，再按原始页码生成 Obsidian 可浏览的 Markdown 图库。提取和索引均在本机完成。

## 准备工具

- Poppler 的 `pdfimages`。运行 `pdfimages -v` 检查是否可用。
- R 4.0 或更新版本。运行 `Rscript --version` 检查是否可用。脚本只使用基础 R。
- Obsidian 用于预览图库。把输出目录放在要浏览的 Obsidian 库里。

## 提取图片并生成图库

把 PDF 和仓库里的 `generate_index.R` 放到一个目录，切换到该目录后运行：

```powershell
pdfimages -p -png "input.pdf" images
Rscript generate_index.R images
```

`-p` 会把 PDF 原始页码写进文件名。脚本按页码和图片序号排序，因此一页有多张图时会归到同一节，没图的页会跳过。运行脚本时省略前缀，默认使用 `images`。

只提取指定页码时，仍保留 `-p`，例如：

```powershell
pdfimages -f 2 -l 5 -p -png "input.pdf" images
Rscript generate_index.R images
```

在 Obsidian 打开生成的 `Gallery.md`。处理另一份 PDF 时，使用新的输出目录，避免旧图片混入；成功运行脚本会更新当前目录的 `Gallery.md`。如果以前提取的图片文件名只有图片序号，请从原 PDF 重新提取，才能获得真实页码。
