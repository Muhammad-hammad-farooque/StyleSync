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
│  ┌──────────────────────────────────────────┐    │
│  │   React + TypeScript + Framer Motion     │    │
│  │                                          │    │
│  │  Landing → HowItWorks → TryOn Studio     │    │
│  │  → AIColor → Testimonials → Footer       │    │
│  │                                          │    │
│  │  UI: glass-card, gradient-heading,       │    │
│  │  Magnet hover, Marquee, FadeIn           │    │
│  └──────────────────┬───────────────────────┘    │
└─────────────────────┼────────────────────────────┘
                      │
┌─────────────────────▼────────────────────────────┐
│              APPLICATION LAYER                    │
│  ┌──────────┐  ┌──────────┐  ┌────────────┐     │
│  │ Avatar   │  │ Catalog  │  │ AI Engine  │     │
│  │ Engine   │  │ Manager  │  │ Color+Rate │     │
│  └──────────┘  └──────────┘  └────────────┘     │
│  ┌──────────┐  ┌──────────┐  ┌────────────┐     │
│  │ Auth     │  │ Outfit   │  │ Recolor    │     │
│  │ Service  │  │ Saver    │  │ System     │     │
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
Layer 1: Base Avatar (skin tone)  — assets/shapes/body/base/
Layer 2: Top                      — assets/shapes/{gender}/top/
Layer 3: Bottom                   — assets/shapes/{gender}/bottom/
Layer 4: Shoes                    — assets/shapes/{gender}/shoes/
Layer 5: Accessories              — assets/shapes/{gender}/accessory/

All layers → Canvas Composition → Combined Image
Each shape is a grayscale SVG/PNG → dynamically recolored via Pillow
```

---

## Tech Stack

### Frontend

| Technology | Purpose |
|-----------|---------|
| React 18 + TypeScript | Web application framework |
| Vite 5 | Build tool |
| Tailwind CSS 3 | Styling (dark theme #0F0F0F + gold #C9A96E) |
| Framer Motion 12 | Scroll animations, micro-interactions |
| Lucide React | Icon library |
| HTML5 Canvas | Avatar layer composition |
| Google Fonts | Playfair Display + DM Sans |

### Backend

| Technology | Purpose |
|-----------|---------|
| Python 3.11+ | Primary language |
| FastAPI | REST API framework |
| SQLAlchemy 2.0 | ORM |
| Pydantic v2 | Data validation |
| Pillow | Image recoloring (grayscale PNG → any hex) |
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
│   │   │   ├── render.py           # GET /render/garment (recolored PNG/SVG)
│   │   │   └── user.py             # GET/PUT /user/profile
│   │   └── services/
│   │       ├── ai_engine.py        # Gemini API ratings + fallback
│   │       ├── recolor.py          # PIL recolor_garment(image, hex)
│   │       ├── svg_recolor.py      # SVG fill replacement
│   │       └── auth_service.py     # JWT + bcrypt
│   ├── seed.py                     # Database seeder (60+ catalog items)
│   ├── pyproject.toml              # uv project config
│   ├── requirements.txt            # Python dependencies
│   ├── .env                        # Environment variables
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── main.tsx                # React entry
│   │   ├── App.tsx                 # App shell (6 sections)
│   │   ├── index.css               # Tailwind + glass-card/gradient classes
│   │   ├── components/
│   │   │   ├── sections/
│   │   │   │   ├── LandingSection.tsx     # Hero, navbar, preview card, stats
│   │   │   │   ├── HowItWorksSection.tsx  # 3-step process
│   │   │   │   ├── TryOnSection.tsx       # 3-panel interactive studio
│   │   │   │   ├── AIColorSection.tsx     # Intelligence showcase
│   │   │   │   ├── TestimonialsSection.tsx # Marquee scroll
│   │   │   │   └── FooterSection.tsx
│   │   │   └── ui/
│   │   │       ├── TryButton.tsx          # Gold gradient CTA pill
│   │   │       ├── GhostButton.tsx        # Outline pill
│   │   │       ├── FadeIn.tsx             # Scroll-triggered animation
│   │   │       ├── Magnet.tsx             # Mouse-follow hover
│   │   │       ├── SkinToneButton.tsx     # Circular tone selector
│   │   │       ├── ClothingTile.tsx       # Catalog item with swatch
│   │   │       ├── RatingBar.tsx          # Animated score bar
│   │   │       └── AnimatedCounter.tsx    # Number count-up
│   │   └── vite-env.d.ts
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts              # Dev proxy to :8000 + /assets
│   ├── tsconfig.json
│   ├── tailwind.config.js          # Dark theme + gold palette
│   └── Dockerfile
├── assets/
│   └── shapes/
│       ├── body/base/              # male_base.svg, female_base.svg
│       ├── men/top/                # formal_shirt, t_shirt, kurta, sherwani...
│       ├── men/bottom/             # formal_pant, jeans, shalwar
│       ├── men/shoes/              # oxford_shoes, sneakers, khussa
│       ├── men/accessory/          # belt, watch
│       ├── women/top/              # kameez, kurti, top, blouse
│       ├── women/bottom/           # shalwar, trouser, jeans
│       ├── women/shoes/            # heels, flats, khussa
│       └── women/accessory/        # dupatta, earrings, bag, bangles
├── docker-compose.yml              # PostgreSQL + Redis + Backend + Frontend
├── .gitignore
└── README.md
```

