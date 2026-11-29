# Flowlytics API Contract

Frontend: React. All API calls live in `src/services/api.js`.
Each function has a commented `request(...)` line showing the expected endpoint.
To connect: replace the mock body with that line and set `VITE_API_URL` in `.env`.

## Conventions
- JSON, camelCase keys, dates in ISO 8601 UTC (`2026-11-12T10:30:00Z`).
- Errors: non-2xx status with body `{ "message": "Human readable error" }`.
- Auth: TBD (Login/Logout not built yet).

## User
### GET /me
```json
{ "id": 1, "name": "Mohamed Abdellatif" }
```

### GET /notifications
```json
[{ "id": 1, "text": "Sarah assigned you a task", "createdAt": "2026-11-12T10:20:00Z" }]
```

## Dashboard
### GET /dashboard/stats
`utilizationRate` is a percentage (0-100).
```json
{ "activeProjects": 156, "utilizationRate": 82, "averageTimeDays": 2.4, "atRiskProjects": 3 }
```

### GET /dashboard/task-status
Percentages, the three values should add up to 100.
```json
{ "inProgress": 67, "completed": 24, "overdue": 9 }
```

### GET /dashboard/task-priority
Task counts per priority.
```json
{ "high": 40, "medium": 26, "low": 18 }
```

### GET /dashboard/team-activity
Each slot has 7 levels ordered Sat, Sun, Mon, Tue, Wed, Thu, Fri.
Level: 0 = low, 1 = medium, 2 = high. Slots are ordered top to bottom.
```json
{
  "productivity": 63,
  "changeVsLastWeek": 8,
  "slots": [{ "time": "10.00", "levels": [1, 0, 2, 2, 2, 2, 2] }]
}
```

### GET /dashboard/project-overview
`status` is displayed as is. Known values: `On Track`, `Under Pressure`,
`Sustained`, `Overloaded`, `Balanced` (any other value renders with a neutral color).
```json
{
  "project": { "id": 1, "name": "Website Redesign" },
  "members": [
    { "id": 1, "name": "Mark Chen", "role": "Product Manager", "activeWork": 12, "overdue": 5, "status": "On Track" }
  ]
}
```

## Messages
### GET /conversations
Sorted by `lastMessage.createdAt`, newest first.
```json
[{
  "id": 1,
  "name": "Sarah Johnson",
  "email": "sarah.johnson@example.com",
  "online": true,
  "unread": 2,
  "lastMessage": { "text": "I've completed the schema changes", "createdAt": "2026-11-12T10:25:00Z" }
}]
```

### GET /conversations/:id/messages
Oldest first.
```json
[{
  "id": 10,
  "isMine": false,
  "text": "Hi! I wanted to update you",
  "createdAt": "2026-11-12T10:30:00Z",
}]
```

### POST /conversations/:id/messages
`multipart/form-data`: `text` (string, may be empty when files are sent) and `files` (0..n).
Returns the created message (same shape as above).

## Not built yet
- Login / Sign up / Logout
- New conversation (the "New message" button)
- Actions of the "..." menus (edit, archive, delete, mute, ...)