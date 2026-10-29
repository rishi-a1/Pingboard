# PingBoard

## Overview

Remembering to check whether your website is still up is waaaaay too difficult. Also, finding out it's down from an angry user leads to regrettable moments. Sooo... that's where PingBoard comes in!

PingBoard is a web app that will allow users to keep track of multiple monitored URLs. Users can register and login. Once they're logged in, they can create or view their monitors. For every monitor that they have, the server checks it on a schedule and the user can view its status and latency history, or edit, pause or delete it.


## Data Model

The application will store Users, Monitors and Checks

* users can have multiple monitors (via references)
* each monitor can have multiple checks (via references, since checks pile up over time)

An Example User:

```javascript
{
  username: "rishi",
  hash: // a password hash,
  createdAt: // timestamp
}
```

An Example Monitor:

```javascript
{
  user: // a reference to a User object
  name: "Portfolio site",
  url: "https://example.com",
  intervalSeconds: 60,
  latencyThresholdMs: 800,
  isActive: true,
  status: "up", // up, down, degraded or pending
  lastCheckedAt: // timestamp
}
```

An Example Check:

```javascript
{
  monitor: // a reference to a Monitor object
  checkedAt: // timestamp
  statusCode: 200,
  latencyMs: 212,
  isUp: true,
  error: null
}
```


## [Link to Commented First Draft Schema](models/)

[User](models/User.mjs), [Monitor](models/Monitor.mjs), [Check](models/Check.mjs)

## Wireframes

/dashboard - page for showing all monitors

```
+--------------------------------------------------------------+
| PingBoard          [Dashboard]  [Add Monitor]   rishi [Logout] |
+--------------------------------------------------------------+
| Portfolio site   https://example.com        UP    99.9% (24h)  |
|  latency: ▁▂▂▃▂▂▇▂▂▁   avg 212ms      [Pause] [Edit] [Delete]  |
|--------------------------------------------------------------|
| My API           https://api.example.com    DOWN  91.2% (24h)  |
|  latency: ▂▂▃▃▇▇▇▇ ✖   avg 640ms      [Pause] [Edit] [Delete]  |
+--------------------------------------------------------------+
```

/monitors/new - page for creating a new monitor (/monitors/:id/edit is the same form, pre-filled)

```
+--------------------------------------+
| Name:               [______________] |
| URL:                [______________] |
| Check every (sec):  [60 v]           |
| Latency threshold:  [800] ms         |
| [Save]  [Cancel]                     |
+--------------------------------------+
```

/monitors/:id - page for showing a specific monitor

```
+--------------------------------------------------------------+
| Portfolio site - UP                                          |
| [ latency line chart, last 24h ]                             |
| Recent checks: time | status code | latency | result           |
+--------------------------------------------------------------+
```

## Site map

```
/ (landing) --> /register --> /dashboard
            --> /login    --> /dashboard

/dashboard --> /monitors/new
           --> /monitors/:id --> /monitors/:id/edit
```

## User Stories or Use Cases

1. as non-registered user, I can register a new account with the site
2. as a user, I can log in to the site
3. as a user, I can add a new monitor for a URL
4. as a user, I can view all of the monitors I've created and their current status on a dashboard
5. as a user, I can view the latency history and uptime percentage of a monitor
6. as a user, I can edit a monitor's check interval and latency threshold
7. as a user, I can pause, resume or delete a monitor

## Research Topics

* (6 points) React
    * I'm going to be using React as the frontend framework; the dashboard has status cards and charts that update as new checks come in
    * planning to build it with Vite and serve the build from Express so there's one deployment
    * possible extras: React Router, Recharts for the latency chart
* (5 points) Integrate user authentication
    * I'm going to be using passport (passport-local strategy) for user authentication
    * passwords will be hashed with bcrypt and sessions handled with express-session
    * /register and /login will be the register and login pages, and /dashboard and /monitors/* will only be accessible when logged in
    * a user will only be able to view and edit their own monitors

11 points total out of 10 required points


## [Link to Initial Main Project File](app.mjs)

## Annotations / References Used

(none yet)