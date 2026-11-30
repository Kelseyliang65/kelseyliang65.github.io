<h2 id="publications" style="margin: 2px 0px -15px;">Selected Research</h2>

<div class="publications">
<ol class="bibliography">

{% for link in site.data.publications.main %}

<li>
<div class="pub-row">
  {% if link.image %}
  <div class="pub-thumbnail">
    <a href="{{ link.image | relative_url }}" target="_blank" rel="noopener" title="View full-size figure">
      <img src="{{ link.image | relative_url }}" class="pub-thumbnail-image" alt="{{ link.image_alt | default: link.title | escape }}" width="{{ link.image_width }}" height="{{ link.image_height }}" loading="lazy" decoding="async">
    </a>
    {% if link.conference_short %} 
    <abbr class="badge">{{ link.conference_short }}</abbr>
    {% endif %}
  </div>
  {% endif %}
  <div class="pub-details">
      <div class="title">{% if link.pdf or link.page %}<a href="{{ link.pdf | default: link.page }}">{{ link.title }}</a>{% else %}{{ link.title }}{% endif %}</div>
      {% if link.authors %}
      <div class="author">{{ link.authors }}</div>
      {% elsif link.collaborators %}
      <div class="author">With {{ link.collaborators }}.</div>
      {% endif %}
      <div class="periodical"><em>{{ link.conference }}</em>
      </div>
    <div class="links">
      {% if link.pdf %} 
      <a href="{{ link.pdf }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">PDF</a>
      {% endif %}
      {% if link.code %} 
      <a href="{{ link.code }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">Code</a>
      {% endif %}
      {% if link.page %} 
      <a href="{{ link.page }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">Paper Page</a>
      {% endif %}
      {% if link.bibtex %} 
      <a href="{{ link.bibtex }}" class="btn btn-sm z-depth-0" role="button" target="_blank" style="font-size:12px;">BibTex</a>
      {% endif %}
      {% if link.notes %} 
      <strong> <i style="color:#e74d3c">{{ link.notes }}</i></strong>
      {% endif %}
      {% if link.others %} 
      {{ link.others }}
      {% endif %}
    </div>
    {% if link.description %}
    <p style="margin: 0.4rem 0 0;">{{ link.description }}</p>
    {% endif %}
  </div>
</div>
</li>
<br>

{% endfor %}

</ol>
</div>
