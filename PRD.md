# PRD: Monitor URL Validation

## Feature description

When a user adds a monitor, the server checks that the URL is a normal public web address. This stops users from making the server request internal addresses such as `localhost` or `192.168.1.1`.

## Functional requirements

- A function `checkURL(urlString)` returns an error message if the URL is not allowed, or `null` if it is fine.
- It rejects URLs that are not valid, do not use `http` or `https`, use `localhost`, or use a private IPv4 address (`10.x`, `127.x`, `169.254.x`, `172.16-31.x`, `192.168.x`, `0.x`) or any IPv6 address.
- `POST /api/monitors` calls it first. If it returns a message, the server responds with status 400 and `{ error: message }`, and nothing is saved.
- The add-monitor form shows that message to the user.

## What changes

- **Changed:** `app.mjs` (imported `checkURL` from the file checkURL.mjs and call it in `POST /api/monitors`).
- **Untouched:** database schemas, authentication, the scheduler, and all other routes.

## Security and privacy

- The check runs on the server, because checks in the browser can be bypassed.
- Known limits: a domain name that points to a private IP, and redirects to internal addresses, are not caught.

## Acceptance criteria (manual testing)

- `https://example.com` is accepted and saved.
- `ftp://example.com`, `not a url`, `http://localhost:3000`, `http://127.0.0.1`, `http://192.168.1.1`, `http://169.254.169.254` and `http://[::1]` are each rejected with a 400 error shown on the form, and nothing is saved.
- Sending a rejected URL directly to the API (not through the form) is also rejected.
- Adding, listing and deleting valid monitors still works.