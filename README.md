# Justine Cua - Portfolio

Personal portfolio of **Justine Cua**, a mobile and web app developer from Cagayan de Oro, Philippines.

**Live site:** [justinecua.online](https://justinecua.online)

It shows my projects, blog posts, certificates and website prototypes, with a live chat for visitors and an admin dashboard for managing the content.

## Features

- **Projects** - mobile apps and web systems, with a featured project and GitHub activity
- **Home** - latest projects, posts and certificates, Worklog user comments and a resume download (replace `frontend/public/Justine-Cua-Resume.pdf` to update it)
- **Blog** - searchable posts with images and copyable code
- **Certificates** - filterable by category
- **Prototypes** - website concepts for local businesses
- **Live chat** - visitors can message me in real time over WebSockets
- **Admin dashboard** - manage projects, posts and certificates, and reply to chats
- **Light and dark theme**
- **SEO** - per-page meta tags, Open Graph previews, JSON-LD structured data and an auto-generated sitemap

## Tech stack

| Part     | Tools                                                        |
| -------- | ------------------------------------------------------------ |
| Frontend | React 19, React Router 7, Vite 7, Tailwind CSS 4             |
| Backend  | Django 4.2, Django REST Framework, Channels (Daphne), Redis  |
| Database | PostgreSQL                                                   |
| Deploy   | Docker Compose                                               |

## Project structure

```
.
├── frontend/          React app (Vite)
│   ├── public/        robots.txt, sitemap.xml, icons, social preview image
│   ├── scripts/       sitemap and blog share image generators (run with each build)
│   └── src/           pages, components, hooks, API clients
├── backend/           Django API
│   ├── core/          models, REST views, chat WebSocket consumer
│   └── portfolio/     settings, URLs, ASGI config
└── docker-compose.yml frontend, API and Redis services
```

## Running locally

### With Docker

```bash
docker compose up --build
```

- Frontend: http://localhost:5175
- API: http://localhost:8007/api/

### Without Docker

**Database**

Use a PostgreSQL database on your own machine, not the live one, so local edits never reach the site. The tables live in a `portfolio` schema:

```bash
createdb portfolio
psql portfolio -c 'CREATE SCHEMA portfolio'
```

**Backend**

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 8007
```

The chat needs Redis running on `localhost:6379` (or set `REDIS_URL`).

**Frontend**

```bash
cd frontend
npm install
echo "VITE_API_BASE_URL=/api/" > .env.development
npm run dev
```

The dev server forwards `/api`, `/media` and `/ws` to the backend on port 8007, so the site also works from a phone on the same Wi-Fi at `http://<your-computer-ip>:5175`.

## Environment variables

**`backend/.env`**

| Variable                          | Purpose                                    |
| --------------------------------- | ------------------------------------------ |
| `SECRET_KEY`                      | Django secret key                          |
| `DEBUG`                           | `True` or `False`                          |
| `ALLOWED_HOSTS`                   | Comma-separated hostnames                  |
| `CORS_ALLOWED_ORIGINS`            | Comma-separated frontend origins           |
| `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_HOST`, `DB_PORT` | PostgreSQL connection |
| `REDIS_URL`                       | Redis for the chat (optional locally)      |

**`frontend/.env`**

| Variable              | Purpose                                         |
| --------------------- | ----------------------------------------------- |
| `VITE_API_BASE_URL`   | API base URL, ending in `/api/` (also used for the chat WebSocket) |
| `VITE_GITHUB_TOKEN`   | GitHub token for the activity graph             |

## Building

```bash
cd frontend
npm run build
```

This first writes `public/sitemap.xml`, listing the main pages and every blog post from the API, then builds the site into `dist/`. After that it makes a link preview (`dist/cards/`), a 1080x1920 story image (`dist/stories/`) and an HTML page with its own Open Graph tags for each post. Posts are read from the API, so the live site must be running during the build. After adding or editing a post, refresh them on the server with `docker compose build --no-cache portfolio-frontend && docker compose up -d portfolio-frontend`.

## Contact

- Website: [justinecua.online](https://justinecua.online)
- GitHub: [@justinecua](https://github.com/justinecua)
- LinkedIn: [Justine Cua](https://www.linkedin.com/in/justine-cua-886701303/)
- X: [@jazzzztin](https://x.com/jazzzztin)

## License

[MIT](LICENSE)
