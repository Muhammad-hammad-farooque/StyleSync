# StyleSync — Virtual Outfit Try-On & Color Matching Platform

AI-powered virtual outfit try-on platform focused on **South Asian skin tones** and **local fashion** (Shalwar Kameez, Sherwani, Saree, Lehenga), serving both men and women equally.

---

## Architecture

```
┌─────────────────────────────────────────────────┐
│                  USER LAYER                      │
│  ┌─────────────┐         ┌──────────────┐       │
│  │  Web Browser│         │ Mobile Browser│       │
│  └──────┬──────┘         └──────┬───────┘       │
└─────────┼────────────────────────┼───────────────┘
          │                        │
┌─────────▼────────────────────────▼───────────────┐
│              PRESENTATION LAYER                   │
│  ┌──────────────────────────────────────┐        │
│  │         React.js Frontend            │        │
│  │  Avatar Canvas | Catalog | AI Panel  │        │
│  └──────────────────┬───────────────────┘        │
└─────────────────────┼────────────────────────────┘
                      │
┌─────────────────────▼────────────────────────────┐
│              APPLICATION LAYER                    │
│  ┌──────────┐  ┌──────────┐  ┌────────────┐     │
│  │ Avatar   │  │ Catalog  │  │ AI Engine  │     │
│  │ Engine   │  │ Manager  │  │ Color+Rate │     │
│  └──────────┘  └──────────┘  └────────────┘     │
│  ┌──────────┐  ┌──────────┐  ┌────────────┐     │
│  │ Auth     │  │ Outfit   │  │ Try-On     │     │
│  │ Service  │  │ Saver    │  │ IDM-VTON   │     │
│  └──────────┘  └──────────┘  └────────────┘     │
└──────────────────────────────────────────────────┘
                      │
┌─────────────────────▼────────────────────────────┐
│                DATA LAYER                         │
│  ┌──────────────┐  ┌──────────┐  ┌───────────┐  │
│  │  PostgreSQL  │  │Cloudinary│  │  Redis    │  │
│  │  Users/Data  │  │  Images  │  │  Cache    │  │
│  └──────────────┘  └──────────┘  └───────────┘  │
└──────────────────────────────────────────────────┘
```

### Avatar Layer System

```
Layer 1: Base Avatar (skin tone)
Layer 2: Top (shirt/kameez/t-shirt)
Layer 3: Bottom (pant/shalwar/jeans)
Layer 4: Shoes (formal/casual/khussa)
Layer 5: Accessories (belt/watch/dupatta)

All layers → SVG Composition → Combined Image
```

---

## Tech Stack

### Frontend

| Technology | Purpose |
|-----------|---------|
| React 18 | Web application framework |
| Vite 5 | Build tool |
| Tailwind CSS 3 | Styling (navy/gold/cream theme) |
| SVG | Avatar layer composition |
| Axios | API calls |

### Backend

| Technology | Purpose |
|-----------|---------|
| Python 3.11+ | Primary language |
| FastAPI | REST API framework |
| SQLAlchemy 2.0 | ORM |
| Pydantic v2 | Data validation |
| Uvicorn | ASGI server |
| uv | Python package manager |

### AI / ML

| Technology | Purpose |
|-----------|---------|
| Gemini API | Color rating + outfit suggestions |
| OpenCV *(Phase 2)* | Image processing |
| IDM-VTON *(Phase 2)* | Real photo try-on |

### Storage & Media

| Technology | Purpose |
|-----------|---------|
| PostgreSQL 15+ | Primary database |
| Cloudinary | Clothing images CDN |
| Redis | Caching (outfit ratings) |

### DevOps

| Technology | Purpose |
|-----------|---------|
| Docker | Containerization |
| Docker Compose | Local development |
| uv | Fast Python package management |

---

## Getting Started

### Prerequisites

- Python 3.11+
- Node.js 20+
- Docker & Docker Compose *(optional)*
- uv *(fast Python package manager)* — install with `powershell -c "irm https://astral.sh/uv/install.ps1 | iex"`

### Quick Start (Local)

```bash
# 1. Backend
cd backend
uv venv
uv pip install -r requirements.txt
uv run uvicorn app.main:app --reload
# → API running at http://localhost:8000
# → Docs at http://localhost:8000/docs

# 2. Frontend (separate terminal)
cd frontend
npm install
npm run dev
# → App running at http://localhost:5173

# 3. Seed the database (requires PostgreSQL)
uv run python seed.py
```

### Quick Start (Docker)

```bash
docker compose up -d
docker compose exec backend uv run python seed.py
# → Frontend: http://localhost:5173
# → API: http://localhost:8000
# → Docs: http://localhost:8000/docs
```

---

## Project Structure

