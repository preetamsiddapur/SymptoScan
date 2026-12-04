# MedSync AI Architecture

## System Overview

```
┌──────────────────────────────────────────────────────────┐
│                    MedSync AI Platform                    │
├──────────────┬──────────────┬──────────────┬─────────────┤
│   Frontend   │   Backend    │  AI Service  │  3D Anatomy │
│  (React.js)  │ (Express.js) │  (Python)    │ (BioDigital)│
│  Port: 3000  │  Port: 5000  │              │             │
├──────────────┴──────────────┴──────────────┴─────────────┤
│                      MongoDB                             │
└──────────────────────────────────────────────────────────┘
```

## Component Details

### Frontend (`/frontend`)
- **Framework**: React.js 18 with React Router v6
- **Styling**: CSS Modules with Nunito Sans font
- **Key Features**:
  - Clinical Notes Builder (Create Session)
  - Medical Report Analyzer (Upload Report)
  - 3D Anatomy Viewer (BioDigital integration)
  - AI-powered explanations (OpenAI GPT)

### Backend (`/backend`)
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **API Style**: RESTful JSON API
- **Key Services**: Session CRUD, Report management, AI proxy

### AI Service (`/ai-service`)
- **Language**: Python
- **Components**: NLP Processor, Medical Chatbot
- **External APIs**: OpenAI, EdenAI

### 3D Anatomy (`/3d-anatomy`)
- **Provider**: BioDigital Human
- **Integration**: Embedded iframes with configurable models
- **Models**: 16 anatomy models (Brain, Heart, Lungs, etc.)

### Database (`/database`)
- **Engine**: MongoDB
- **Collections**: Users, Sessions, Reports
- **Schemas**: JSON Schema definitions in `/database/schemas`
