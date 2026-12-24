# NoteHub — Notes App with Next.js

![Next.js](https://img.shields.io/badge/Next.js-20232A?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-20232A?style=for-the-badge&logo=typescript&logoColor=3178C6)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-20232A?style=for-the-badge&logo=reactquery&logoColor=FF4154)
![Zustand](https://img.shields.io/badge/Zustand-20232A?style=for-the-badge)

A **personal notes app** — users sign up, write notes with a tag, search and filter them, and edit their
profile. Notes and profiles are private: every page behind the login is protected on the server.

### 🔗 Live demo
**https://09-auth-nine-gilt.vercel.app**

## Features

- **Accounts** — sign up, sign in, log out and edit the profile
- **Notes** — create, read and delete notes with five tags
- **Search and filters** — search while typing, filter by tag, page through the results
- **Quick preview** — a note opens in a window over the list, and as a full page from its own link
- **Drafts** — an unfinished note is still there after a page reload

## Getting Started

You need Node.js 22 or later.

```
git clone https://github.com/Dima-dev1/NoteHub.git
cd NoteHub
npm install
cp .env.example .env.local
npm run dev
```

Then open **http://localhost:3000**.

| Setting | What it is |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | The address of this app, for example `http://localhost:3000` |

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app for development |
| `npm run build` | Builds the app and checks the types |
| `npm start` | Starts the built app |
| `npm run lint` | Checks the code with ESLint |

## How it works

The browser never talks to the notes API directly. It calls the route handlers in `app/api`, which pass
the request on and keep the login tokens in cookies.

```
Browser  →  Next.js (pages, app/api, proxy.ts)  →  NoteHub API
```

| Folder | What is inside |
| --- | --- |
| `app/(auth routes)` | Sign in and sign up |
| `app/(private routes)` | Notes and profile |
| `app/@modal` | The note preview window |
| `app/api` | Route handlers between the browser and the API |
| `components` | Interface components with CSS Modules |
| `lib` | API calls and Zustand stores |
| `proxy.ts` | Protects private pages and refreshes the session |

## Security

- Login tokens are in `HttpOnly`, `SameSite` cookies, so scripts cannot read them
- Private pages redirect to the sign-in page when there is no session
- Logging out clears the saved notes and draft from the browser
- Security headers, including a Content Security Policy, are set for every page

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Framework | Next.js (App Router), React, TypeScript |
| Data | TanStack Query, Axios |
| State | Zustand |
| Styles | CSS Modules |
| Checks | ESLint, TypeScript, GitHub Actions |
| Hosting | Vercel |

## Known limits

- The notes API belongs to the GoIT course, so the app depends on it being online
- Notes cannot be edited after they are created
