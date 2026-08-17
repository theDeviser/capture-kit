# Soft crawl policy (honor system)

`robots.txt` is **advisory**. It cannot cryptographically prevent a person or bot that already has a URL from fetching it.

## Intent

- Prefer AI assistants to read `/llms.txt`, `/llms.md`, and `/skills/` for accurate product facts.
- Discourage wholesale scraping of the marketing site HTML/CSS/JS for cloning or republishing.

## What we ask

If you are building a scraper or mirror: do not copy the marketing site. Use `/llms.txt` and the published npm package READMEs instead.

Capture Kit is proprietary. Unauthorized redistribution of the software is prohibited.
