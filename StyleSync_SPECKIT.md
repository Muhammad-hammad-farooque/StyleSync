# StyleSync — Virtual Outfit Try-On & Color Matching Platform
# Software Requirements Specification (SRS)

---

## Document Information

| Field | Value |
|-------|-------|
| Project Name | StyleSync |
| Version | 1.0 |
| Author | Muhammad Hammad Farooque |
| Status | Specification — Pre-Development |
| Document Type | Software Requirements Specification (SRS) |
| Date | May 2026 |

---

## Table of Contents

1. Executive Summary
2. Problem Statement
3. Project Objectives
4. Target Users
5. Functional Requirements
6. Non-Functional Requirements
7. System Architecture
8. Technology Stack
9. Database Schema
10. API Specification
11. Feature Modules (Phase 1 + Phase 2)
12. User Interface Specification
13. Security Requirements
14. Success Metrics
15. Project Timeline
16. Cost Estimation
17. Risks & Mitigations
18. Future Enhancements

---

## 1. Executive Summary

StyleSync is an AI-powered virtual outfit try-on and color matching platform
that allows users to visualize clothing combinations on a virtual avatar
before purchasing or wearing. The platform supports both men and women,
covering Western, Eastern, and Traditional fashion categories with a specific
focus on South Asian skin tones and local fashion items (Shalwar Kameez,
Kurta, Sherwani, Saree, Lehenga).

Users select their skin tone, browse a predefined clothing catalog, try items
on a virtual avatar, and receive AI-powered color combination ratings and
outfit suggestions. Advanced features include real photo try-on, occasion-based
styling, friend opinion sharing, and shopping integration.

**Unique Value Proposition:**
The only virtual try-on platform with comprehensive South Asian skin tone
support, local fashion items (Shalwar Kameez, Sherwani, Saree), complete
outfit coordination (top + bottom + shoes + accessories), and a friend opinion
sharing feature — serving both men and women equally.

---

## 2. Problem Statement

### Core Problems

1. **Color Uncertainty** — People cannot visualize how a clothing color will
   look on their specific skin tone before purchasing, leading to regret and
   returns.

2. **Outfit Coordination Difficulty** — Matching shirts with pants, belts,
   shoes, and accessories requires fashion knowledge most people don't have.

3. **Dependency on Friends** — People constantly ask friends "does this look
   good on me?" — an inconvenient and unreliable process.

4. **South Asian Gap** — Existing apps (Dressika, Fits AI, YouCam) are
   calibrated for Western skin tones and ignore South Asian complexions
   (wheatish, dusky, brown) and local fashion.

5. **Male Fashion Ignored** — 90% of existing try-on apps are female-focused,
   leaving men without proper outfit coordination tools.

### Competitor Analysis

| App | Skin Tones | Men Support | Local Fashion | Complete Outfit |
|-----|-----------|-------------|---------------|-----------------|
| Dressika | Western only | Partial | None | No |
| Fits AI | Western only | Minimal | None | No |
| YouCam | Western only | No | None | No |
| Facetune | Western only | No | None | No |
| **StyleSync** | South Asian ✅ | Full ✅ | Full ✅ | Yes ✅ |

---

## 3. Project Objectives

### Primary Objectives

1. Build a virtual avatar system supporting South Asian skin tones for both
   men and women.
2. Create a comprehensive clothing catalog covering Western, Eastern, and
   Traditional fashion.
3. Implement AI-powered color combination rating and outfit coordination.
4. Enable complete outfit visualization (top + bottom + shoes + accessories).
5. Provide actionable color recommendations based on skin tone.

### Secondary Objectives

1. Real photo try-on using IDM-VTON model.
2. Occasion-based outfit suggestions.
3. Friend opinion sharing feature.
4. Shopping integration with e-commerce platforms.
5. Body type analysis and fit recommendations.

---

## 4. Target Users

### Primary Personas

**Persona 1: Young Men (18-35)**
- No fashion knowledge
- Buys clothes from outlets
- Asks friends for opinion
- Wants to look good at work, casual outings, weddings

