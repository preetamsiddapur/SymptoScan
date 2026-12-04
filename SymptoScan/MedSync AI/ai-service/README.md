# MedSync AI Service

This directory contains the AI/ML components for MedSync AI.

## Structure

```
ai-service/
├── nlp_processor/     # NLP for medical terminology extraction & simplification
│   └── processor.py   # MedicalNLPProcessor class
├── chatbot/           # AI chatbot for medical Q&A
│   └── chatbot.py     # MedicalChatbot class
├── models/            # Pre-trained ML models (add .pkl, .h5 files here)
└── utils/             # Shared utilities
```

## Setup

```bash
pip install openai requests
```

## Usage

```python
from nlp_processor.processor import MedicalNLPProcessor
from chatbot.chatbot import MedicalChatbot

# Extract medical terms
nlp = MedicalNLPProcessor()
terms = nlp.extract_terms("Patient has hypertension and edema")

# Chat with AI
bot = MedicalChatbot(api_key="your-openai-key")
response = bot.generate_response("What is tachycardia?")
```
