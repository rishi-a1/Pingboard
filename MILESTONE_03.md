Milestone 03
===

Repository Link
---
https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub

URL for form 1 (from previous milestone) 
---
https://final-project-r1shihub.onrender.com/monitors (add monitor form, now in React)

Special Instructions for Form 1
---
This page requires login. Register a new account at /register (you are logged in automatically), or log in at /login. Each user only sees their own monitors.

URL for form 2 (for current milestone)
---
https://final-project-r1shihub.onrender.com/register (register form) and https://final-project-r1shihub.onrender.com/login (login form). Submitting either one sends the data with fetch to the Better Auth API without reloading the page, and a successful login goes to /monitors.

Special Instructions for Form 2
---
No account needed. Use /register to create one (name, email, password of at least 8 characters), then use /login or the Log out button on /monitors to try the login form.

URL(s) to github repository with commits that show progress on research
--- 

React

https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/Monitors.jsx#L34-L58 (add monitor form posts with fetch)

https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/App.jsx#L9-L21 (React Router routes)

Authentication

https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/app.mjs#L20-L26 (Better Auth config)

https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/app.mjs#L28-L41 (requireAuth middleware)

https://github.com/nyu-csci-ua-0467-001-002-fall-2026/final-project-r1shihub/blob/main/frontend/src/Login.jsx#L20-L36 (login form)

References 
---
Better Auth documentation, used for the Express handler, MongoDB adapter, trustedOrigins, getSession and the React client (signIn, signUp, signOut, useSession): https://www.better-auth.com/docs
