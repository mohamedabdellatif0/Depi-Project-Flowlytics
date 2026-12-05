# Flowlytics API Contract

Frontend: React. The legacy REST-shaped service calls live in `src/services/api.js`.
Tasks, Projects, Calendar, messaging, the team directory, and email/password
authentication use the Firebase Web SDK; other feature areas may still return
mock data until individually migrated.
The Dashboard uses live workspace task and project data for its summary cards
and task charts. Team Activity and Website Redesign remain demo widgets.

## Conventions
- JSON, camelCase keys, dates in ISO 8601 UTC (`2026-11-12T10:30:00Z`).
- Errors: non-2xx status with body `{ "message": "Human readable error" }`.
- Authentication: Firebase Email/Password; each new account owns a workspace.

## Firestore-backed Projects
Projects are stored in `workspaces/{workspaceId}/projects/{projectId}`.
The signed-in user's workspace ID is read from `users/{uid}`. Firestore document
IDs are the project IDs used by the UI. New workspaces are empty; mock project
data is not imported.

Each project document includes `name`, `description`, `owner`, `ownerUid`,
`assignees`, `status`, `priority`, `progress`, `startDate`, `dueDate`,
`archived`, `createdBy`, `createdAt`, and `updatedAt`. Security rules restrict
access to workspace members and validate project writes.

## Firestore-backed Tasks
Tasks are stored at `workspaces/{workspaceId}/tasks/{taskId}`. The signed-in
user's workspace ID is read from `users/{uid}`. The Tasks page subscribes to
workspace tasks ordered newest first and supports create, edit, and delete.
New workspaces start empty; previous local or mock tasks are not migrated.

Each task document includes `title`, `description`, `assignee`, `priority`,
`status`, `dueDate`, `progress`, `createdBy`, `createdAt`, and `updatedAt`.
Priority is `High`, `Medium`, or `Low`; status is `To Do`, `In Progress`, or
`Completed`. Firestore rules restrict access to workspace members and validate
task writes.

The Dashboard subscribes to these task documents for task status and priority
distributions. Project summary cards use the workspace's project documents and
the same active, progress, due-date, and at-risk calculations as the Projects
page.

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

## Firestore-backed Messaging
Authenticated users can message any account in `userDirectory/{uid}`. That
directory exposes registered users' display names and email addresses to signed-in
users; each account is published when it signs in. Conversations are stored at
`conversations/{sortedUid1_sortedUid2}` and contain exactly two participant UIDs,
per-user unread counts, a last-message preview, and timestamps. Messages are
stored at `conversations/{conversationId}/messages/{messageId}` and are readable
only by those participants. Messaging is text-only; Firestore rules reject
messages with attachments. Users can paste links hosted by an external service.

## Not built yet
- Actions of the "..." menus outside Projects (edit, archive, delete, mute, ...)