# MedSync AI API Documentation

## Base URL
- **Development**: `http://localhost:5000`
- **Production**: TBD

## Authentication
Currently no authentication required. JWT will be added in future versions.

---

## Endpoints

### Health Check
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health status |

### Sessions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/sessions` | List all sessions |
| GET | `/api/sessions/:id` | Get session by ID |
| POST | `/api/sessions` | Create new session |
| PUT | `/api/sessions/:id` | Update session |
| DELETE | `/api/sessions/:id` | Delete session |

#### Create Session Request Body
```json
{
  "title": "Session Title",
  "patientName": "Patient Name",
  "notes": []
}
```

### Reports
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reports` | List all reports |
| GET | `/api/reports/:id` | Get report by ID |
| POST | `/api/reports/upload` | Upload new report |
| POST | `/api/reports/:id/analyze` | Analyze a report section |
| DELETE | `/api/reports/:id` | Delete report |

#### Analyze Section Request Body
```json
{
  "question": "What does this section mean?",
  "section": "Selected text from report"
}
```

### AI
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/explain` | Generate medical explanation |
| POST | `/api/ai/chat` | Chat with AI |
| POST | `/api/ai/simplify` | Simplify medical text |

#### Explain Request Body
```json
{
  "prompt": "What is hypertension?"
}
```

---

## Response Format
All responses follow this structure:
```json
{
  "success": true,
  "data": { ... },
  "message": "Optional message"
}
```

## Error Responses
```json
{
  "success": false,
  "message": "Error description"
}
```