---

## UI Theme

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-primary` | `#0F0F0F` | Page background |
| `--bg-secondary` | `#161616` | Section backgrounds |
| `--gold-primary` | `#C9A96E` | Accents, headings |
| `--gold-light` | `#F5E6C8` | Gradient highlights |
| `--text-primary` | `#F0EDE8` | Body text |
| `--text-secondary` | `#8A8580` | Muted text |

### CSS Classes

- `.gradient-heading` — gold gradient text (Playfair Display)
- `.glass-card` — frosted glass card with gold border
- `.skin-glow` — soft gold box-shadow glow

### Google Fonts

- **Playfair Display** (400, 700, 900) — display headings
- **DM Sans** (300, 400, 500) — body text

---

## Frontend Sections

| Section | Description |
|---------|-------------|
| **Landing** | Full-screen hero with navbar, Magnet hover avatar card, 3 stats counters |
| **How It Works** | 3-step process cards with staggered FadeIn |
| **Try-On Studio** | 3-column layout: catalog panel, avatar canvas with skin/body controls, AI panel |
| **AI Color** | Skin tone showcase, color compatibility table, feature cards |
| **Testimonials** | Dual marquee rows with auto-scroll (pause on hover) |
| **Footer** | Logo, tagline, CTA, tagline, social links |

### Interactive Components

| Component | Behaviour |
|-----------|-----------|
| **Magnet** | Mouse-following transform on avatar (translate3d, strength 4) |
| **FadeIn** | Scroll-triggered opacity + translate with staggered delays |
| **RatingBar** | Animated fill from 0 → score on viewport entry |
| **Marquee** | Continuous horizontal scroll, pauses on hover |

---

## Recoloring System

### Python (Pillow)

```python
from app.services.recolor import recolor_garment

# Grayscale PNG → any hex color, preserves alpha + luminance
png_bytes = recolor_garment('assets/shapes/men/top/formal_shirt.svg', '#FF0000')
```

### SVG fill replacement

```python
from app.services.svg_recolor import recolor_svg

svg_content = recolor_svg('assets/shapes/men/top/kurta.svg', '#1B2A4A')
# Replaces fill="#CCCCCC" → fill="#1B2A4A" (skips "none", "currentColor")
```

### API endpoints

```
GET /render/garment/{gender}/{category}/{type}?color=%23HEX  → recolored PNG/SVG
GET /render/body/{gender}?color=%23HEX                        → body with skin tone
GET /render/shape-info                                         → list all shape assets
GET /assets/shapes/{gender}/{category}/{type}.svg              → raw SVG file
```

### Shape assets

30 hand-crafted SVG fashion silhouettes in paper-doll style:
- **Men:** formal_shirt, t_shirt, kurta, shalwar_kameez, sherwani, formal_pant, jeans, shalwar, oxford_shoes, sneakers, khussa, belt, watch
- **Women:** kameez, kurti, top, blouse, shalwar, trouser, jeans, heels, flats, khussa, dupatta, earrings, bag, bangles
- **Body:** male_base, female_base (Bitmoji-style, no facial features)

Drop grayscale PNGs alongside the SVGs and the system uses them automatically.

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

### Render (Recolored Assets)

```
GET  /render/garment/{gender}/{category}/{type}?color=%23HEX
GET  /render/body/{gender}?color=%23HEX
GET  /render/shape-info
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

8 tables: `users`, `categories`, `clothes`, `color_palettes`, `outfits`, `opinions`. See `backend/app/models/`.

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | `postgresql://<username>:<password>@localhost:5432/stylesync` | PostgreSQL connection |
| `REDIS_URL` | `redis://localhost:6379/0` | Redis connection |
| `SECRET_KEY` | *(dev key)* | JWT signing key |
| `GEMINI_API_KEY` | *(empty)* | Google Gemini API key for AI ratings |
| `CORS_ORIGINS` | `["http://localhost:5173", "http://localhost:3000"]` | Allowed origins |

---

## Key Features

### Avatar Engine
- 30 SVG shape assets, dynamically recolored via Pillow/CSS
- 5-layer Canvas composition (body → bottom → top → shoes → accessories)
- 4 skin tones × 3 body types × 2 genders

### Clothing Catalog
- 60+ seeded catalog items with color variants and hex codes
- Men/Women sections with formal, casual, traditional styles
- Filterable by style and category

### AI Color Engine
- Gemini API ratings with 4-aspect breakdown
- Skin tone + undertone color palette recommendations
- Complete outfit suggestions from a single item
- Built-in fallback when API key is not configured

### Recoloring System
- `recolor_garment(image_path, hex)` — PIL-based PNG recoloring
- `recolor_svg(svg_path, hex)` — SVG fill attribute replacement
- On-the-fly render API endpoint for dynamic asset serving

---

## Phase Roadmap

| Phase | Status | Deliverables |
|-------|--------|--------------|
| **Phase 1: MVP** | ✅ **Built** | Backend API, shape assets, recoloring system, frontend UI |
| **Phase 2: Advanced** | 🔄 Next | Real photo try-on (IDM-VTON), friend sharing UI, occasion suggester, shopping links |
| **Phase 3: Polish** | ⏳ Later | API integration, mobile panels, deploy to Railway/Vercel |
