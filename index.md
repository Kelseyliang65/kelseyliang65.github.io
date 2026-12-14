---
layout: homepage
---

<section class="profile" id="about-me" aria-labelledby="name">
  {% if site.avatar %}
  <img class="portrait" src="{{ site.avatar }}" alt="{{ site.title | escape }}" width="900" height="1260" fetchpriority="high">
  {% endif %}
  <h1 id="name">{{ site.title | escape }}</h1>
  <div class="bio">
    <p>I’m a {{ site.position | replace: 'Student', 'student' }} at <strong>Sun Yat-sen University</strong>, advised by <strong>Li Shen</strong>. My doctoral training is part of a joint program with <strong>Shenzhen Loop Area Institute</strong>.</p>
    <p>I study distributed learning, stochastic optimization, and machine learning theory. I want to understand how training algorithms can use less computation and communication while still converging quickly and generalizing well.</p>
  </div>
  <div class="emails">
    {% if site.email %}<a href="mailto:{{ site.email }}">{{ site.email }}</a>{% endif %}
    {% if site.secondary_email %}<a href="mailto:{{ site.secondary_email }}">{{ site.secondary_email }}</a>{% endif %}
  </div>
  <div class="profiles">
    {% if site.google_scholar %}
    <a href="{{ site.google_scholar | escape }}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m1.5 9 10.5-5 10.5 5L12 14zM5 11v6q7 5 14 0v-6M22.5 9v7"/></svg>
      Google Scholar
    </a>
    {% endif %}
    {% if site.orcid %}
    <a href="{{ site.orcid }}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M8 10v6m3.5-8v8h2a4 4 0 0 0 0-8z"/><circle cx="8" cy="7.5" r=".3"/></svg>
      ORCID
    </a>
    {% endif %}
    {% if site.linkedin %}
    <a href="{{ site.linkedin }}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="3"/><path d="M7.5 11v6m4-6v6m0-3.5c0-3.5 5.5-4 5.5 0V17"/><circle cx="7.5" cy="7.5" r=".4"/></svg>
      LinkedIn
    </a>
    {% endif %}
    {% if site.cv_link %}<a href="{{ site.cv_link }}">CV</a>{% endif %}
    {% if site.github_link %}<a href="{{ site.github_link }}">GitHub</a>{% endif %}
    {% if site.twitter %}<a href="{{ site.twitter }}">X</a>{% endif %}
  </div>
</section>

{% include publications.md %}

<section id="research-interests" aria-labelledby="interests-heading">
  <h2 id="interests-heading">Research Interests</h2>
  <dl class="interests">
    <dt>Statistical learning theory</dt>
    <dd>Stability, generalization, and optimization.</dd>
    <dt>Communication-efficient learning</dt>
    <dd>Efficient deep learning, low-precision training, decentralized optimization, and geo-distributed training.</dd>
    <dt>Additional interests</dt>
    <dd>Mathematical reasoning in large language models, AI for mathematics (AI4Math), and model interpretability.</dd>
  </dl>
</section>

<section id="education" aria-labelledby="education-heading">
  <h2 id="education-heading">Education</h2>
  <dl class="records">
    <dt>Sep 2025 – Present</dt>
    <dd><strong>Sun Yat-sen University &amp; Shenzhen Loop Area Institute</strong><br>Ph.D. student in Cyberspace Security, advised by Li Shen</dd>
    <dt>Sep 2021 – Jun 2025</dt>
    <dd><strong>Sun Yat-sen University</strong><br>B.Sc. in Mathematics and Applied Mathematics, Strengthening Foundation Class</dd>
  </dl>
</section>

<section id="honors-and-awards" aria-labelledby="honors-heading">
  <h2 id="honors-heading">Honors and Awards</h2>
  <dl class="records">
    <dt>2024, 2023</dt>
    <dd>Excellent Student Scholarship, Second Prize, Sun Yat-sen University</dd>
    <dt>2023</dt>
    <dd>Outstanding Volunteer, Guangzhou Marathon</dd>
    <dt>2022</dt>
    <dd>Excellent Student Scholarship, First Prize, Sun Yat-sen University</dd>
  </dl>
</section>
