---
title: vscode+hsnips+$\LaTeX$笔记速记
date: 2024-04-07 11:08:24
tags:
- LaTeX
- hsnips
categories:
- LaTeX
mathjax: true
---
你是否想要在上课的时候随着老师讲课写出笔记？你是否钦慕电子笔记工整漂亮的公式？或者你只是想快点写 $\LaTeX$ 公式？本教程将试着教你如何使用 vscode+hsnips+$\LaTeX$ 记数学笔记。

内容包括：

- TeX Live 在 Windows 或 Linux 下的安装
- vscode 的配置
- hsnips 的配置，并详细解释为什么要这样配置
- 用 regex-railroad-diagram 等工具写自己的 hsnips 片段

我们的目标是在 vscode 中达到与 [Gilles Castel](https://castel.dev/post/lecture-notes-1/) 相当的速度(与手写一样快)。

<!-- more -->

在用本教程方法之前，您应当注意：

- markdown 与 [typst](https://typst.app/) 也可以用来记笔记，并且远没有 $\LaTeX$ 这样复杂。如果您的笔记没有「高度定制」的内容，请优先考虑它们。
- 本教程的配置内容相当繁琐，并且您（至少）需要 1-2 周的练习才能达到上课跟记笔记的速度。

## TeX Live 安装（Linux）

本节内容根据[王然老师的教程](https://tug.org/docs/latex/install-latex-guide-zh-cn/install-latex-guide-zh-cn.pdf)对 Linux 的安装进行了修改。

若您是 Windows 或 macOS 用户，请参考他的教程。

请不要使用 `sudo apt install texlive-full`，因为远挰的包并不一定是最新的，因此 `tlmgr` 会出错。
