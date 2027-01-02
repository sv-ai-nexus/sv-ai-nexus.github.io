---
date: Thu Jul  2 21:00:00 PDT 2026
last_modified_at: Fri Jan  1 23:31:34 PST 2027
layout: single
title: "[Reflection on AI Nexus's 1st Chapter] The Silicon Stethoscope - Korea's Clinical Reality Meets Silicon Valley's AI Vision (25-Jun-2026)"
permalink: /event-reflections/01
description: "Korea's clinical reality met Silicon Valley's AI vision at our very first Chapter. Two talks, a five-voice panel and 90 people in the room."
header:
  og_image: "https://sungheeyun-photos-02.github.io/resource/ai%20nexus/chapter-01-silicon-stethoscope.png"
  og_image_alt: "The Silicon Stethoscope. Silicon Valley AI Nexus, 1st Chapter reflection, Jun 25, 2026. A stethoscope whose tubing turns into a circuit, above a heartbeat line."
  og_image_width: 1200
  og_image_height: 630
categories:
 - reflection
tags:
 - event
 - reflection
 - healthcare-AI
 - medical-AI
 - drug-discovery
 - diagnostics
 - Korean-healthcare
 - KIC-Silicon-Valley
 - networking
toc: true
toc_label: "&nbsp;Table of Contents"
toc_icon: "fa-solid fa-list"
toc_sticky: true
author_profile: true
---

