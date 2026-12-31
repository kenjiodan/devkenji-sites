# Daniel Kenji — Sites & Paid Traffic

Portfolio website for **Daniel Kenji**, web designer and paid/organic traffic
manager for local businesses. Live concept demos, services, launch pricing and
a project builder that opens a pre-filled WhatsApp conversation.

- Instagram: [@devkenji.sites](https://instagram.com/devkenji.sites/)
- WhatsApp: +55 92 98832-4897

## Live concept demos

| Concept | Segment | URL |
| --- | --- | --- |
| Lumière Estética Avançada | Aesthetics clinic | https://conceito-lumiere-estetica.devdanielkenji.workers.dev/ |
| Navalha & Co. | Barbershop | https://conceito-navalha-co.devdanielkenji.workers.dev/ |
| Sabor & Brasa | Restaurant | https://conceito-sabor-e-brasa.devdanielkenji.workers.dev/ |

All three are fictional brands created for demonstration purposes.

## Features

- Premium black + lime identity built around the DK monogram logo
- Interactive "build your project" section that composes a WhatsApp message
- Instagram presence section with QR code
- Launch pricing section and FAQ accordion
- Scroll animations, floating WhatsApp button, mobile-first layout
- No framework: plain HTML, CSS and JavaScript

## Project structure

```
.
├── index.html            # main page (hosting target)
├── 404.html
├── robots.txt
├── assets/
│   ├── css/style.css
│   ├── js/main.js
│   └── img/              # DK logo + favicon
└── docs/
    └── deploy.md
```

## Run locally

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Deploy

Published on **Cloudflare** from this repository (`devkenji-sites`), `main`
branch, no build command, output at the root. See
[`docs/deploy.md`](docs/deploy.md). Every commit to `main` ships a new version.
