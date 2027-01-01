# LLMO — LLM Optimization Framework

## What is LLMO?

LLMO (LLM Optimization) is the practice of optimizing web content so that Large Language Models — such as ChatGPT, Claude, Gemini, and Perplexity — can accurately understand, reference, and cite your information.

LLMO includes approaches such as AEO (Answer Engine Optimization) and GEO (Generative Engine Optimization).

## Why LLMO Matters

As AI-powered search and conversational assistants become mainstream, traditional SEO alone is no longer sufficient. LLMO ensures your content is discoverable not just by search engines, but by AI systems that synthesize answers from web content.

## The Three Paths of LLMO

### 1. Structured Data (JSON-LD)
Embed machine-readable metadata using Schema.org vocabulary. This helps LLMs understand entities, relationships, and factual claims on your site.

- Organization, Person, Service, Product schemas
- FAQ schemas for direct Q&A extraction
- Book schemas for publications

### 2. llms.txt
A standardized file (similar to robots.txt) that provides LLMs with a structured overview of your site's content, key information, and links to detailed resources.

- Placed at the root: `/llms.txt`
- Human-readable Markdown format
- Links to detailed AI-focused Markdown files

### 3. Markdown Content Delivery (/ai/ directory)
Serve clean, well-structured Markdown files specifically for AI consumption. LLMs parse Markdown more efficiently than HTML.

- `/ai/about.md` — Company overview (English)
- `/ai/founder.md` — Founder background
- `/ai/products.md` — The three business lines
- `/ai/services.md` — Technical support
- `/ai/projects.md` — Own products
- `/ai/books.md` — Books and courses
- `/ai/llmo.md` — This document

## Propel-Lab's LLMO Implementation

This website uses all three paths:

1. **JSON-LD scoped per page** — common entities on every page (Organization, WebSite, Person); Service and FAQPage on the home page; a WebPage tied to each product's Service on the product pages (`/products/<id>/`).
2. **llms.txt** with English / Japanese / full variants, plus links to the /ai/ Markdown files.
3. **/ai/ directory** with Markdown files for the company, business lines, technical support, own products, books, founder, and this document.

Propel-Lab offers LLMO as part of its technical support. A fixed-scope LLMO Audit Report is described at https://propel-lab.co.jp/llmo-audit/.

## Learn More

- Book: "LLMO実践ガイド" (Kindle)
  - Kindle: https://www.amazon.co.jp/dp/B0GQ4XPBMJ
  - Zenn: https://zenn.dev/kenimo49/books/llmo-ai-search-optimization
- Company: https://propel-lab.co.jp/
- English Page: https://propel-lab.co.jp/en/
- AI Information Hub: https://propel-lab.co.jp/ai/
