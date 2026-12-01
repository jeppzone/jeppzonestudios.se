# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A mixed audience. Primary: companies and recruiters looking to hire a freelance fullstack developer in Gothenburg, who scan the page to judge experience and then get in touch. Secondary: people arriving from Jesper's side projects, YouTube channels or personal network, who want to see who is behind them.

## Product Purpose

The personal site of Jesper Olsson Laine, who works as a freelance software developer under the company name Jeppzone Studios. It shows experience, stack, education and side projects, and gives a direct way to make contact. Success: a visitor quickly understands who Jesper is and what he has built, and a potential client emails.

## Positioning

A real, specific track record rather than generic consultant claims: years of payment-platform work at Stena Line (first via Cygni, then via Jeppzone Studios, plus a new B2B booking platform since 2025), a search engine at Volvo Cars, an MSc in Interaction Design and a BSc in Software Engineering from Chalmers, and shipped side projects (PickemSZN, Quizter, fyndar.se, formtorget.se).

## Operating Context

Single static page (SvelteKit, prerendered) with anchor navigation: About, Stack, Experience, Education, Projects, Contact. Visitors usually arrive from LinkedIn, proposals, search, or links from side projects.

## Capabilities and Constraints

- Static site; no backend, no forms. Contact is a mailto link (jesper@jeppzonestudios.se), plus GitHub and LinkedIn.
- Existing SEO metadata and JSON-LD must keep working.
- PostHog analytics and Google AdSense scripts are loaded in app.html.
- Copy may be tightened and labelled, but no new claims are added.

## Brand Commitments

- Name: Jeppzone Studios; person: Jesper Olsson Laine. Favicon at static/favicon.ico is the only existing logo asset.
- Must not feel like: dark ground with neon glow, gradients and glass; a generic SaaS template (centered hero, icon-tile grids, pill badges, stock CTAs); loud or gimmicky motion that gets in the way of reading.

## Evidence on Hand

- All content currently in src/components (experience, stack, education, projects, contact).
- No photo in the repo (SEO references /profile.jpg, which is not in static/). No project screenshots, client logos, testimonials or metrics. Do not invent any of these.

## Product Principles

1. Specific facts beat adjectives: let dates, employers and shipped projects carry credibility.
2. Contact is always one step away.
3. Readable first: the page is scanned by busy people, so hierarchy and legibility come before effect.
4. Personal, not corporate: it is one developer's site and should feel made by a person.
