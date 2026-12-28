# 2FM Bag Store

[![CI](https://github.com/KJoelMubuuke/2fm-bagstore/actions/workflows/ci.yml/badge.svg)](https://github.com/KJoelMubuuke/2fm-bagstore/actions/workflows/ci.yml)

The online shop window of a handbag store in Kampala. Customers browse the bags, fill an order bag and send the order to the store on WhatsApp.

**[Live site](https://2fm-bagstore.vercel.app)** · React 18 · Vite 5 · Vitest

![A bag from the store](public/images/bag-21.jpg)

## Why WhatsApp

The store already takes its orders on WhatsApp. The site prepares a complete message with items, quantities and the total, so there is no payment system or server to run.

## Run it

```bash
npm install
npm run dev
```

## Structure

| Path | Responsibility |
|---|---|
| `src/domain` | The rules: order bag, search and the WhatsApp message. No React. |
| `src/data/products.js` | The products. Edit this file to change prices or add bags. |
| `src/pages`, `src/components` | Interface |
| `public` | Images, policy pages, `robots.txt` and `sitemap.xml` |

## Tests

```bash
npm test
```

They cover the rules, an order from the first click to the WhatsApp message, and the product list: every bag needs a price, a known segment and an existing image.

## Limitations

- The order bag is lost when the page is reloaded.
- Stock is not tracked. The store confirms availability on WhatsApp.
