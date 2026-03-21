# JawaraJawa - Architecture Diagram

## System Overview

JawaraJawa adalah platform pembelajaran bahasa Jawa berbasis web yang menggunakan Next.js 16 dengan berbagai fitur interaktif dan AI-powered.

---

## High-Level Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        Browser[Web Browser]
        UI[React UI Components]
        State[Zustand State Management]
    end
    
    subgraph "Application Layer - Next.js 16"
        Pages[App Router Pages]
        API[API Routes]
        SSR[Server-Side Rendering]
    end
    
    subgraph "Business Logic Layer"
        CertGen[Certificate Generator]
        AIService[AI Services]
        ImageProc[Image Processing]
    end
    
    subgraph "Data Layer"
        MongoDB[(MongoDB Atlas)]
        Cloudinary[Cloudinary CDN]
    end
    
    subgraph "External Services"
        Gemini[Google Gemini AI]
        Groq[Groq AI]
        VertexAI[Vertex AI]
    end
    
    Browser --> UI
    UI --> State
    UI --> Pages
    Pages --> API
    API --> CertGen
    API --> AIService
    API --> ImageProc
    API --> MongoDB
    ImageProc --> Cloudinary
    AIService --> Gemini
    AIService --> Groq
    AIService --> VertexAI
    CertGen --> Cloudinary
```

---

## Detailed Component Architecture

```mermaid
graph LR
    subgraph "Frontend Components"
        A[Landing Page]
        B[Pepak Battle Quiz]
        C[Njawi Look Camera]
        D[Aksara Lab]
        E[Flash Jowo]
        F[Auto Alus Converter]
        G[Tembang Macapat]
    end
    
    subgraph "Shared Components"
        H[NavbarLanding]
        I[Footer]
        J[Hero3D]
        K[CertificateModal]
        L[MusicPlayer]
    end
    
    subgraph "3D Components"
        M[BlangkonModel]
        N[KrissModel]
        O[Hero3D Scene]
    end
    
    A --> H
    A --> I
    A --> J
    B --> H
    B --> I
    B --> K
    C --> H
    C --> I
    J --> M
    J --> N
    J --> O
```

---

## API Architecture

```mermaid
graph TB
    subgraph "API Routes"
        A1[POST /api/certificate]
        A2[GET /api/certificate]
        A3[GET /api/certificate/id]
        B1[POST /api/njawi-look]
        B2[GET /api/njawi-look]
        B3[GET /api/njawi-look/id]
        B4[POST /api/njawi-look/generate]
        C1[POST /api/gemini/javanese-converter]
    end
    
    subgraph "Database Models"
        M1[(Certificate Model)]
        M2[(NjawiLook Model)]
    end
    
    subgraph "Services"
        S1[MongoDB Connection]
        S2[Cloudinary Upload]
        S3[Certificate Generator]
        S4[AI Converter]
    end
    
    A1 --> S3
    A1 --> S2
    A1 --> M1
    A2 --> M1
    A3 --> M1
    
    B1 --> S2
    B1 --> M2
    B2 --> M2
    B3 --> M2
    B4 --> S4
    B4 --> S2
    
    C1 --> S4
    
    S1 -.-> M1
    S1 -.-> M2
```

---

## Certificate Generation Flow

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant PepakBattle
    participant ClientGen
    participant API
    participant MongoDB
    participant Cloudinary
    
    User->>PepakBattle: Complete Quiz
    User->>PepakBattle: Click "Buat Sertifikat"
    PepakBattle->>ClientGen: generateCertificateClient()
    ClientGen->>Browser: Create Canvas
    Browser->>ClientGen: Render Certificate
    ClientGen->>PepakBattle: Return Base64 Image
    PepakBattle->>User: Show Preview
    
    alt Download Certificate
        User->>PepakBattle: Click "Download"
        PepakBattle->>Browser: Download PNG
    else Save to Database
        User->>PepakBattle: Click "Simpan ke Database"
        PepakBattle->>API: POST /api/certificate
        API->>Cloudinary: Upload Image
        Cloudinary->>API: Return URL
        API->>MongoDB: Save Certificate
        MongoDB->>API: Return ID
        API->>PepakBattle: Redirect to Detail Page
    end
```

---

## Njawi Look (Image Processing) Flow

```mermaid
sequenceDiagram
    participant User
    participant Camera
    participant API
    participant AIService
    participant Cloudinary
    participant MongoDB
    
    User->>Camera: Capture Image
    Camera->>API: POST /api/njawi-look/generate
    API->>AIService: Process with Gemini AI
    AIService->>API: Return Javanese Text
    API->>Cloudinary: Upload Original Image
    Cloudinary->>API: Return Image URL
    API->>MongoDB: Save Entry
    MongoDB->>API: Return Document
    API->>User: Display Result
```

---

## Data Models

```mermaid
erDiagram
    CERTIFICATE {
        ObjectId _id PK
        string nama
        object gambarSertifikasi
        string url
        string public_id
        Date createdAt
        Date updatedAt
    }
    
    NJAWI_LOOK {
        ObjectId _id PK
        string slug UK
        object image
        string url
        string publicId
        Date createdAt
        Date updatedAt
    }
```

---

## Technology Stack

