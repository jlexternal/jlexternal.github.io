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
