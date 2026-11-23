Milestone 04 - Final Project Documentation
===

NetID
---
ha3235

Name
---
Rishi Akella

Repository Link
---
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub

URL for deployed site 
---
https://final-project-r1shihub.onrender.com

URL for form 1 (from previous milestone) 
---
https://final-project-r1shihub.onrender.com/monitors (add monitor form)
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/Monitors.jsx#L34-L59

Special Instructions for Form 1
---
Requires login. Test account: ha3235@nyu.edu / hello123 (or register at /register). Enter a name and a URL such as https://example.com.

URL for form 2 (for current milestone)
---
https://final-project-r1shihub.onrender.com/monitors, then "View Monitor in Detail" (the "Check every (seconds)" form on the detail page)
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/MonitorDetail.jsx#L82-L104

Special Instructions for Form 2
---
Log in with the test account. Type any value; the server validates it (app.mjs#L96-L113) and shows an error if it is not allowed.

URL for form 3 (from previous milestone) 
---
https://final-project-r1shihub.onrender.com/login
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/Login.jsx#L25

Special Instructions for Form 3
---
Use the test account above.

URL for form 4 (AJAX interaction: pause / resume)
---
Pause / Resume button on the monitor detail page (same page as form 2)
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/MonitorDetail.jsx#L61-L80
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/app.mjs#L134-L151

Special Instructions for Form 4
---
Log in, open a monitor in detail, press Pause, then Resume. The status changes without a page reload.

Other AJAX interactions
---
Delete monitor button on /monitors (removes it without reloading): https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/Monitors.jsx#L68-L81

First link to github line number(s) for constructor, HOF, etc.
---
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/scheduler.mjs#L59-L67

Second link to github line number(s) for constructor, HOF, etc.
---
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/MonitorDetail.jsx#L55-L58

Short description for links above
---
scheduler.mjs: `filter` keeps only the active monitors that are due for a check.
MonitorDetail.jsx: `map` turns each check into the { time, latencyMs } shape the graph needs.

Link to github line number(s) for schemas (db.js or models folder)
---
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/models/monitordb.mjs#L4-L21
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/models/checkdb.mjs#L5-L19

Description of feature implemented using generative AI (or, if waiving, briefly desribe why)
---
Monitor URL validation, generated with Claude: `checkURL` rejects invalid, non-http(s), localhost and private-IP URLs when a monitor is added, so the server can't be made to request internal addresses.
Requirements document: https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/PRD.md
Code: https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/checkURL.mjs#L2-L53 (called in app.mjs#L60-L63)

Description of research topics above with points
---
6 points - React: the whole frontend is a React app built with Vite and served by Express. React Router handles the pages (/monitors, /monitors/:id, /login, /register), with the monitor id read from the URL. `useState` drives the forms, and `useEffect` with `fetch` loads monitors and checks from the Express API. Recharts draws the latency history graph, and the recent checks table is built from the same data.
5 points - User authentication with Better Auth: registration, login, logout and sessions are handled by Better Auth with a MongoDB adapter. In React, a ProtectedRoute component redirects logged-out users to /login. On the server, a `requireAuth` middleware protects every monitor API route, and each query is filtered by the logged-in user's id, so users can only see and change their own monitors. (11 total, capped at 10)

Links to github line number(s) for research topics described above (one link per line)
---
Links to github line number(s) for research topics described above (one link per line)
---
React:
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/App.jsx
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/Monitors.jsx
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/MonitorDetail.jsx
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/Register.jsx

Better Auth:
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/app.mjs#L21-L43
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/ProtectedRoute.jsx#L5-L18
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/Register.jsx#L26
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/Login.jsx#L25

Optional project notes 
--- 
Test account: ha3235@nyu.edu / hello123
Limitations: some sites block or rate-limit server requests (401/403/429) and show as "down" even though they work in a browser; Render's free server sleeps when idle, so checks are not collected in the background; a smooth graph needs checks collected over time, which is hard in the grading window. Reload a detail page to see new checks, or check the websites already tracked in the test account.

Also project structure doesn't match exactly to what I mapped out for the first milestone, it has different routes and house style. The nav bar feature was culled as well as the live updates feature but other than that for the most part it is functionally identical.

Attributions
---
Recharts (latency graph): https://recharts.org
React `useEffect`: https://react.dev/reference/react/useEffect
`fetch`: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch
React Router (routes, protected routes): https://reactrouter.com
Better Auth (auth setup): https://www.better-auth.com/docs
checkURL.mjs was written with Claude;
