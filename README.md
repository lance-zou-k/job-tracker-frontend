# Job Application Tracker — Frontend

![CI](https://github.com/lance-zou-k/job-tracker-frontend/actions/workflows/ci.yml/badge.svg)

The React frontend for the Job Application Tracker, a full-stack app for tracking job applications from first submission to final outcome.

The Spring Boot REST API lives in [job-tracker](https://github.com/lance-zou-k/job-tracker). Screenshots, architecture and the API reference are in that repo's README.

## Demo

[![Watch the 2-minute demo on YouTube](docs/demo-thumbnail.png)](https://youtu.be/zinsAG0lcwE)

A 2-minute walkthrough: sign up, log in, add applications, see the dashboard update, delete, and log out.

## Features

- Sign up and log in; the JWT from the API is stored and sent with every request
- Automatic logout when the token expires
- Dashboard with counts for each stage, total applications and response rate
- Add applications (company, role, status, date applied, notes, contact) and delete them
- Styled with Tailwind CSS

## Tech Stack

React 19, Vite, Tailwind CSS, ESLint. GitHub Actions lints and builds every push.

## Project Structure

```
src/
  App.jsx                      login state, fetching applications, page layout
  api.js                       API base URL (from VITE_API_URL)
  components/
    Login.jsx                  login / register form
    Dashboard.jsx              stage counts, total and response rate
    ApplicationForm.jsx        add an application
    ApplicationTable.jsx       list and delete applications
```

## Getting Started

Requires Node.js 20+ and the [backend](https://github.com/lance-zou-k/job-tracker) running.

```bash
npm install
cp .env.example .env     # set VITE_API_URL if the API isn't on http://localhost:8080
npm run dev
```

The app runs on `http://localhost:5173`. The backend allows this origin by default. For a deployed frontend, add its URL to the backend's `CORS_ALLOWED_ORIGINS`.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
