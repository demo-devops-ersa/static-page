# Static Page (NovaCloud)

A lightweight, responsive dark-mode landing page built with pure HTML5, CSS3, and Vanilla JavaScript, packaged with a hardened non-root Nginx Alpine container.

## Features

- **Zero Build Step**: Pure HTML5, CSS3, and Vanilla JS.
- **Modern Dark UI**: Glassmorphism cards, gradient accents, and responsive grid layout.
- **Interactive Components**: Mobile navigation drawer, scroll-spy navbar, tabbed company info, scroll-reveal animations, and client-side contact form validation.
- **Production-Ready Container**: Non-root `nginx:1.27-alpine` image with `/healthz` endpoint, security headers, and gzip compression.

## Project Structure

```text
static-page/
├── css/
│   └── style.css
├── js/
│   └── main.js
├── index.html
├── nginx.conf
├── Dockerfile
├── docker-compose.yaml
├── .gitignore
└── README.md
```

## Local Development

Open `index.html` directly in a browser or serve it with any static file server:

```bash
python3 -m http.server 8082
```

Then visit `http://localhost:8082`.

## Running with Docker

### Docker Compose

```bash
docker compose up --build -d
```

The site will be available at `http://localhost:8082` (override via `PORT=9000 docker compose up -d`).

### Docker CLI

```bash
docker build -t static-page .
docker run -d -p 8082:80 --name static-page static-page
```

Health check endpoint:

```bash
curl -i http://localhost:8082/healthz
```
