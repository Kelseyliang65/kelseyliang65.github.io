<section id="publications" aria-labelledby="publications-heading">
  <h2 id="publications-heading">Selected Publications</h2>
  {% for paper in site.data.publications.main %}
  {% assign destination = paper.page | default: paper.pdf %}
  <article class="paper{% unless paper.image %} no-figure{% endunless %}">
    <div class="venue">
      <span>{{ paper.conference | escape }}</span>
      {% if paper.notes %}<span class="distinction{% if paper.notes == 'Spotlight' %} spotlight{% endif %}">{{ paper.notes | escape }}</span>{% endif %}
    </div>
    <h3>{% if destination %}<a href="{{ destination }}">{% endif %}{{ paper.title | escape }}{% if destination %}</a>{% endif %}</h3>
    {% if paper.authors %}
    {% assign byline = paper.authors | split: ', ' %}
    <p class="authors">{% for author in byline %}<span>{{ author }}</span>{% unless forloop.last %}, {% endunless %}{% endfor %}</p>
    {% elsif paper.collaborators %}
    <p class="authors">With {{ paper.collaborators }}.</p>
    {% endif %}
    {% if paper.image %}
    <a class="figure" href="{{ paper.full_image | default: paper.image | relative_url }}" target="_blank" rel="noopener" aria-label="Enlarge figure for {{ paper.title | escape }}">
      <img src="{{ paper.image | relative_url }}"
           {% if paper.full_image %}srcset="{{ paper.image | relative_url }} 1x, {{ paper.full_image | relative_url }} 2x"{% endif %}
           alt="{{ paper.image_alt | default: paper.title | escape }}" width="{{ paper.image_width }}" height="{{ paper.image_height }}" decoding="async">
    </a>
    {% endif %}
    {% if paper.description %}<p class="summary">{{ paper.description | escape }}</p>{% endif %}
    <div class="resources">
      {% if paper.page %}
      <a href="{{ paper.page }}" target="_blank" rel="noopener" aria-label="Paper page for {{ paper.title | escape }}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 2.5H5v19h14v-14zM14 2.5v5h5M9 12h6m-6 4h5"/></svg>
        Paper page
      </a>
      {% endif %}
      {% if paper.pdf %}<a href="{{ paper.pdf }}">PDF</a>{% endif %}
      {% if paper.code %}<a href="{{ paper.code }}">Code</a>{% endif %}
      {% if paper.bibtex %}<a href="{{ paper.bibtex }}">BibTeX</a>{% endif %}
      {% if paper.others %}{{ paper.others }}{% endif %}
    </div>
  </article>
  {% endfor %}
</section>
