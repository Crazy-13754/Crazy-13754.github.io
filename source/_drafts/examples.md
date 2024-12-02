---
title: 测试与示例页面
mathjax: true
date: 2024-12-02 21:33:26
tags: [测试, 示例]
---

# 测试与示例页面

$$\begin{equation} \label{eq1}
e=mc^2
\end{equation}$$

The famous matter-energy equation $\eqref{eq1}$ proposed by Einstein...

{% cq %}Elegant in code, simple in core{% endcq %}

<!-- {% video https://example.com/sample.mp4 %} -->

{% codeblock Array.map %}
array.map(callback[, thisArg])
{% endcodeblock %}
<!-- 有名字的代码块 -->

{% codeblock _.compact http://underscorejs.org/#compact Underscore.js %}
_.compact([0, 1, false, 2, '', 3]);
=> [1, 2, 3]
{% endcodeblock %}
<!-- 标题和 url -->


Inserts a link with target="_blank" attribute.
{% link text url [external] [title] %}

include code from a file
<!-- {% include_code [title] [lang:language] [from:line] [to:line] path/to/file %} -->

Include links to other posts.
You can ignore permalink and folder information, like languages and dates, when using this tag.
{% post_link hello-world %}