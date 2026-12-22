---
permalink: /
title: "Hi, I'm Jun"
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% include base_path %}

Chasing curiosity through cognitive science, AI, physics, music, non-profits and startups. The thread running through most of it is how people, and the stuff we build, make sense of an uncertain world.

{% comment %}Latest post: the newest blog post as a card, with its preview_image if it has one.{% endcomment %}
{%- assign latest = site.posts.first -%}
{%- if latest -%}
{%- assign words = latest.content | strip_html | number_of_words -%}
{%- assign minutes = words | divided_by: site.words_per_minute -%}
{%- if minutes < 1 %}{% assign minutes = 1 %}{% endif -%}
<div class="latest-post-wrap">
<h2 class="updates__title">Latest post</h2>
<a class="latest-post" href="{{ base_path }}{{ latest.url }}">{% if latest.preview_image %}<img class="latest-post__image" src="{{ base_path }}{{ latest.preview_image }}" alt="">{% endif %}<span class="latest-post__body"><span class="latest-post__meta">{{ latest.date | date: "%-d %B %Y" }} · {{ minutes }} minute read</span><span class="latest-post__title">{{ latest.title }}</span><span class="latest-post__excerpt">{{ latest.excerpt | strip_html | strip }}</span><span class="latest-post__more">Read the post →</span></span></a>
</div>
{%- endif %}

{% comment %}Recent updates: blog posts and portfolio tools, newest first. Shows 4, and up to 8 more under "Show more".{% endcomment %}
{% assign updates = site.posts | concat: site.portfolio | sort: "date" | reverse %}
<h2 class="updates__title">Recent updates</h2>
<ul class="updates">
{%- for item in updates limit: 4 -%}{% include update-item.html item=item %}{%- endfor -%}
</ul>
{% if updates.size > 4 %}
<details class="updates__more"><summary>Show more</summary>
<ul class="updates">
{%- for item in updates offset: 4 limit: 8 -%}{% include update-item.html item=item %}{%- endfor -%}
</ul>
</details>
{% endif %}