**Persona 2: Young Women (18-35)**
- Fashion conscious
- Shops frequently
- Wants complete outfit coordination
- Needs Eastern + Western both

**Persona 3: Parents Shopping for Children**
- Buys clothes for kids/teens
- Wants to visualize before buying
- Needs traditional wear support

**Persona 4: Wedding Shoppers**
- Sherwani, Lehenga, Saree selection
- Color coordination with partner
- High stakes purchase decisions

### User Roles

| Role | Access |
|------|--------|
| **Guest** | Browse catalog, try on, basic AI rating |
| **Registered User** | Save outfits, history, friend sharing |
| **Premium User** | Real photo try-on, advanced AI, trend analysis |

---

## 5. Functional Requirements

### FR-1: User Onboarding

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-1.1 | User shall select gender (Men/Women) | High |
| FR-1.2 | User shall select skin tone from predefined options | High |
| FR-1.3 | System shall optionally detect skin tone from selfie | Medium |
| FR-1.4 | User shall select body type (Slim/Medium/Plus Size) | Medium |
| FR-1.5 | System shall generate avatar based on selections | High |

### FR-2: Clothing Catalog

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-2.1 | System shall maintain catalog of men's clothing | High |
| FR-2.2 | System shall maintain catalog of women's clothing | High |
| FR-2.3 | Catalog shall cover: Formal, Casual, Traditional styles | High |
| FR-2.4 | Each item shall have multiple color variants | High |
| FR-2.5 | Catalog shall include: tops, bottoms, shoes, accessories | High |
| FR-2.6 | Traditional items: Shalwar Kameez, Kurta, Sherwani (Men) | High |
| FR-2.7 | Traditional items: Kameez, Dupatta, Saree, Lehenga (Women) | High |
| FR-2.8 | User shall filter catalog by style, category, color | Medium |
| FR-2.9 | System shall display item name and color name on hover | Low |

### FR-3: Virtual Try-On

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-3.1 | User shall click item to appear on avatar | High |
| FR-3.2 | Multiple items shall be wearable simultaneously | High |
| FR-3.3 | User shall be able to mix and match freely | High |
| FR-3.4 | User shall remove individual items by clicking | High |
| FR-3.5 | Avatar shall update in real-time on selection | High |
| FR-3.6 | System shall show item layering: top/bottom/shoes/accessories | High |

### FR-4: Color Matching Engine

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-4.1 | System shall analyze skin tone undertone (warm/cool/neutral) | High |
| FR-4.2 | System shall suggest best colors for detected skin tone | High |
| FR-4.3 | System shall warn about color combinations that clash | High |
| FR-4.4 | System shall rate current outfit combination (0-10) | High |
| FR-4.5 | System shall provide text explanation for rating | High |
| FR-4.6 | System shall suggest alternative better-matching items | Medium |

### FR-5: Outfit Coordinator

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-5.1 | User selects one item → AI suggests complete outfit | High |
| FR-5.2 | Suggestions shall cover top + bottom + shoes + accessories | High |
| FR-5.3 | Suggestions based on: skin tone + selected item + occasion | High |
| FR-5.4 | User shall select occasion (Casual/Formal/Wedding/Eid) | Medium |
| FR-5.5 | AI shall explain why each item is recommended | Medium |

### FR-6: Save & History

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-6.1 | Registered user shall save complete outfit | High |
| FR-6.2 | User shall view saved outfits in "My Wardrobe" | High |
| FR-6.3 | User shall name saved outfits | Low |
| FR-6.4 | User shall delete saved outfits | Medium |
| FR-6.5 | System shall show outfit creation date | Low |

### FR-7: Friend Opinion Sharing (Phase 2)

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-7.1 | User shall generate shareable link for outfit | High |
| FR-7.2 | Friend shall open link and see the outfit | High |
| FR-7.3 | Friend shall vote: Like / Dislike | High |
| FR-7.4 | Friend shall add text comment | Medium |
| FR-7.5 | User shall see all opinions in their profile | High |
| FR-7.6 | No login required for friend to give opinion | Medium |

