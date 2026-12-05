# Flowlytics
### _Manage tasks, understand your team's workload, and deliver on time._

---

## Team Members
- **Mohamed Abdellatif Masoud**
- **Mohamed Abdelnasser Omar**
- **Hadi Ahmed Samir**
- **Basma Tarek Abdel Sattar**
- **Mariam Mohamed Mahmoud**
- **Sara Magdy Saeed**

---

## Instructor
**Hesham Mohamed**

---

## Project Overview
Flowlytics is a web-based platform for team task management and workload analytics. Teams often spread their work across chats, spreadsheets, and separate tools, which makes it hard for managers to see who is overloaded, which tasks are overdue, and which projects are at risk. Flowlytics brings these views together in one place: a dashboard with key metrics, task status and priority breakdowns, a team activity heatmap, and per-project member workload, alongside pages for tasks, projects, analytics, calendar, team members, and messaging. The project is built as a React front end based on an approved Figma design, supported by a lightweight back-end service, and will be presented as a working demo of the full user flow.

---

## Project Objectives
- Design and build a clean, responsive web interface for managing tasks and projects, based on the approved Figma design.
- Give team leaders an at-a-glance view of workload, task status, and at-risk projects through a central dashboard.
- Improve team communication with built-in messaging and shared team views.
- Apply teamwork and software engineering practices: reusable React components, an API-ready architecture, and merging the parallel work of six members into one product.

---

## Project Scope
- **Dashboard & analytics:** key metrics, task status and priority charts, team activity heatmap, and project member overview.
- **Work management:** tasks, projects, and calendar pages.
- **Collaboration:** team members page and messaging between team members.
- **Account & support:** login, sign up, settings, and help & support.
- **Back-end integration:** a REST API with a documented contract, connected to the front end through a dedicated service layer with loading and error states.

> **Not included in this phase:** the Reports module.

> **Final Deliverable:** A fully working Flowlytics web application (React front end connected to a back-end API) with all in-scope pages, together with project documentation and a live demo presentation.

## Setup
    Run:
        node install
        node run dev 

## Firebase setup

Email/password authentication, Tasks, Projects, the Team Members directory, Calendar, and messaging use Firebase. Messaging contacts are registered Firebase accounts; their display names and email addresses are visible to signed-in users. Messaging is text-only and does not require Firebase Storage. Users can paste links to files hosted elsewhere.

Enable **Email/Password** in Firebase Authentication, then deploy the Firestore rules:

```bash
firebase deploy --only firestore:rules
```

New accounts create an owner workspace at `workspaces/{uid}` with a matching `users/{uid}` profile and `members/{uid}` membership. Projects are stored at `workspaces/{workspaceId}/projects/{projectId}`. The Projects page uses a live Firestore listener and starts empty for new workspaces; mock project seed data is not migrated.

Tasks are stored at `workspaces/{workspaceId}/tasks/{taskId}` and use a live Firestore listener with create, edit, and delete operations. New workspaces start with no tasks; local or mock task data is not migrated.

Team directory entries are stored at `workspaces/{workspaceId}/teamDirectory/{memberId}`. Their email addresses are kept separately at `workspaces/{workspaceId}/teamDirectoryPrivate/{memberId}` and are visible only to workspace owners. Adding a directory entry does not create a Firebase Authentication account or send an invitation. The directory starts empty; the previous mock people and generated workload metrics are not migrated.

Projects can assign up to eight directory entries in addition to the project creator. Assignments reference workspace directory IDs and display-name snapshots; they do not grant Firebase Authentication access.

Calendar events are shared in `workspaces/{workspaceId}/calendarEvents/{eventId}`. The page no longer loads sample events or browser-local event storage; existing local and mock events are not migrated. Participant names are still entered as free text, and only the attendee count plus up to three avatar initials/colors are saved.

Project start and due dates also appear as read-only Calendar markers derived from the live Projects collection; they are not duplicated as calendar-event documents. Selecting a project date lets you view that project’s details.

Messaging conversations and their messages are stored in Firestore. Each newly signed-in account is added to the authenticated users’ contact directory; existing accounts are published when they next sign in. Messages contain text only; file uploads are not supported.

The Dashboard derives project summary cards and task status/priority charts from live workspace Firestore data. Team Activity and Website Redesign remain demo widgets, as in the source project. After setting environment values, rebuild before deploying Hosting so the Firebase config is included:

```bash
npm run build
firebase deploy --only hosting
```

---

## Project Plan (5 Weeks)

### Week 1 — Planning & UI/UX Design
- Define requirements, user roles, and main user flows.
- Create wireframes and high-fidelity Figma designs for all pages.
- Split the pages between the six team members.

### Week 2 — Project Setup & Core Layout
- Set up the React project with Tailwind CSS and routing.
- Build the shared layout and components: sidebar, header, dropdown menus, and avatars.
- Agree on the folder structure and the API contract with the back-end part.

### Week 3 — Page Development
- Each member builds their assigned pages from the Figma design.
- Dashboard, Messages, Tasks, Projects, Analytics, Calendar, Team Members, Settings, Help, and Login / Sign up.
- Review and merge the pages into one project.

### Week 4 — Back-end Integration
- Build the back-end endpoints defined in the API contract.
- Replace mock data with real API calls and handle loading and error states.
- Add authentication (login, logout, protected pages).

### Week 5 — Testing, Polish & Presentation
- Test all pages and fix bugs; check responsive behavior.
- Polish the UI against the Figma design.
- Finalize documentation and prepare the demo presentation.