```mermaid
graph TB
    subgraph "Frontend"
        A[Next.js 16 - App Router]
        B[React 19]
        C[TypeScript]
        D[Tailwind CSS 4]
        E[Three.js / React Three Fiber]
        F[GSAP Animations]
        G[Zustand State]
    end
    
    subgraph "Backend"
        H[Next.js API Routes]
        I[MongoDB + Mongoose]
        J[Cloudinary SDK]
    end
    
    subgraph "AI & ML"
        K[Google Gemini AI]
        L[Vertex AI]
        M[Groq SDK]
    end
    
    subgraph "Media Processing"
        N[Canvas API]
        O[html2canvas]
        P[Howler.js Audio]
    end
    
    subgraph "Development Tools"
        Q[Biome Linter]
        R[PostCSS]
    end
```

---

## Feature Modules

### 1. **Pepak Battle (Quiz System)**
- **Purpose**: Interactive Javanese vocabulary quiz
- **Components**: 
  - Quiz setup page
  - Question display
  - Result page with certificate generation
- **State Management**: Zustand store
- **Features**:
  - Customizable question types
  - Shuffle options
  - Certification mode
  - Client-side certificate generation

### 2. **Njawi Look (Image Recognition)**
- **Purpose**: Convert images to Javanese text using AI
- **Components**:
  - Camera interface
  - Image upload
  - Result display
- **AI Integration**: Google Gemini Vision API
- **Storage**: Cloudinary for images

### 3. **Aksara Lab (Character Practice)**
- **Purpose**: Learn and practice Javanese script
- **Components**:
  - Canvas drawing interface
  - Character templates
- **Technology**: HTML5 Canvas API

### 4. **Auto Alus (Text Converter)**
- **Purpose**: Convert Indonesian/Ngoko to Krama Alus
- **AI Integration**: Google Gemini AI
- **Real-time conversion**

### 5. **Flash Jowo (Flashcards)**
- **Purpose**: Vocabulary memorization
- **Components**:
  - Flashcard display
  - Progress tracking
- **Data**: Static JSON files

### 6. **Tembang Macapat (Music Player)**
- **Purpose**: Traditional Javanese music player
- **Technology**: Howler.js
- **Features**: Audio playback with lyrics

### 7. **Hero 3D (Landing Page)**
- **Purpose**: Interactive 3D showcase
- **Technology**: Three.js, React Three Fiber
- **Models**: Blangkon, Keris 3D models
- **Animations**: GSAP

---

## Deployment Architecture

```mermaid
graph TB
    subgraph "Production Environment"
        A[Vercel Edge Network]
        B[Next.js Server]
        C[Static Assets CDN]
    end
    
    subgraph "Database & Storage"
        D[(MongoDB Atlas)]
        E[Cloudinary CDN]
    end
    
    subgraph "External APIs"
        F[Google Cloud AI]
        G[Groq API]
    end
    
    A --> B
    A --> C
    B --> D
    B --> E
    B --> F
    B --> G
```

---

## Security & Performance

### Security Measures
- Environment variables for API keys
- MongoDB connection pooling
- CORS configuration
- Input validation on API routes

### Performance Optimizations
- Next.js App Router with RSC
- Image optimization via Cloudinary
- Client-side certificate generation (no server load)
- Static asset caching
- Code splitting
- Lazy loading for 3D models

---

## State Management

```mermaid
graph LR
    A[Zustand Store] --> B[Quiz State]
    B --> C[Questions]
    B --> D[Score]
    B --> E[Current Question]
    B --> F[Settings]
    
    A --> G[UI State]
    G --> H[Modals]
    G --> I[Loading States]
```

---

## File Structure

```
isojowo/
├── app/                          # Next.js App Router
│   ├── api/                      # API Routes
│   │   ├── certificate/          # Certificate CRUD
│   │   ├── njawi-look/           # Image processing
│   │   └── gemini/               # AI converter
│   ├── pepak-battle/             # Quiz pages
│   ├── njawi-look/               # Camera pages
│   ├── aksara-lab/               # Practice pages
│   └── ...                       # Other feature pages
├── components/                   # React components
│   ├── NavbarLanding.tsx
│   ├── Footer.tsx
│   ├── Hero3D.tsx
│   └── ...
├── lib/                          # Utilities
│   ├── mongoConnect.ts           # DB connection
│   ├── cloudinary.ts             # Image upload
│   ├── generateCertificate.ts    # Server-side gen
│   ├── generateCertificateClient.ts  # Client-side gen
│   └── vertex.ts                 # AI services
├── models/                       # Mongoose schemas
│   ├── Certificate.ts
│   └── NjawiLook.ts
├── store/                        # Zustand stores
│   └── quizStore.ts
├── data/                         # Static data
└── public/                       # Static assets
```

---

## Key Integrations

| Service | Purpose | Usage |
|---------|---------|-------|
| **MongoDB Atlas** | Database | Store certificates, images metadata |
| **Cloudinary** | CDN & Storage | Store generated certificates, uploaded images |
| **Google Gemini AI** | AI Processing | Text conversion, image recognition |
| **Vertex AI** | AI Processing | Alternative AI endpoint |
| **Groq** | AI Processing | Fast AI inference |
| **Vercel** | Hosting | Deploy Next.js application |

---

## Future Enhancements

- [ ] User authentication system
- [ ] Certificate verification via QR code
- [ ] Social sharing features
- [ ] Progressive Web App (PWA)
- [ ] Offline mode support
- [ ] Analytics dashboard
- [ ] Multi-language support
- [ ] Mobile app version