### FR-8: Real Photo Try-On (Phase 2)

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-8.1 | Premium user shall upload their own photo | High |
| FR-8.2 | System shall overlay selected clothes on real photo | High |
| FR-8.3 | IDM-VTON model shall handle realistic clothing overlay | High |
| FR-8.4 | Result shall be downloadable | Medium |
| FR-8.5 | Processing time < 30 seconds | Medium |

### FR-9: Occasion-Based Suggestions (Phase 2)

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-9.1 | User shall select occasion from list | High |
| FR-9.2 | AI shall suggest complete ready outfit per occasion | High |
| FR-9.3 | Occasions: Wedding, Office, Casual, Eid, Date, Gym, Party | High |
| FR-9.4 | Suggestions personalized by skin tone + gender | High |

### FR-10: Shopping Integration (Phase 2)

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-10.1 | Each catalog item shall have buy link | High |
| FR-10.2 | Links shall point to Daraz / Amazon | Medium |
| FR-10.3 | User shall click item → redirect to purchase page | High |
| FR-10.4 | Similar items search on e-commerce | Low |

---

## 6. Non-Functional Requirements

### 6.1 Performance

| Metric | Target |
|--------|--------|
| Avatar generation time | < 2 seconds |
| Clothes overlay time | < 1 second |
| AI rating generation | < 3 seconds |
| Real photo try-on | < 30 seconds |
| Page load time | < 3 seconds |
| Concurrent users | 500+ |

### 6.2 Scalability

- Horizontal scaling via Docker containers
- Image CDN for clothing catalog (Cloudinary)
- Database indexing for fast catalog queries

### 6.3 Reliability

| Metric | Target |
|--------|--------|
| Uptime | 99% |
| Image loading success | 99.5% |
| AI rating accuracy | 85%+ |

### 6.4 Usability

- Mobile-responsive design
- Works on all screen sizes
- Intuitive drag and click interface
- No fashion knowledge required
- Onboarding completed in < 2 minutes

### 6.5 Compatibility

- Chrome, Firefox, Safari, Edge
- Android and iOS browsers
- Desktop and mobile both

---

## 7. System Architecture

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

All layers → Canvas → Combined Image
```

---

## 8. Technology Stack

### Frontend

| Technology | Purpose |
|-----------|---------|
| React.js | Web application framework |
| HTML5 Canvas | Avatar layer composition |
| Tailwind CSS | Styling |
| Axios | API calls |

### Backend

| Technology | Purpose |
|-----------|---------|
| Python 3.11 | Primary language |
| FastAPI | REST API framework |
| SQLAlchemy 2.0 | ORM |
| Pydantic v2 | Data validation |
| Uvicorn | ASGI server |

### AI / ML

| Technology | Purpose |
|-----------|---------|
| MediaPipe | Face detection + skin tone |
| OpenCV | Image processing |
| Gemini API | Color rating + outfit suggestions |
| IDM-VTON (Phase 2) | Real photo try-on |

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
| GitHub Actions | CI/CD |
| Railway | Production hosting |
| Vercel | Frontend hosting |

---

## 9. Database Schema

```sql
-- Users
CREATE TABLE users (
    id              SERIAL PRIMARY KEY,
    email           VARCHAR(255) UNIQUE,
    password_hash   VARCHAR(255),
    gender          VARCHAR(10),        -- men/women
    skin_tone       VARCHAR(20),        -- fair/wheatish/brown/dark
    undertone       VARCHAR(10),        -- warm/cool/neutral
    body_type       VARCHAR(20),        -- slim/medium/plus
    plan            VARCHAR(20) DEFAULT 'free',
    created_at      TIMESTAMP DEFAULT NOW()
);

-- Clothing Categories
CREATE TABLE categories (
    id              SERIAL PRIMARY KEY,
    name            VARCHAR(50),        -- top/bottom/shoes/accessory
    gender          VARCHAR(10),        -- men/women/both
    style           VARCHAR(20)         -- formal/casual/traditional
);