<style>
/* ---- Silicon Stethoscope page styles (scoped with ss-) ---- */
.page__content .ss-hero{position:relative;overflow:hidden;border-radius:18px;padding:2.3em 2.1em 2.1em;margin:.4em 0 1.4em;color:#D4E5FF;
  background-color:#010000;
  background-image:radial-gradient(120% 120% at 0% 100%,rgba(20,184,166,.45) 0%,rgba(20,184,166,0) 45%),radial-gradient(130% 110% at 100% 100%,#0331FF 0%,#1D3799 32%,#0E1E58 60%,#010000 100%);
  background-size:170% 170%;background-position:100% 100%;animation:ss-drift 22s ease-in-out infinite alternate;font-family:'Montserrat',sans-serif}
@keyframes ss-drift{from{background-position:100% 100%}to{background-position:0% 0%}}
.page__content .ss-hero-grid{display:grid;grid-template-columns:1.4fr .85fr;gap:1.5em;align-items:center}
.page__content .ss-kicker{font-size:.72em;letter-spacing:.22em;text-transform:uppercase;opacity:.85;margin:0 0 .7em}
.page__content .ss-title{font-size:clamp(2.1em,5vw,3.3em);font-weight:700;line-height:1.03;margin:0 0 .55em;color:#D4E5FF}
.page__content .ss-sub{font-size:clamp(1.02em,2.1vw,1.3em);line-height:1.38;margin:0 0 1.1em;color:#D4E5FF;opacity:.95}
.page__content .ss-chips{display:flex;flex-wrap:wrap;gap:.45em;margin:0 0 1.3em;padding:0;list-style:none}
.page__content .ss-chips li{font-size:.84em;padding:.32em .72em;border:1px solid rgba(212,229,255,.35);border-radius:999px;background:rgba(1,0,0,.25);margin:0}
.page__content .ss-cta{display:inline-block;font-weight:700;font-size:.93em;padding:.68em 1.2em;border-radius:999px;text-decoration:none !important;background:#D4E5FF;color:#010000 !important;border:2px solid #D4E5FF;margin:0 .5em .5em 0;transition:transform .18s ease}
.page__content .ss-cta:hover{transform:translateY(-2px)}
.page__content .ss-cta.ss-ghost{background:transparent;color:#D4E5FF !important}
.page__content .ss-steth{width:100%;max-width:250px;display:block;margin:0 auto}
.page__content .ss-pulse{stroke-dasharray:240;stroke-dashoffset:240;animation:ss-ecg 3.2s ease-in-out infinite}
@keyframes ss-ecg{0%{stroke-dashoffset:240}55%{stroke-dashoffset:0}100%{stroke-dashoffset:-240}}

.page__content .ss-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:.8em;margin:1.2em 0 1.6em}
.page__content .ss-kpi{background:#fff;border:1px solid #e3e6ee;border-radius:14px;padding:1em .9em .85em;text-align:center;box-shadow:0 2px 8px rgba(14,30,88,.05)}
.page__content .ss-kpi b{display:block;font-family:'Montserrat',sans-serif;font-size:2em;line-height:1.05;color:#0331FF}
.page__content .ss-kpi.ss-teal b{color:#0F766E}
.page__content .ss-kpi span{display:block;font-size:.8em;color:#595959;margin-top:.35em;line-height:1.3}

.page__content .ss-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(12.5em,1fr));gap:.85em;margin:1em 0 1.5em}
.page__content .ss-card{position:relative;background:#fff;border:1px solid #e3e6ee;border-top:4px solid #0331FF;border-radius:14px;padding:1em 1em .9em;transition:transform .18s ease,box-shadow .18s ease}
.page__content .ss-card:hover{transform:translateY(-3px);box-shadow:0 10px 22px rgba(14,30,88,.12)}
.page__content .ss-card.ss-teal{border-top-color:#14B8A6}
.page__content .ss-card.ss-warn{border-top-color:#E0703A}
.page__content .ss-card .ss-ico{font-size:1.7em;line-height:1;margin-bottom:.4em}
.page__content .ss-card .ss-num{font-family:'Montserrat',sans-serif;font-size:1.55em;font-weight:700;color:#0331FF;line-height:1.1}
.page__content .ss-card.ss-teal .ss-num{color:#0F766E}
.page__content .ss-card .ss-h{font-family:'Montserrat',sans-serif;font-weight:700;font-size:.98em;margin:.25em 0 .3em;line-height:1.25}
.page__content .ss-card p{font-size:.9em;line-height:1.45;margin:0}

.page__content .ss-chart{background:#fff;border:1px solid #e3e6ee;border-radius:14px;padding:1.1em 1.2em .8em;margin:1em 0 1.5em}
.page__content .ss-chart .ss-ct{font-family:'Montserrat',sans-serif;font-weight:700;font-size:.95em;margin:0 0 .2em}
.page__content .ss-chart .ss-cs{font-size:.8em;color:#595959;margin:0 0 .6em}
.page__content .ss-chart svg{width:100%;height:auto;display:block}

.page__content .ss-person{display:grid;grid-template-columns:repeat(auto-fit,minmax(7.4em,1fr));gap:.8em;margin:1em 0 1.4em}
.page__content .ss-pc{background:#fff;border:1px solid #e3e6ee;border-radius:14px;padding:.8em .75em .85em;text-align:center}
.page__content .ss-pc img{width:78px;height:78px;object-fit:cover;border-radius:50%;margin:0 auto .5em;display:block;border:3px solid #D4E5FF}
.page__content .ss-pc .ss-role{font-family:'Montserrat',sans-serif;font-size:.66em;letter-spacing:.16em;text-transform:uppercase;color:#0F766E;margin-bottom:.2em}
.page__content .ss-pc .ss-n{font-weight:700;font-size:.92em;line-height:1.25}
.page__content .ss-pc .ss-a{font-size:.78em;color:#595959;line-height:1.3;margin-top:.2em}

.page__content .ss-quote{border-left:4px solid #14B8A6;background:#F0FDFA;border-radius:0 12px 12px 0;padding:.85em 1.1em;margin:1em 0 1.3em;font-size:1.02em;line-height:1.5}
.page__content .ss-who{font-family:'Montserrat',sans-serif;font-size:.72em;letter-spacing:.14em;text-transform:uppercase;color:#0F766E;margin-bottom:.35em;font-weight:700}
.page__content .ss-band{background:linear-gradient(90deg,#0E1E58,#1D3799);color:#D4E5FF;border-radius:14px;padding:1em 1.3em;margin:1.2em 0 1.5em;font-size:1.05em;line-height:1.5}
.page__content .ss-band b{color:#fff}

.page__content .ss-photo{margin:1.1em 0 1.5em;text-align:center}
.page__content .ss-photo img{max-width:100%;border-radius:14px;box-shadow:0 6px 18px rgba(14,30,88,.14)}
.page__content .ss-photo figcaption{font-size:.85em;color:#595959;margin-top:.5em;font-style:italic}

.ss-js .page__content .ss-reveal{opacity:0;transform:translateY(14px);transition:opacity .6s ease,transform .6s ease}
.ss-js .page__content .ss-reveal.ss-in{opacity:1;transform:none}
@media (prefers-color-scheme:dark){
  .page__content .ss-kpi,.page__content .ss-card,.page__content .ss-chart,.page__content .ss-pc{background:#1c2230;border-color:#2e3648;color:#e6e9f0;box-shadow:none}
  .page__content .ss-kpi b,.page__content .ss-card .ss-num{color:#8fb0ff}
  .page__content .ss-kpi.ss-teal b,.page__content .ss-card.ss-teal .ss-num{color:#5eead4}
  .page__content .ss-card .ss-h,.page__content .ss-chart .ss-ct,.page__content .ss-pc .ss-n{color:#f1f3f8}
  .page__content .ss-card p,.page__content .ss-kpi span,.page__content .ss-chart .ss-cs,.page__content .ss-pc .ss-a,.page__content .ss-photo figcaption{color:#b7bfcf}
  .page__content .ss-pc .ss-role,.page__content .ss-who{color:#5eead4}
  .page__content .ss-quote{background:#10302d;color:#e6e9f0}
  .page__content .ss-chart svg text[fill="#0E1E58"]{fill:#dbe4ff}
  .page__content .ss-chart svg text[fill="#595959"]{fill:#b7bfcf}
  .page__content .ss-chart svg text[fill="#0F766E"]{fill:#5eead4}
  .page__content .ss-chart svg line{stroke:#2e3648}
}
@media (max-width:48em){
  .page__content .ss-hero-grid{grid-template-columns:1fr}
  .page__content .ss-steth{max-width:170px}
  .page__content .ss-kpis{grid-template-columns:repeat(2,1fr) !important}
}
@media (prefers-reduced-motion:reduce){
  .page__content .ss-hero,.page__content .ss-pulse{animation:none}
  .page__content .ss-pulse{stroke-dashoffset:0}
  .page__content .ss-card,.page__content .ss-cta{transition:none}
}
</style>

posted: {{ page.date | date: "%d-%b-%Y" }}
&amp;
updated: {{ page.last_modified_at | date: "%d-%b-%Y" }}
{: .notice--primary}

**Share on**
[LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url={{ site.url }}{{ site.baseurl }}{{ page.url }}){:target="_blank"}
| [Twitter (X)](https://x.com/intent/tweet?text={{ site.url }}{{ site.baseurl }}{{ page.url }}){:target="_blank"}
| [Facebook](https://www.facebook.com/sharer/sharer.php?u={{ site.url }}{{ site.baseurl }}{{ page.url }}){:target="_blank"}

<div class="ss-hero">
<div class="ss-hero-grid">
<div>
<p class="ss-kicker">Silicon Valley AI Nexus &middot; 1st Chapter &middot; Reflection</p>
<p class="ss-title">The Silicon Stethoscope</p>
<p class="ss-sub">Korea's clinical reality meets<br>Silicon Valley's AI vision.</p>
<ul class="ss-chips">
<li>📅 Thu, 25-Jun-2026</li>
<li>📍 Alaska Room, KOTRA Silicon Valley</li>
<li>👥 90 in the room &middot; 104 registered</li>
<li>🍽 Dinner by KIC Silicon Valley</li>
</ul>
<p style="margin:0">
<a class="ss-cta" href="#key-takeaways">Read the takeaways &darr;</a>
<a class="ss-cta ss-ghost" href="/event-announcements/01">The announcement</a>
</p>
</div>
<div>
<svg class="ss-steth" viewBox="0 0 240 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="A stethoscope whose tubing turns into a circuit, with a heartbeat line">
  <g fill="none" stroke="#D4E5FF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">
    <path d="M62 30 v52 a44 44 0 0 0 88 0 v-52"/>
    <path d="M106 126 v28 a30 30 0 0 0 60 0 v-14"/>
  </g>
  <circle cx="62" cy="26" r="7" fill="#D4E5FF"/>
  <circle cx="150" cy="26" r="7" fill="#D4E5FF"/>
  <g fill="none" stroke="#5EEAD4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M184 126 h12 v-22 h14"/>
    <path d="M184 132 h20 v26 h8"/>
  </g>
  <circle cx="212" cy="104" r="5" fill="#5EEAD4"/>
  <circle cx="214" cy="158" r="5" fill="#5EEAD4"/>
  <circle cx="166" cy="126" r="18" fill="#0331FF" stroke="#D4E5FF" stroke-width="6"/>
  <path class="ss-pulse" d="M14 212 h48 l10 -22 l14 40 l12 -54 l12 36 h116" fill="none" stroke="#5EEAD4" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
</div>
</div>
</div>

<div class="img-container-justified">
&nbsp;
<img style="max-width: 22%" src="/assets/images/ai-nexus-new-logo.png">
<img style="max-width: 22%" src="https://sungheeyun-photos-02.github.io/resource/org-logos/kic-silicon-valley-01.png">
&nbsp;
</div>

# Our Very First Chapter

On Thursday, 25 June, **90 of you** joined us in the Alaska Room at KOTRA Silicon Valley in San Jose
for [The Silicon Stethoscope](/event-announcements/01), the 1st Chapter of Silicon Valley AI Nexus.

<div class="ss-kpis ss-reveal">
<div class="ss-kpi"><b>104</b><span>registered for our first Chapter</span></div>
<div class="ss-kpi"><b>90</b><span>in the room on the night</span></div>
<div class="ss-kpi ss-teal"><b>2</b><span>talks, from Seoul and Silicon Valley</span></div>
<div class="ss-kpi ss-teal"><b>5</b><span>voices on the panel stage</span></div>
</div>

We put one question at the center of the evening.

<div class="ss-band">
<b>What happens when Korea's clinical reality meets Silicon Valley's AI vision?</b>
</div>

A physician from one of Korea's largest hospitals and a founder building AI-powered cancer diagnostics
answered it from opposite ends.
Then a panel of a scientist-founder, an AI engineer and a business and legal mind took it apart,
one hard question at a time.

A week later, we are still thinking about it.

<figure class="ss-photo ss-reveal">
<img src="https://sungheeyun-photos-02.github.io/resource/ai%20nexus/events/2026%2006%20-%201st/room.jpeg" alt="A full Alaska Room at KOTRA Silicon Valley during the opening">
<figcaption>A full Alaska Room for our very first Chapter.</figcaption>
</figure>

# Talk 1 &ndash; Korea Medical AI, a Global Powerhouse in the Making

<div class="ss-person" style="grid-template-columns:minmax(9.5em,12em);justify-content:center">
<div class="ss-pc">
<img src="https://sungheeyun-photos-02.github.io/resource/nexus-pai.github.io/events/18/jonghyuk-04.jpeg" alt="Jong Hyeok Kim, MD, PhD">
<div class="ss-role">Speaker</div>
<div class="ss-n"><a href="https://www.amc.seoul.kr/asan/staff/base/staffBaseInfoDetail.do?drEmpId=REZEOG8wVm04YnFiN1hYUWpPWXVsQT09">Jong Hyeok Kim, MD, PhD</a></div>
<div class="ss-a"><a href="https://eng.amc.seoul.kr/gb/lang/main.do">Asan Medical Center</a></div>
</div>
</div>

Dr. Kim opened with a market few in the room had measured.

<div class="ss-kpis ss-reveal">
<div class="ss-kpi"><b>$21.66B</b><span>global healthcare AI market, 2025</span></div>
<div class="ss-kpi"><b>~$110B</b><span>projected by 2030</span></div>
<div class="ss-kpi ss-teal"><b>50.8%</b><span>Korea's annual growth rate, the fastest of any major market</span></div>
<div class="ss-kpi ss-teal"><b>$6.67B</b><span>Korea's projected market by 2030, up from $0.37B in 2023</span></div>
</div>

Approvals tell the same story.

<div class="ss-chart ss-reveal">
<p class="ss-ct">AI Medical Devices Approved in Korea</p>
<p class="ss-cs">Ministry of Food and Drug Safety approvals per year, from Dr. Kim's slides</p>
<svg viewBox="0 0 520 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart: 62 approvals in 2023, 108 in 2024, 157 in 2025, and 55 in the first quarter of 2026">
  <line x1="40" y1="170" x2="500" y2="170" stroke="#e3e6ee" stroke-width="2"/>
  <g font-family="Montserrat, Arial, sans-serif" text-anchor="middle">
    <rect x="70" y="122.6" width="70" height="47.4" rx="6" fill="#7EA0FF"/>
    <text x="105" y="114" font-size="16" font-weight="700" fill="#0E1E58">62</text>
    <text x="105" y="192" font-size="13" fill="#595959">2023</text>
    <rect x="180" y="87.4" width="70" height="82.6" rx="6" fill="#3B66FF"/>
    <text x="215" y="79" font-size="16" font-weight="700" fill="#0E1E58">108</text>
    <text x="215" y="192" font-size="13" fill="#595959">2024</text>
    <rect x="290" y="50" width="70" height="120" rx="6" fill="#0331FF"/>
    <text x="325" y="42" font-size="16" font-weight="700" fill="#0E1E58">157</text>
    <text x="325" y="192" font-size="13" fill="#595959">2025</text>
    <rect x="400" y="128" width="70" height="42" rx="6" fill="#14B8A6" fill-opacity=".85" stroke="#0F766E" stroke-dasharray="5 4" stroke-width="2"/>
    <text x="435" y="120" font-size="16" font-weight="700" fill="#0F766E">55</text>
    <text x="435" y="192" font-size="13" fill="#595959">Q1 2026</text>
  </g>
</svg>
</div>

## Five advantages that are hard to copy

Why Korea? Dr. Kim pointed to five structural advantages.

<div class="ss-grid ss-reveal">
<div class="ss-card"><div class="ss-num">97%</div><div class="ss-h">One national insurer</div><p>Single-payer coverage, with continuous records going back to 1989.</p></div>
<div class="ss-card"><div class="ss-num">18</div><div class="ss-h">Doctor visits per person</div><p>Per year, the most in the OECD and three times its average.</p></div>
<div class="ss-card"><div class="ss-num">96%+</div><div class="ss-h">Digital hospitals</div><p>Electronic medical records in more than 96% of general hospitals.</p></div>
<div class="ss-card"><div class="ss-num">12.8</div><div class="ss-h">Beds per 1,000 people</div><p>Three times the OECD average, in dense hospital networks.</p></div>
<div class="ss-card"><div class="ss-num">#1</div><div class="ss-h">AI patents per capita</div><p>A deep technology base, backed by world-leading chips.</p></div>
</div>

Dr. Kim added a regulatory one.
Korea's **Digital Medical Products Act**, enacted in January 2024, was the world's first law written
specifically for digital medical products.

## From Seoul to more than 50 countries

Dr. Kim walked us through the companies turning those advantages into products,
from imaging AI to patient monitoring, digital pathology and drug discovery.
Lunit was the clearest example.

<div class="ss-grid ss-reveal">
<div class="ss-card ss-teal"><div class="ss-num">12&times;</div><div class="ss-h">Lunit's revenue, 2021 to 2025</div><p>From ₩6.6 billion to ₩83.1 billion in four years.</p></div>
<div class="ss-card ss-teal"><div class="ss-num">92%</div><div class="ss-h">Sales from outside Korea</div><p>Deployed in more than 50 countries.</p></div>
</div>

## What Korea still has to overcome

The talk did not stop at the strengths.

<div class="ss-grid ss-reveal">
<div class="ss-card ss-warn"><div class="ss-ico">📉</div><div class="ss-h">Profitability</div><p>Most listed Korean medical AI companies are still not profitable.</p></div>
<div class="ss-card ss-warn"><div class="ss-ico">🧩</div><div class="ss-h">Siloed data</div><p>Clinical data still sits hospital by hospital.</p></div>
<div class="ss-card ss-warn"><div class="ss-ico">💳</div><div class="ss-h">Reimbursement</div><p>Limited insurance coverage for AI tools slows adoption.</p></div>
<div class="ss-card ss-warn"><div class="ss-ico">⏱</div><div class="ss-h">~2.7 years behind</div><p>The gap with the U.S. in AI-driven drug discovery.</p></div>
<div class="ss-card ss-warn"><div class="ss-ico">🎓</div><div class="ss-h">Talent</div><p>Rising medical school enrollment pulls top talent away from AI and chips.</p></div>
</div>

<div class="ss-band">
Dr. Kim's 2030 vision: <b>Korea as one of the top three medical AI powers in the world.</b>
</div>

<figure class="ss-photo ss-reveal">
<img src="https://sungheeyun-photos-02.github.io/resource/ai%20nexus/events/2026%2006%20-%201st/jong-hyeok-kim-talk.jpeg" alt="Dr. Jong Hyeok Kim starting the talk Korea Medical AI: A Global Powerhouse in the Making">
<figcaption>Dr. Jong Hyeok Kim opens with <em>Korea Medical AI: A Global Powerhouse in the Making</em>.</figcaption>
</figure>

# Talk 2 &ndash; Silicon Valley's AI Vision for Diagnostics, Drug Discovery, and Biomedical Intelligence

<div class="ss-person" style="grid-template-columns:minmax(9.5em,12em);justify-content:center">
<div class="ss-pc">
<img src="https://sungheeyun.github.io/assets/images/profile-photo-670x671.png" alt="Sunghee Yun">
<div class="ss-role">Speaker</div>
<div class="ss-n"><a href="https://sungheeyun.github.io/">Sunghee Yun</a></div>
<div class="ss-a">Co-Founder &amp; CTO @ <a href="https://www.erudio.bio/">Erudio Bio</a> &middot; Co-Founder &amp; CEO @ <a href="https://sungheeyun-erudio.github.io/">Erudio Bio Korea</a> &middot; Co-Founder &amp; Leader of AI Nexus</div>
</div>
</div>

([abstract](https://sungheeyun.github.io/seminars/2026_0625%20PDT%20-%20AI%20Nexus%20Inaugural%20Event%20-%20The%20Silicon%20Stethoscope/abstract))

The second talk looked at healthcare AI from the Silicon Valley side, in three parts.

<div class="ss-grid ss-reveal">
<div class="ss-card"><div class="ss-ico">⏳</div><div class="ss-h">The Moment</div><p>Why now, and why it is big.</p></div>
<div class="ss-card ss-teal"><div class="ss-ico">🏰</div><div class="ss-h">The Moat</div><p>What separates a winner from hype.</p></div>
<div class="ss-card"><div class="ss-ico">🛠</div><div class="ss-h">The Maker</div><p>Who this moment demands.</p></div>
</div>

## The Moment &ndash; why now

Three curves are rising at the same time.

<div class="ss-grid ss-reveal">
<div class="ss-card"><div class="ss-num">1</div><div class="ss-h">Language models</div><p>Models now read the languages of biology, from protein sequences to molecular notation.</p></div>
<div class="ss-card"><div class="ss-num">2</div><div class="ss-h">Biological breakthroughs</div><p>AlphaFold 3 reaches beyond proteins to DNA, RNA and small molecules.</p></div>
<div class="ss-card"><div class="ss-num">3</div><div class="ss-h">Data</div><p>Cheaper sequencing, digital health records and wearables that monitor us around the clock.</p></div>
</div>

That all three are peaking together is what makes this moment rare.

## The Moat &ndash; what separates a winner from hype

Sunghee offered five tests.

<div class="ss-grid ss-reveal">
<div class="ss-card ss-teal"><div class="ss-num">1</div><div class="ss-h">Platform or point solution?</div><p>Can the technology move to a new disease area in a few months without being rebuilt?</p></div>
<div class="ss-card ss-teal"><div class="ss-num">2</div><div class="ss-h">Load-bearing or decorative AI?</div><p>Real AI produces a result that would be impossible or uneconomic without it.</p></div>
<div class="ss-card ss-teal"><div class="ss-num">3</div><div class="ss-h">A path to the clinic?</div><p>Regulatory strategy is designed in from day one, not retrofitted.</p></div>
<div class="ss-card ss-teal"><div class="ss-num">4</div><div class="ss-h">A proprietary data moat?</div><p>The most durable advantage is data no one else can access or replicate.</p></div>
<div class="ss-card ss-teal"><div class="ss-num">5</div><div class="ss-h">Human welfare at the center?</div><p>Mission alignment with patients is not a constraint but a strategic asset.</p></div>
</div>

Sunghee also pointed to two underinvested white spaces: **AI-native diagnostic assays**,
built around AI from the measurement up, and **AI for rare and neglected diseases**.

## The Maker &ndash; who this moment demands

<div class="ss-band">
The window for building these moats is now. Sunghee compared <b>2025&ndash;2028</b> to <b>2008&ndash;2012 in cloud computing</b>:
the companies founded now with the right platform will be hard to catch by 2030.
</div>

Building them will take founders who can move between science, engineering and business at the same time.

<figure class="ss-photo ss-reveal">
<img src="https://sungheeyun-photos-02.github.io/resource/ai%20nexus/events/2026%2006%20-%201st/sunghee-yun-talk-crop.jpeg" alt="Sunghee Yun starting the second talk">
<figcaption>Sunghee Yun begins the second talk.</figcaption>
</figure>

# The Panel &ndash; Connecting Medical Reality, AI Vision, and Collaboration

<div class="ss-person ss-reveal">
<div class="ss-pc">
<img src="https://sungheeyun-photos-02.github.io/resource/nexus-pai.github.io/events/18/jeff-01.png" alt="Bo Hyoung (Jeff) Lee">
<div class="ss-role">Moderator</div>
<div class="ss-n"><a href="https://www.linkedin.com/in/bohyounglee/">Bo Hyoung (Jeff) Lee, JD, PhD</a></div>
<div class="ss-a">Shin &amp; Kim &middot; Stanford Law &amp; Biosciences Fellow</div>
</div>
<div class="ss-pc">
<img src="https://sungheeyun-photos-02.github.io/resource/nexus-pai.github.io/events/18/jonghyuk-04.jpeg" alt="Jong Hyeok Kim">
<div class="ss-role">Panelist</div>
<div class="ss-n"><a href="https://www.amc.seoul.kr/asan/staff/base/staffBaseInfoDetail.do?drEmpId=REZEOG8wVm04YnFiN1hYUWpPWXVsQT09">Jong Hyeok Kim, MD, PhD</a></div>
<div class="ss-a">Asan Medical Center</div>
</div>
<div class="ss-pc">
<img src="https://sungheeyun-photos-02.github.io/resource/nexus-pai.github.io/events/18/gordon-01-01.png" alt="Gordon G. Park">
<div class="ss-role">Panelist</div>
<div class="ss-n"><a href="https://www.linkedin.com/in/gordon-g-park-452bab26/">Gordon G. Park</a></div>
<div class="ss-a">Co-Founder &amp; CEO @ <a href="https://pathobrainseq.com/">PathoBrainSeq</a></div>
</div>
<div class="ss-pc">
<img src="https://sungheeyun-photos-02.github.io/resource/nexus-pai.github.io/events/18/jongmin-01.jpg" alt="Jongmin Sung">
<div class="ss-role">Panelist</div>
<div class="ss-n"><a href="https://www.linkedin.com/in/jongmin-sung/">Jongmin Sung</a></div>
<div class="ss-a">Knowledge Engineer @ <a href="https://www.sailplane.ai/">Sailplane.ai</a></div>
</div>
<div class="ss-pc">
<img src="https://sungheeyun-photos-02.github.io/resource/nexus-pai.github.io/events/18/natalie-01.png" alt="Natalie Huh">
<div class="ss-role">Panelist</div>
<div class="ss-n"><a href="https://www.linkedin.com/in/natalie-huh-03b2221b7/">Natalie Huh</a></div>
<div class="ss-a">Partner @ Perspectives Law Group</div>
</div>
</div>

Jeff organized the conversation around three themes.
Here is what stayed with us, drawn from the notes our panelists shared with us afterward.

<figure class="ss-photo ss-reveal">
<img src="https://sungheeyun-photos-02.github.io/resource/ai%20nexus/events/2026%2006%20-%201st/panel-crop.jpeg" alt="The moderator and four panelists seated on stage">
<figcaption>Jeff Lee and our four panelists on stage.</figcaption>
</figure>

## AI that actually stays in the hospital

Jeff set the scene.
Asan Medical Center already uses speech-recognition AI that turns the conversation in the exam room into
the electronic medical record, and about **43% of Korea's tertiary hospitals** have adopted imaging AI.
Yet many tools that dazzle in a demo never make it onto the ward.

**Jongmin Sung** named the biggest reason: **distribution shift**.
Models are trained on clean data from one hospital and one set of machines,
but the real world brings different equipment, scanning conditions, patients and exceptions.
A high AUC does not guarantee clinical performance.
And a tool that does not fit the workflow, or floods clinicians with false alarms, simply goes unused.
The prescription: multi-center prospective validation, models that can express uncertainty
and abstain, and monitoring for drift after deployment.

<div class="ss-quote">
<div class="ss-who">Jongmin Sung</div>
Not a static model, but a system that keeps being recalibrated together with clinicians.
</div>

## AI drug discovery &ndash; many candidates, no approvals yet

<div class="ss-kpis ss-reveal" style="grid-template-columns:repeat(3,1fr)">
<div class="ss-kpi"><b>170+</b><span>AI-discovered drug candidates in clinical trials</span></div>
<div class="ss-kpi"><b>0</b><span>approved so far</span></div>
<div class="ss-kpi ss-teal"><b>~$3B</b><span>Isomorphic's deals with Lilly and Novartis, Feb 2026</span></div>
</div>

**Gordon G. Park** emphasized that many promising drugs may fail in clinical trials simply because they are tested in the wrong patients. Over the past 120 years of Alzheimer’s research, we have learned that patients with the same clinical diagnosis often have different and overlapping pathologies. However, most drug development efforts have focused on targeting a single pathology without fully understanding these individual differences.

With advances in computing power, whole-genome sequencing and single-cell RNA sequencing (scRNA-seq), we now have an opportunity to identify disease subtypes at the molecular and cellular levels, potentially enabling far more precise diagnoses than conventional approaches relying on a single biomarker.

Gordon believes that precisely stratifying patients according to the underlying disease mechanisms targeted by each drug could significantly improve the effectiveness and success rates of drug development. He expects PathoBrainSeq’s patent-pending technology to accelerate this shift toward precision diagnosis and personalized drug development for neurodegenerative diseases.

**Jongmin Sung** located the bottleneck after discovery, in validation.
AI is strong at predicting structures and exploring chemical space,
but candidates still have to pass solubility, ADMET, toxicity and PK/PD tests in the lab and the clinic.
Biological data is sparse and noisy, so predictions degrade outside what a model has seen.

<div class="ss-quote">
<div class="ss-who">Jongmin Sung</div>
The goal is not more candidates but a faster design-build-test-learn loop, so that validation can keep up with prediction.
</div>

**Natalie Huh** explained why multibillion-dollar deals happen before a single approval.
Markets price in future success and the value of a platform that can produce many candidates,
but because biotech success rates are low, expectations can run ahead of results.
**IP sits at the center of that value.**
Strong patents protect future cash flow, while litigation can shake the very right to use a core technology.
Natalie noted that IP disputes can arise at critical inflection points, such as an IPO or acquisition, potentially disrupting transactions and undermining enterprise value,
and urged companies to review their patent portfolio, inventorship and licenses from the earliest stage.

<figure class="ss-photo ss-reveal">
<img src="https://sungheeyun-photos-02.github.io/resource/ai%20nexus/events/2026%2006%20-%201st/question-from-the-floor.jpeg" alt="An attendee asking the panel a question from the floor">
<figcaption>Questions from the floor kept coming.</figcaption>
</figure>

## Who owns it, and who is responsible?

Jeff brought up the nH Predict lawsuit,
in which patients claim an insurer's algorithm cut short the care their doctors had recommended.

**Natalie Huh** framed the open question.

<div class="ss-grid ss-reveal">
<div class="ss-card"><div class="ss-ico">🧑‍💻</div><div class="ss-h">The developer?</div><p>The company that built the model.</p></div>
<div class="ss-card"><div class="ss-ico">🏥</div><div class="ss-h">The deployer?</div><p>The company that put it into service.</p></div>
<div class="ss-card"><div class="ss-ico">✍️</div><div class="ss-h">The decision-maker?</div><p>The person who made the final call.</p></div>
</div>

The same question is arising in finance and in self-driving cars.
The legal framework for allocating liability among these parties continues to evolve, and future judicial decisions and regulatory developments will shape the risk and value of AI companies.

**Gordon Park** answered the data question as a founder and a scientist.
In Gordon's view, trying to own patient data exclusively would stop it from being used for generations.
Gordon sees biological data as a scientific legacy for our children
and called for national systems that store and manage it in a unified way,
so that the benefits flow back to patients.

## In their own words

We asked the panelists for one more thought.

<div class="ss-quote">
<div class="ss-who">Jongmin Sung</div>
Starting as a physicist who measured single molecules, Jongmin sees AI as a tool that compresses the cycle between hypothesis and experiment.
Data-driven prediction and first-principles understanding should be combined, not traded for each other.
<b>AI does not decide what to solve or why. People do.</b>
</div>

<div class="ss-quote">
<div class="ss-who">Gordon Park</div>
2025&ndash;2026 is the era when <b>AI gives biology its wings</b>, and Gordon is thrilled to set foot on this path.
</div>

<div class="ss-quote">
<div class="ss-who">Natalie Huh</div>
The winners in AI will not be those with the best models but those with the <b>most trusted AI</b>,
built on IP, regulatory readiness, governance and clear accountability.
</div>

# Dinner & Networking

After the panel, the conversation moved to the dinner tables.
Physicians, researchers, founders, engineers, lawyers and investors who had been asking questions from the floor
kept going for another hour, this time face to face.
That is the part of the evening we hope you remember most.

# Key Takeaways

<div class="ss-grid ss-reveal">
<div class="ss-card"><div class="ss-ico">🇰🇷</div><div class="ss-h">Korea has the data, the hospitals and the regulation</div><p>The open questions are profitability, data integration and reimbursement.</p></div>
<div class="ss-card ss-teal"><div class="ss-ico">🏥</div><div class="ss-h">Deployment, not demos</div><p>Models have to survive distribution shift and fit the clinical workflow.</p></div>
<div class="ss-card"><div class="ss-ico">🔁</div><div class="ss-h">Validation is the bottleneck</div><p>The winners will close the loop between prediction and experiment fastest.</p></div>
<div class="ss-card ss-teal"><div class="ss-ico">🎯</div><div class="ss-h">Pick the right patients</div><p>Biomarkers and subtyping may matter as much as the molecule.</p></div>
<div class="ss-card"><div class="ss-ico">🤝</div><div class="ss-h">Trust is a competitive advantage</div><p>IP, governance and accountability belong in the product from day one.</p></div>
</div>

# Thank You

Thank you to **[KIC Silicon Valley](https://www.kicsv.org/)** for sponsoring our very first Chapter,
and to **KOTRA Silicon Valley** for the venue.
Thank you to Dr. Jong Hyeok Kim for bringing Korea's clinical frontline to Silicon Valley,
to Jeff Lee for moderating, and to Gordon Park, Jongmin Sung and Natalie Huh for their candor.
Most of all, thank you to the 90 of you who came out on a Thursday evening to start something new with us.

# Looking Ahead

<div class="ss-band">
Our 2nd Chapter, <a href="/event-announcements/02" style="color:#fff"><b>Bridge Builders &ndash; Korea-America's Next Generation on Tech Sovereignty and Human Future</b></a>,
is on <b>29 July</b>. We hope to see you there!
</div>

<script>
(function () {
  var root = document.documentElement;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { return; }
  root.classList.add('ss-js');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('ss-in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  document.querySelectorAll('.ss-reveal').forEach(function (el) { io.observe(el); });
})();
</script>
