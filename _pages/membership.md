---
date: Thu May 14 00:59:25 PDT 2026
last_modified_at: Fri Jul 10 17:00:46 PDT 2026
layout: single
title: AI Nexus Membership
permalink: /membership/
toc: true
toc_label: "ToC"
toc_icon: "cog"
toc_sticky: true
---

<style>
/* right-hand ToC: top-level sections only (Sunghee, 10-Dec-2026) */
.toc .toc__menu li > ul{display:none !important}

/* Membership page: colourful panels, step and benefit cards (Sunghee, 10-Dec-2026) */
.page__content .mb-hero{border-radius:16px;padding:1.1em 1.3em;margin:.4em 0 1.3em;color:#E8EEFF;
  background:radial-gradient(circle at 90% 10%,rgba(59,107,255,.45),transparent 45%),linear-gradient(135deg,#0E1E58 0%,#1D3799 60%,#7048E8 100%)}
.page__content .mb-hero p{margin:0 0 .5em}.page__content .mb-hero p:last-child{margin-bottom:0}
.page__content .mb-hero a{color:#F5C451 !important;font-weight:700}
.page__content .mb-hero .emph{color:#FFD8A8 !important;font-weight:700}
.page__content h1#become-an-ai-nexus-member,.page__content h1#our-three-pillars,.page__content h1#why-ai-nexus,.page__content h1#exclusive-member-benefits,
.page__content h1#join-ai-nexus-today,.page__content h1#ready-to-transform-your-professional-landscape{color:#fff;border:0;border-radius:14px;
  padding:.5em .9em;margin-top:1.5em;font-size:1.4em;line-height:1.25;box-shadow:0 6px 18px rgba(14,30,88,.18);scroll-margin-top:4.5em}
.page__content h1#become-an-ai-nexus-member{background:linear-gradient(120deg,#0E3B2A 0%,#1E7A4E 55%,#2FA36B 100%)}
.page__content h1#our-three-pillars{background:linear-gradient(120deg,#2A1458 0%,#7048E8 60%,#9C7BF0 100%)}
.page__content h1#why-ai-nexus{background:linear-gradient(120deg,#0B3B4A 0%,#0B7285 55%,#1FB5C9 100%)}
.page__content h1#exclusive-member-benefits{background:linear-gradient(120deg,#6B3A00 0%,#B7791F 55%,#E8B23A 100%)}
.page__content h1#join-ai-nexus-today{background:linear-gradient(120deg,#5A0F2E 0%,#C2255C 55%,#E8590C 100%)}
.page__content h1#ready-to-transform-your-professional-landscape{background:linear-gradient(120deg,#1F2933 0%,#3E4C59 55%,#7B8794 100%)}
.page__content h1#become-an-ai-nexus-member::before{content:"🪪 "}.page__content h1#our-three-pillars::before{content:"🏛️ "}
.page__content h1#why-ai-nexus::before{content:"🌱 "}.page__content h1#exclusive-member-benefits::before{content:"🎁 "}
.page__content h1#join-ai-nexus-today::before{content:"🤝 "}.page__content h1#ready-to-transform-your-professional-landscape::before{content:"🚀 "}
/* numbered steps */
.page__content ol.mb-steps{list-style:none;counter-reset:mbs;margin:.9em 0 1em;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:.9em}
.page__content ol.mb-steps>li{counter-increment:mbs;position:relative;margin:0;padding:2.9em 1.1em 1em;border-radius:14px;background:#fff;color:#1F2933;
  border:1px solid #E3E7EF;border-top:6px solid var(--mbc,#1E7A4E);box-shadow:0 2px 8px rgba(14,30,88,.07);font-size:.92em;line-height:1.5}
.page__content ol.mb-steps>li::before{content:counter(mbs);position:absolute;top:.75em;left:1.05em;width:1.85em;height:1.85em;border-radius:50%;
  background:var(--mbc,#1E7A4E);color:#fff;font-weight:800;display:flex;align-items:center;justify-content:center}
/* three pillars */
.page__content .mb-pillars{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:.9em;margin:.9em 0 1em}
.page__content .mb-pillars>p{margin:0;padding:1em 1.05em;border-radius:14px;color:#fff;font-size:.92em;line-height:1.5;box-shadow:0 4px 14px rgba(14,30,88,.15)}
.page__content .mb-pillars>p{background:linear-gradient(150deg,#2A1458,#7048E8)}
.page__content .mb-pillars>p strong:first-child{display:block;font-size:1.15em;margin-bottom:.35em;color:#FFE08A}
.page__content .mb-pillars a{color:#FFE08A !important;font-weight:700}
/* partners as chips */
.page__content ul.mb-partners{list-style:none;margin:.6em 0 1em;padding:0;display:flex;flex-wrap:wrap;gap:.5em}
.page__content ul.mb-partners>li{margin:0;padding:.45em .95em;border-radius:14px;font-size:.88em;border:1.5px solid #0B7285;background:#E6F4F6;color:#0B4F5C}
.page__content ul.mb-partners>li::before{content:"🤝 "}
/* benefit cards */
.page__content .mb-bens{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:.9em;margin:.9em 0 1.2em}
.page__content .mb-ben{padding:.2em 1.05em .6em;border-radius:14px;background:#fff;color:#1F2933;border:1px solid #E3E7EF;
  border-top:6px solid var(--mbc);box-shadow:0 2px 8px rgba(14,30,88,.07);font-size:.9em}
.page__content .mb-ben h2{font-size:1.05em;margin:.7em 0 .4em;padding:0;border:0;color:var(--mbc);scroll-margin-top:4.5em}
.page__content .mb-ben h2::before{content:var(--mbi) " "}
.page__content .mb-ben ul{margin:0 0 .4em;padding-left:1.1em}
.page__content .mb-ben li{margin:.25em 0;line-height:1.45}
.page__content .mb-ben li::marker{color:var(--mbc)}
.page__content .mb-ben{--mbc:#9A6212}
.page__content .mb-b1{--mbi:"🎙️"}.page__content .mb-b2{--mbi:"🥂"}.page__content .mb-b3{--mbi:"📣"}
.page__content .mb-b4{--mbi:"🌱"}.page__content .mb-b5{--mbi:"💻"}.page__content .mb-b6{--mbi:"🧭"}
.page__content .mb-b7{--mbi:"🗳️"}
/* call-to-action panels */
.page__content .mb-cta{border-radius:16px;padding:1.1em 1.3em;margin:.8em 0 1.2em;color:#fff;
  background:radial-gradient(circle at 90% 10%,rgba(255,255,255,.18),transparent 45%),linear-gradient(135deg,#5A0F2E 0%,#C2255C 55%,#E8590C 100%)}
.page__content .mb-cta.mb-cta2{background:radial-gradient(circle at 90% 10%,rgba(245,196,81,.25),transparent 45%),linear-gradient(135deg,#0E1E58 0%,#1D3799 60%,#0B7285 100%)}
.page__content .mb-cta p{margin:0 0 .7em}.page__content .mb-cta p:last-child{margin-bottom:0}
.page__content .mb-cta a{color:#FFE08A !important;font-weight:700}
.page__content .mb-cta .emph{color:#FFE08A !important;font-weight:700}
.page__content .mb-cta .eemph{display:inline-block;margin-top:.2em;padding:.4em 1em;border-radius:999px;background:#F5C451;color:#0E1E58 !important;font-weight:800}
@media (max-width:480px){.page__content .mb-bens,.page__content .mb-pillars,.page__content ol.mb-steps{grid-template-columns:1fr}}
</style>

<div class="mb-hero" markdown="1">
Welcome to the [AI Nexus](/) Membership Page!

[Silicon Valley AI Nexus](/): a <span class="emph">movement</span> turning AI's impact on society into <span class="emph">real-world action</span>.

<span class="emph">AI must advance human flourishing, not diminish it.</span>
</div>

# Become an AI Nexus Member

1. **Qualify**: attend **any one AI Nexus event**, in person or online. <span class="emph">K-PAI members qualify automatically.</span>
1. **Join** our <a target="_blank" href="https://invite.kakao.com/tc/WILY3ul3un">AI Nexus KakaoTalk Team Chat Room</a>, approved by [Sunghee Yun](https://sungheeyun.github.io){:target="_blank"}. You're in!
{: .mb-steps}

# Our Three Pillars

<div class="mb-pillars" markdown="1">
**Explore & Lead** Forums, the [AI & Humanity Council](/pr-faq/ai-humanity-council/2029){:target="_blank"} and research.

**Elevate Community** Mentorship, showcases and connections.

**Give Back to Society** Engaging governments, academia and the public.
</div>

# Why AI Nexus?

Grown **tenfold** to **100+ attendees** per monthly forum, from <span class="emph">chips to medical AI, law and climate</span>.

Strategic partners:

- **Seoul National University College of Engineering**
- **KIC Silicon Valley**
- **KOTRA Silicon Valley**
- **Korean Consulate General in San Francisco**
{: .mb-partners}

<!--
- **Stanford University** and **UC Berkeley** (International Cooperation Framework)
-->

**Bridging Korean and global tech ecosystems.**

# Exclusive Member Benefits

<div class="mb-bens" markdown="1">

<div class="mb-ben mb-b1" markdown="1">

## Forums & Thought Leadership
- Monthly forums with world-class speakers
- Startup pitch showcases
- AI & Humanity Council think tank

</div>

<div class="mb-ben mb-b2" markdown="1">

## Private Gatherings & Community Access
- Private gatherings and investor meetups
- Distinguished guests
- Member channels (Kakao, Slack)

</div>

<div class="mb-ben mb-b3" markdown="1">

## Presentation & Publication Opportunities
- Showcase your work
- Speak at forums
- Write and lead workshops

</div>

<div class="mb-ben mb-b4" markdown="1">

## Mentorship & Professional Growth
- Experts across AI, biotech, law and more
- Member-to-member mentorship
- Career and startup guidance

</div>

<div class="mb-ben mb-b5" markdown="1">

## Members-Only Digital Resources
- Online member directory
- Recorded forum sessions
- Curated insights and reports

</div>

<div class="mb-ben mb-b6" markdown="1">

## Leadership & Governance Opportunities
- Lead Interest Groups and committees
- Shape partnerships, programs and policy

</div>

<div class="mb-ben mb-b7" markdown="1">

## Voting Rights
- Vote on initiatives and themes

</div>

</div>

<!--

# Our Upcoming 2026 Programming

Here's a glimpse of what AI Nexus members can look forward to:

| Month | Forum |
|-------|-------|
| **May** | The AI Foundry (featuring Amazon + OpenAI engineers) |
| **Jun** | The Silicon Stethoscope (AI × Medicine) |
| **Jul** | AI Nexus – KASC Joint Colloquium (w/ 25 students from US & Korea) |
| **Sep** | KIC SV – AI Nexus – Consulate Joint Event |
| **Oct** | AI Nexus – Consulate General Co-hosted Event |
| **Nov** | Legal Frontiers (exploring AI, Law & Ethics) |
| **Dec** | Year End Celebration (co-hosted with KOTRA SV) |

Plus — the launch of the **AI & Humanity Council**, startup pitch integration
at every forum, monthly live broadcasting, and much more.

-->

# Join AI Nexus Today

<div class="mb-cta" markdown="1">
Attend any event, then join our <a target="_blank" href="https://invite.kakao.com/tc/WILY3ul3un">KakaoTalk Team Chat Room</a>.

Join [**AI Nexus**](/): <span class="emph">don't just talk about the future, build it</span>.
</div>

# Ready to Transform Your Professional Landscape?

<div class="mb-cta mb-cta2" markdown="1">
Propel your career and your impact.

<span class="eemph">AI Nexus — Where Bold Ideas Meet Purposeful Action.</span>
</div>