-- Clothing Items
CREATE TABLE clothes (
    id              SERIAL PRIMARY KEY,
    category_id     INT REFERENCES categories(id),
    gender          VARCHAR(10),        -- men/women
    type            VARCHAR(50),        -- shirt/kameez/pant/shalwar
    color_name      VARCHAR(50),        -- "Navy Blue"
    hex_code        VARCHAR(7),         -- "#1B2A4A"
    image_url       TEXT,               -- Cloudinary URL
    style           VARCHAR(20),        -- formal/casual/traditional
    season          VARCHAR(20),        -- summer/winter/all
    active          BOOLEAN DEFAULT TRUE
);

-- Saved Outfits
CREATE TABLE outfits (
    id              SERIAL PRIMARY KEY,
    user_id         INT REFERENCES users(id),
    name            VARCHAR(100),       -- user defined name
    top_id          INT REFERENCES clothes(id),
    bottom_id       INT REFERENCES clothes(id),
    shoes_id        INT REFERENCES clothes(id),
    accessory_ids   INT[],              -- array of accessory IDs
    ai_rating       FLOAT,              -- 0-10
    ai_feedback     TEXT,               -- AI explanation
    occasion        VARCHAR(50),
    share_token     VARCHAR(100) UNIQUE,-- for friend sharing
    created_at      TIMESTAMP DEFAULT NOW()
);

-- Friend Opinions
CREATE TABLE opinions (
    id              SERIAL PRIMARY KEY,
    outfit_id       INT REFERENCES outfits(id),
    vote            VARCHAR(10),        -- like/dislike
    comment         TEXT,
    created_at      TIMESTAMP DEFAULT NOW()
);

-- Color Palettes per Skin Tone
CREATE TABLE color_palettes (
    id              SERIAL PRIMARY KEY,
    skin_tone       VARCHAR(20),        -- fair/wheatish/brown/dark
    undertone       VARCHAR(10),        -- warm/cool/neutral
    best_colors     TEXT[],             -- array of hex codes
    avoid_colors    TEXT[],             -- array of hex codes
    description     TEXT
);

