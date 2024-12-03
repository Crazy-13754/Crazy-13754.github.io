---
title: example
tags: test, example
category: test
mathjax: true
---

{% tabs 多种选择 %}
<!-- tab {% label 选一@你选一 %} -->
这是一个选项卡示例。
<!-- endtab -->

<!-- tab 选了二 -->
这是一个选项卡示例。
<!-- endtab -->

<!-- tab 选了三 -->
这是一个选项卡示例。
<!-- endtab -->
{% endtabs %}

{% cq %}
这是一个引用。
{% endcq %}

Lorem {% label @ipsum %} {% label primary@dolor sit %} amet, consectetur {% label success@adipiscing elit, %} sed {% label info@do eiusmod %} tempor incididunt ut labore et dolore magna aliqua.

Ut enim *{% label warning @ad %}* minim veniam, quis **{% label danger@nostrud %}** exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate ~~{% label default @velit %}~~ <mark>esse</mark> cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

{% note %}
(without define class style)
{% endnote %}


{% note default %}
aba
{% endnote %}

{% note primary %}
aba
{% endnote %}

{% note success%}
aba
{% endnote %}

{% note info %}
aba
{% endnote %}

{% note warning %}
aba
{% endnote %}

{% note danger asdasdf %}
aba
{% endnote %}

{% mermaid sequenceDiagram %}
Alice->>John: Hello John, how are you?
loop Healthcheck
    John->>John: Fight against hypochondria
end
Note right of John: Rational thoughts!
John-->>Alice: Great!
John->>Bob: How about you?
Bob-->>John: Jolly good!
{% endmermaid %}