```
StyleSync/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                 # FastAPI app entry point
│   │   ├── config.py               # Settings / env vars
│   │   ├── database.py             # SQLAlchemy engine + session
│   │   ├── models/
│   │   │   ├── user.py             # User model
│   │   │   ├── catalog.py          # Category, Clothes, ColorPalette
│   │   │   └── outfit.py           # Outfit, Opinion
│   │   ├── schemas/
│   │   │   ├── user.py             # Register, Login, Profile
│   │   │   ├── catalog.py          # ClothesResponse, FilterParams
│   │   │   └── outfit.py           # OutfitCreate, RatingRequest
│   │   ├── routers/
│   │   │   ├── auth.py             # POST /auth/register, /login, /refresh
│   │   │   ├── catalog.py          # GET /catalog, /catalog/men, /women
│   │   │   ├── ai.py               # POST /ai/rate-outfit, /suggest-outfit
│   │   │   ├── outfits.py          # CRUD /outfits + friend sharing
│   │   │   └── user.py             # GET/PUT /user/profile
│   │   └── services/
│   │       ├── ai_engine.py        # Gemini API ratings + fallback
│   │       └── auth_service.py     # JWT + bcrypt
│   ├── seed.py                     # Database seeder (60+ catalog items)
│   ├── pyproject.toml              # uv project config
│   ├── requirements.txt            # Python dependencies
│   ├── .env                        # Environment variables
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── main.jsx                # React entry
│   │   ├── App.jsx                 # 3-panel layout (Catalog | Avatar | AI)
│   │   ├── index.css               # Tailwind + global styles
│   │   ├── components/
│   │   │   ├── AvatarSetup.jsx     # 4-step onboarding wizard
│   │   │   ├── AvatarCanvas.jsx    # SVG avatar with 5 clothing layers
│   │   │   ├── CatalogPanel.jsx    # Filterable clothing catalog
│   │   │   └── AIPanel.jsx         # Rating, palette, save outfit
│   │   └── services/
│   │       └── api.js              # Axios client with auth interceptor
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js              # Dev proxy to :8000
│   ├── tailwind.config.js          # Navy/gold/cream theme
│   └── Dockerfile
├── assets/
│   ├── avatars/                    # Base avatar PNGs (24 variants)
│   └── clothes/                    # Clothing PNGs (60+ items)
├── docker-compose.yml              # PostgreSQL + Redis + Backend + Frontend
├── .gitignore
└── README.md
```

---

## API Reference

### Authentication

```
POST /auth/register          → Register new user
POST /auth/login             → Login + JWT tokens
POST /auth/refresh           → Refresh access token
```

### User Profile

```
GET  /user/profile           → Get current user profile
PUT  /user/profile           → Update skin tone, body type
```

### Catalog

```
GET  /catalog                → Full catalog (filter: ?gender=&style=&category=)
GET  /catalog/men            → Men's items only
GET  /catalog/women          → Women's items only
GET  /catalog/categories     → List all categories
GET  /catalog/{id}           → Single item details
GET  /catalog/palette/{skin_tone}/{undertone} → Color palette
```

### AI Engine

```
POST /ai/rate-outfit         → Rate current combination (0-10)
POST /ai/suggest-outfit      → Complete outfit from one item
POST /ai/color-palette       → Best colors for skin tone
```

### Outfits

```
POST   /outfits              → Save outfit
GET    /outfits              → User's saved outfits
GET    /outfits/{id}         → Single outfit
DELETE /outfits/{id}         → Delete outfit
POST   /outfits/{id}/share   → Generate share link
```

### Friend Sharing

```
GET    /share/{token}        → View shared outfit
POST   /share/{token}/opinion → Like/dislike/comment
GET    /share/{token}/opinions → All opinions
```

---

## Database Schema

8 tables: `users`, `categories`, `clothes`, `color_palettes`, `outfits`, `opinions` — matching the SRS specification exactly. See `backend/app/models/` for the full schema.

---

## Key Features (Phase 1 — MVP)

### Avatar Engine

- 24 base avatars (4 skin tones × 3 body types × 2 genders)
- SVG-based real-time layer composition
- 5 layers: skin → top → bottom → shoes → accessories

### Clothing Catalog

- 60+ catalog items seeded with color variants
- Men: Formal shirts, T-shirts, Kurta, Shalwar Kameez, Sherwani, pants, jeans, shoes, Khussa, belts, watches
- Women: Kameez, Kurti, tops, blouses, Shalwar, trousers, jeans, heels, flats, Khussa, earrings, bags, Dupatta
- Filterable by style (formal/casual/traditional) and category
- Color swatch display

### AI Color Engine

- Gemini API integration for outfit rating (0-10)
- 4-aspect breakdown: color harmony, skin compatibility, coordination, style consistency
- Complete outfit suggestions from a single item
- Skin tone + undertone based color palettes
- Built-in fallback ratings when API key is not configured

### Onboarding Wizard

- 4-step setup: Gender → Skin Tone → Undertone → Body Type
- Persisted to localStorage
- Changeable anytime from the header

### Data

- `seed.py` populates 23 categories, 8 color palettes, 60+ clothing items
- PostgreSQL schema matches the SRS specification

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | `postgresql://postgres:postgres@localhost:5432/stylesync` | PostgreSQL connection |
| `REDIS_URL` | `redis://localhost:6379/0` | Redis connection |
| `SECRET_KEY` | *(dev key)* | JWT signing key |
| `GEMINI_API_KEY` | *(empty)* | Google Gemini API key for AI ratings |
| `CORS_ORIGINS` | `["http://localhost:5173"]` | Allowed origins |

---

## Packages

| File | Description |
|------|-------------|
| `StyleSync_SPECKIT.md` | Full SRS document (requirements, architecture, DB schema, UI spec) |
| `backend/pyproject.toml` | Python project config (uv native) |
| `backend/requirements.txt` | Python dependencies |
| `frontend/package.json` | Node.js dependencies |
| `docker-compose.yml` | Full-stack orchestration |
| `.gitignore` | Ignored files |

---

## Phase Roadmap

| Phase | Status | Deliverables |
|-------|--------|--------------|
| **Phase 1: MVP** | ✅ **Built** | Core try-on, catalog, AI rating, save outfits |
| **Phase 2: Advanced** | 🔄 Next | Real photo try-on (IDM-VTON), friend sharing UI, occasion suggester, shopping links |
| **Phase 3: Polish** | ⏳ Later | Mobile optimization, deploy to Railway/Vercel |