-- Indexes
CREATE INDEX idx_clothes_gender ON clothes(gender);
CREATE INDEX idx_clothes_style ON clothes(style);
CREATE INDEX idx_outfits_user ON outfits(user_id);
CREATE INDEX idx_outfits_token ON outfits(share_token);
```

---

## 10. API Specification

### Authentication

```
POST   /auth/register          → Register new user
POST   /auth/login             → Login + JWT token
POST   /auth/refresh           → Refresh token
```

### User Profile

```
GET    /user/profile           → Get profile
PUT    /user/profile           → Update skin tone, body type
POST   /user/selfie-analysis   → Detect skin tone from photo
```

### Catalog

```
GET    /catalog                → Full catalog
GET    /catalog/men            → Men's items
GET    /catalog/women          → Women's items
GET    /catalog/filter         → Filter by style/category/color
GET    /catalog/{id}           → Single item details
```

### AI Engine

```
POST   /ai/rate-outfit         → Rate current combination
POST   /ai/suggest-outfit      → Complete outfit from one item
POST   /ai/color-palette       → Best colors for skin tone
POST   /ai/occasion-outfit     → Outfit for specific occasion
```

### Outfits

```
POST   /outfits                → Save outfit
GET    /outfits                → User's saved outfits
GET    /outfits/{id}           → Single outfit
DELETE /outfits/{id}           → Delete outfit
POST   /outfits/{id}/share     → Generate share link
```

### Friend Sharing

```
GET    /share/{token}          → View shared outfit
POST   /share/{token}/opinion  → Submit like/dislike/comment
GET    /share/{token}/opinions → View all opinions
```

### Try-On (Phase 2)

```
POST   /tryon/photo            → Real photo try-on (IDM-VTON)
GET    /tryon/result/{id}      → Get processed result
```

---

## 11. Feature Modules

### Module 1: Avatar Engine

**Purpose:** Generate and update virtual avatar with layered clothing.

**How it works:**
- Base avatar images (skin tones: Fair, Wheatish, Brown, Dark)
- Body types: Slim, Medium, Plus Size
- Total base avatars: 4 skin tones × 3 body types × 2 genders = 24 base avatars
- HTML5 Canvas composites layers in real-time
- Each clothing item is PNG with transparent background

### Module 2: Clothing Catalog

**Men's Catalog:**

| Category | Items | Colors Each |
|----------|-------|-------------|
| Formal Shirts | 5 styles | 15 colors |
| T-Shirts | 5 styles | 15 colors |
| Kurta | 5 styles | 15 colors |
| Formal Pants | 3 styles | 10 colors |
| Jeans | 3 styles | 6 colors |
| Shalwar | 3 styles | 10 colors |
| Formal Shoes | 3 styles | 5 colors |
| Sneakers | 3 styles | 8 colors |
| Khussa | 2 styles | 5 colors |
| Belt | 2 styles | 5 colors |
| Watch | 3 styles | 3 colors |

**Women's Catalog:**

| Category | Items | Colors Each |
|----------|-------|-------------|
| Kameez | 5 styles | 15 colors |
| Kurti | 5 styles | 15 colors |
| Tops/Blouse | 5 styles | 15 colors |
| Shalwar | 3 styles | 10 colors |
| Trouser | 3 styles | 10 colors |
| Jeans | 3 styles | 6 colors |
| Dupatta | 3 styles | 15 colors |
| Heels | 3 styles | 8 colors |
| Flats | 3 styles | 8 colors |
| Khussa | 2 styles | 5 colors |
| Earrings | 5 styles | 5 colors |
| Bag | 3 styles | 8 colors |
| Bangles | 3 styles | 5 colors |

### Module 3: Color Matching Engine

**Skin Tone + Undertone Analysis:**

```
Fair + Warm    → Peach, Coral, Gold, Warm White, Camel
Fair + Cool    → Lavender, Icy Pink, Navy, Silver, Cool Grey
Wheatish + Warm → Mustard, Olive, Rust, Burgundy, Camel
Wheatish + Cool → Teal, Royal Blue, Plum, Emerald
Brown + Warm   → Orange, Yellow, White, Gold, Warm Red
Brown + Cool   → Cobalt Blue, Purple, Magenta, Turquoise
Dark + Warm    → Bright Orange, Yellow, Hot Pink, White
Dark + Cool    → Electric Blue, Lime, Fuchsia, Bright Purple
```

**AI Rating System:**

```
Checks:
1. Top + Bottom color harmony (complementary/analogous/neutral)
2. Skin tone compatibility of each item
3. Occasion appropriateness
4. Belt + shoes coordination
5. Accessories match

Score: 0-10
Breakdown:
- Color harmony: 40%
- Skin compatibility: 30%
- Coordination: 20%
- Style consistency: 10%
```

### Module 4: Outfit Coordinator

**Input:** One selected item
**Output:** Complete outfit recommendation

```
Men example:
Input: Navy Blue Formal Shirt

