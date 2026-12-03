args <- commandArgs(trailingOnly = TRUE)
prefix <- if (length(args) > 0L) args[[1L]] else "images"
if (!nzchar(prefix) || length(args) > 1L) {
  stop("用法：Rscript generate_index.R [图片前缀]", call. = FALSE)
}

files <- list.files()
files <- files[startsWith(files, paste0(prefix, "-")) & !dir.exists(files)]
suffixes <- substring(files, nchar(prefix) + 2L)
matches <- regmatches(suffixes, regexec("^([0-9]+)-([0-9]+)\\.png$", suffixes))
valid <- lengths(matches) == 3L

if (!any(valid)) {
  stop("没有找到带页码的 PNG 图片。请先运行 pdfimages -p -png。", call. = FALSE)
}

files <- files[valid]
matches <- matches[valid]
pages <- vapply(matches, function(match) as.numeric(match[[2L]]), numeric(1))
images <- vapply(matches, function(match) as.numeric(match[[3L]]), numeric(1))
ordered <- order(pages, images)
files <- files[ordered]
pages <- pages[ordered]

gallery <- "# PDF 图片图库"
for (page in unique(pages)) {
  embeds <- paste0("![[", files[pages == page], "]]")
  gallery <- c(gallery, "", paste0("## 第 ", format(page, scientific = FALSE), " 页"), embeds)
}

writeLines(enc2utf8(gallery), "Gallery.md", useBytes = TRUE)
cat("索引文件已生成：Gallery.md\n")
