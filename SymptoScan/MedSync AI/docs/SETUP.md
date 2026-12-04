# MedSync AI Setup Guide

## Prerequisites
- **Node.js** v18+ and npm
- **Python** 3.9+ (for AI service)
- **MongoDB** (optional — app works without it in dev mode)

## Quick Start

### 1. Clone & Install

```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### 2. Environment Setup

Copy the example environment files:
```bash
# Frontend
cp frontend/.env.example frontend/.env

# Backend
cp backend/.env.example backend/.env
```

Fill in your API keys:
- `REACT_APP_OPENAI_API` — OpenAI API key
- `REACT_APP_EDENAI_API` — EdenAI API key
- `REACT_APP_BIODIGITAL_API` — BioDigital API key

### 3. Run the Application

```bash
# Start frontend (port 3000)
cd frontend
npm start

# Start backend (port 5000) — in a separate terminal
cd backend
npm run dev
```

### 4. Access
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health

## Project Structure

See the [Architecture Document](./ARCHITECTURE.md) for full details.