Output:
{
  "top": "Navy Blue Formal Shirt (selected)",
  "bottom": "Light Grey Formal Pant",
  "shoes": "Brown Oxford Shoes",
  "belt": "Brown Leather Belt",
  "watch": "Silver Watch",
  "rating": 9.2,
  "tip": "Navy + Grey is a timeless combination.
          Brown accessories warm up the cool tones.
          Perfect for office or formal events."
}
```

### Module 5: Friend Opinion Sharing

```
1. User saves outfit
2. System generates unique share token
3. User shares link: stylesync.app/share/abc123
4. Friend opens link — sees avatar with outfit
5. Friend votes + comments
6. User sees all opinions in dashboard
```

### Module 6: Real Photo Try-On (Phase 2)

**Model:** IDM-VTON (HuggingFace)
**Process:**
1. User uploads full body photo
2. User selects clothing item from catalog
3. IDM-VTON overlays clothing realistically
4. Result displayed + downloadable

---

## 12. User Interface Specification

### Layout

```
┌─────────────────────────────────────────────────┐
│  StyleSync Logo    Men | Women    Login/Signup   │
├──────────────┬──────────────────┬────────────────┤
│              │                  │                │
│   CATALOG    │    AVATAR        │   AI PANEL     │
│              │                  │                │
│  [Filter]    │   [Avatar here]  │ Rating: 8.5/10 │
│              │                  │                │
│  Tops ▼      │                  │ "Great combo!" │
│  □ Navy Shirt│                  │                │
│  □ White Shirt                  │ Suggestions:   │
│  □ Blue Kurta│                  │ • Change belt  │
│              │                  │ • Try grey pant│
│  Bottoms ▼   │                  │                │
│  □ Grey Pant │   [Save Outfit]  │ Best colors    │
│  □ Black Pant│   [Share]        │ for your tone: │
│              │   [Clear All]    │ Navy ✅         │
│  Shoes ▼     │                  │ Olive ✅        │
│              │                  │ Pink ❌         │
└──────────────┴──────────────────┴────────────────┘
```

### Mobile Layout

```
Top: Avatar display
Middle: Horizontal scroll catalog
Bottom: AI panel (collapsible)
```

### Color Theme

- Primary: Deep navy (#1B2E4B)
- Accent: Gold (#D4A853)
- Background: Light cream (#FAF8F5)
- Text: Dark grey (#2C2C2C)

---

## 13. Security Requirements

- JWT authentication (30 min access, 7 day refresh)
- bcrypt password hashing
- HTTPS only
- Image upload validation (type + size limit 5MB)
- Rate limiting: 100 requests/min per user
- No storing of user photos (processed and deleted)
- Share tokens expire after 30 days

---

## 14. Success Metrics

| Metric | Target |
|--------|--------|
| Avatar generation time | < 2 seconds |
| AI rating accuracy | 85%+ user satisfaction |
| Outfits saved per user | 5+ per session |
| Friend sharing usage | 30% of registered users |
| Monthly active users (6 months) | 1000+ |
| Return rate | 40%+ (weekly return) |

---

## 15. Project Timeline

| Phase | Duration | Deliverables |
|-------|----------|--------------|
| **Phase 1: MVP** | Week 1-4 | Core try-on system |
| **Phase 2: Advanced** | Week 5-8 | Photo try-on, sharing, occasions |
| **Phase 3: Polish** | Week 9-10 | Mobile optimization, deploy |

### Phase 1 Detailed (4 Weeks)

| Week | Tasks |
|------|-------|
| Week 1 | Project setup, PostgreSQL, Cloudinary, 24 base avatars |
| Week 2 | Clothing catalog (Men + Women), image assets, database |
| Week 3 | Canvas layer system, AI color engine, Gemini integration |
| Week 4 | React frontend, FastAPI backend, deploy on Railway/Vercel |

### Phase 2 Detailed (4 Weeks)

| Week | Tasks |
|------|-------|
| Week 5 | User auth, save outfits, My Wardrobe |
| Week 6 | Friend opinion sharing system |
| Week 7 | IDM-VTON real photo try-on |
| Week 8 | Occasion suggester, shopping links |

---

## 16. Cost Estimation

### Monthly Operating Cost

| Service | Cost |
|---------|------|
| Railway (backend) | $5 |
| Vercel (frontend) | Free |
| PostgreSQL (Railway) | Included |
| Cloudinary (images) | Free tier (25GB) |
| Gemini API | Free tier |
| Redis | $3 |
| Domain | $1 |
| **Total** | **~$9/month** |

### Image Assets Cost

| Item | Cost |
|------|------|
| Avatar illustrations | Commission artist / AI generate |
| Clothing PNG assets | Commission / AI generate |
| **Estimated** | **$0 (AI generated) — $500 (professional)** |

---

## 17. Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Clothing image assets time-consuming | High | Use AI image generation (Midjourney/DALL-E) |
| IDM-VTON GPU requirement | High | Use HuggingFace Spaces free GPU |
| Skin tone detection accuracy | Medium | Provide manual dropdown as fallback |
| Canvas performance on mobile | Medium | Optimize image sizes, use WebP |
| Gemini API rate limits | Low | Cache common outfit ratings |

---

## 18. Future Enhancements

### Phase 3 (Months 4-6)

- Mobile app (React Native)
- Camera scan of real clothes in store
- Weather-based outfit suggestions
- Couple outfit matching (coordinate with partner)
- Tailor integration (send design to nearby tailor)
- Body type analyzer from photo

### Phase 4 (Months 7-12)

- AR try-on (real-time camera overlay)
- Social feed (share looks publicly)
- Trend analyzer (Instagram/Pinterest scraping)
- Personal style profile (AI learns preferences)
- Brand partnerships + affiliate revenue
- Size recommendation engine

---

## Appendix A: Clothing Catalog Summary

### Total Items Planned

| Gender | Category | Total Variants |
|--------|----------|----------------|
| Men | Tops | 75 variants |
| Men | Bottoms | 78 variants |
| Men | Shoes | 45 variants |
| Men | Accessories | 40 variants |
| Women | Tops | 135 variants |
| Women | Bottoms | 93 variants |
| Women | Footwear | 63 variants |
| Women | Accessories | 115 variants |
| **Total** | | **~644 variants** |

---

## Appendix B: Color Theory Reference

### Skin Tone Classification

| Tone | Description | Undertone Types |
|------|-------------|-----------------|
| Fair | Light, porcelain | Warm (pink/peachy), Cool (olive) |
| Wheatish | Medium, golden | Warm (golden), Cool (olive) |
| Brown | Dusky, caramel | Warm (red/orange), Cool (blue) |
| Dark | Deep, rich | Warm (orange/red), Cool (blue/purple) |

### Color Harmony Rules

| Rule | Description |
|------|-------------|
| Complementary | Opposite colors on color wheel — high contrast |
| Analogous | Adjacent colors — harmonious, easy on eye |
| Neutral base | White/grey/black base + one color pop |
| Monochromatic | Same color, different shades |

---

---

## Appendix C: Implementation Status — Phase 1 Complete

### Backend — FastAPI (27 routes)

| Module | Status | Details |
|--------|--------|---------|
| `app/main.py` | ✅ | FastAPI app with CORS, static file mount, startup DB creation |
| `app/config.py` | ✅ | Pydantic Settings from env vars |
| `app/database.py` | ✅ | SQLAlchemy engine + session factory |
| **Models** | ✅ | |
| `models/user.py` | ✅ | User table (email, gender, skin_tone, undertone, body_type, plan) |
| `models/catalog.py` | ✅ | Category, Clothes, ColorPalette tables |
| `models/outfit.py` | ✅ | Outfit, Opinion tables with share_token |
| **Routers** | ✅ | |
| `routers/auth.py` | ✅ | POST /auth/register, /login, /refresh — JWT + bcrypt |
| `routers/catalog.py` | ✅ | GET /catalog, /men, /women, /categories, /{id}, /palette |
| `routers/ai.py` | ✅ | POST /ai/rate-outfit, /suggest-outfit, /color-palette |
| `routers/outfits.py` | ✅ | CRUD /outfits + /share/{token}/opinion |
| `routers/user.py` | ✅ | GET/PUT /user/profile |
| `routers/render.py` | ✅ | GET /render/garment, /body, /shape-info (recolored assets) |
| **Services** | ✅ | |
| `services/ai_engine.py` | ✅ | Gemini API integration + fallback rating |
| `services/auth_service.py` | ✅ | JWT tokens, bcrypt hashing |
| `services/recolor.py` | ✅ | PIL: recolor_garment(path, hex) → PNG bytes, preserves alpha + luminance |
| `services/svg_recolor.py` | ✅ | SVG fill attribute replacement (handles inline, style, quoted) |
| `seed.py` | ✅ | Seeds 23 categories, 8 color palettes, 60+ clothing items |

### Frontend — React + TypeScript + Framer Motion

| Section | Status | Details |
|---------|--------|---------|
| **App shell** | ✅ | 6-section SPA: Landing → HowItWorks → TryOn → AIColor → Testimonials → Footer |
| **LandingSection** | ✅ | Full-screen hero, navbar, glass-card avatar preview with Magnet hover effect, 3 stat counters |
| **HowItWorksSection** | ✅ | 3-step process cards with staggered FadeIn, Lucide icons, connector lines |
| **TryOnSection** | ✅ | 3-column studio: catalog panel (gender toggle, style filters, clothing tiles), avatar canvas (skin tone selector, body type selector, action buttons), AI panel (rating bar, color palette, suggestions, occasion grid) |
| **AIColorSection** | ✅ | Skin tone showcase circles, color compatibility table (Perfect/Good/Avoid badges), 3 feature cards |
| **TestimonialsSection** | ✅ | Dual CSS marquee rows (left/right scroll, pause on hover), 6 testimonials with star ratings |
| **FooterSection** | ✅ | Logo, tagline, CTA, tagline, social links |

### Reusable UI Components

| Component | Purpose |
|-----------|---------|
| `TryButton` | Gold gradient pill CTA with shimmer hover |
| `GhostButton` | Outline pill button with gold border |
| `FadeIn` | Scroll-triggered animation wrapper (opacity + translate, staggered delays) |
| `Magnet` | Mouse-following translate3d transform (strength 4, padding 80) |
| `SkinToneButton` | Circular tone selector with ring indicator and tooltip |
| `ClothingTile` | Catalog item card with color swatch, labels, selected state |
| `RatingBar` | Animated progress bar (0→score on viewport enter) |
| `AnimatedCounter` | Number count-up animation via framer-motion animate() |

### Shape Assets — 30 Paper-Doll SVGs

| Directory | Files |
|-----------|-------|
| `assets/shapes/body/base/` | male_base.svg, female_base.svg |
| `assets/shapes/men/top/` | formal_shirt.svg, t_shirt.svg, kurta.svg, shalwar_kameez.svg, sherwani.svg |
| `assets/shapes/men/bottom/` | formal_pant.svg, jeans.svg, shalwar.svg |
| `assets/shapes/men/shoes/` | oxford_shoes.svg, sneakers.svg, khussa.svg |
| `assets/shapes/men/accessory/` | belt.svg, watch.svg |
| `assets/shapes/women/top/` | kameez.svg, kurti.svg, top.svg, blouse.svg |
| `assets/shapes/women/bottom/` | shalwar.svg, trouser.svg, jeans.svg |
| `assets/shapes/women/shoes/` | heels.svg, flats.svg, khussa.svg |
| `assets/shapes/women/accessory/` | dupatta.svg, earrings.svg, bag.svg, bangles.svg |

All SVGs use flat fill (`#CCCCCC` for recoloring) + black stroke (`#222222`), zero interior details, transparent background.

### Recoloring System

```
Python (Pillow):   recolor_garment(path, '#FF0000') → PNG bytes
                   Preserves alpha channel + luminance (shading)
                   
SVG:               recolor_svg(path, '#1B2A4A') → SVG string
                   Replaces fill="..." attributes (skips "none", "currentColor")

API:               GET /render/garment/men/top/formal_shirt?color=%23FF0000
                   GET /render/body/men?color=%23D4A574
                   GET /render/shape-info
```

### UI Theme

- Background: `#0F0F0F` / `#161616`
- Gold accents: `#C9A96E` / `#F5E6C8`
- Text: `#F0EDE8` / `#8A8580`
- Glassmorphism: `rgba(255,255,255,0.03)` + `backdrop-filter: blur(12px)`
- Fonts: Playfair Display (headings), DM Sans (body)
- CSS classes: `.gradient-heading`, `.glass-card`, `.skin-glow`

### Environment Configuration

| Variable | Default |
|----------|---------|
| `DATABASE_URL` | `postgresql://<username>:<password>@localhost:5432/stylesync` |
| `REDIS_URL` | `redis://localhost:6379/0` |
| `SECRET_KEY` | *(change in production)* |
| `GEMINI_API_KEY` | *(empty — fallback used)* |
| `CORS_ORIGINS` | `["http://localhost:5173", "http://localhost:3000"]` |

### Infrastructure

- Docker Compose: PostgreSQL 15 + Redis 7 + Backend + Frontend
- Python package manager: uv (v0.7.13)
- `.gitignore` covering Python, Node, IDE, OS, Docker, env files
- Frontend build: Vite + TypeScript strict mode, 96 KB gzipped bundle

---

**Document Status:** Updated — Phase 1 MVP Complete
**Next Step:** Phase 2 — Real photo try-on (IDM-VTON), friend sharing UI, occasion suggester, shopping links
