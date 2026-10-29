# PingBoard

## Overview

Remembering to check whether your website is still up is waaaaay too difficult. Also, finding out it's down from an angry user leads to regrettable moments. Sooo... that's where PingBoard comes in!

PingBoard is a web app that will allow users to keep track of multiple monitored URLs. Users can register and login. Once they're logged in, they can create or view their monitors. For every monitor that they have, the server checks it on a schedule and the user can view its status and latency history, or edit, pause or delete it.


## Data Model

The application will store Users, Monitors and Checks

* users can have multiple monitors
* each monitor can have multiple checks - A check is simply a ping to a site specfied by the monitor

The users here will be stored by betterAuth with their own schema so I do not employ a User schema

An Example Monitor:

```javascript
{
  user: // user object from mongoose scheme
  name: "Portfolio site",
  url: "https://example.com",
  intervalSeconds: 60,
  latencyThresholdMs: 800,
  isActive: true, 
  status: "up", // up, down, pending
  lastCheckedAt: // timestamp
}
```

An Example Check:

```javascript
{
  monitor: // a reference to a Monitor object from mongoose schema
  checkedAt: // timestamp
  statusCode: 200,
  latencyMs: 212,
  isUp: true,
  error: null
}
```


## [Link to Commented First Draft Schema](models/)

[User](models/db.mjs), [Monitor](models/monitor.mjs), [Check](models/userdb.mjs)

## Wireframes

/dashboard - page for showing all monitors

![dashboard logged in](documentation/dashboard-logged-in.jpg)

![dashboard logged out](documentation/dashboard-logged-out.jpg)

/monitors/new - page for creating a new monitor (/monitors/:id/edit is the same form, pre-filled)

![add monitor](documentation/add-monitor.jpg)

/monitors/:id - page for showing a specific monitor

![monitor detail](documentation/monitor-detail.jpg)

/login - page to login in as an existing user

![login](documentation/login.jpg)

/register - page to register yourself as a user

![register](documentation/register.jpg)

## Site map

```
/ --> /register --> /dashboard if not authenticated otherwise: / --> /dashboard
      /login    --> /dashboard if session no longer active

/dashboard --> /monitors
                          --> /new
                          --> /monitors/id/edit
                          --> /monitors/id/delete
                          --> /monitors/id/pause
                          --> /monitors/id (allows for detailed view) --> /monitors/id/edit
                                                                      --> /monitors/id/delete
                                                                      --> /monitors/id/pause
           --> /logout (On the navbar)

When logged out everything except for the dashboard button goes to /register
```

## User Stories or Use Cases

1. as non-registered user, I can register a new account with the site
2. as a user, I can log in to the site
3. as a user, I can add a new monitor for a URL
4. as a user, I can view all of the monitors I've created and their current status on a dashboard
5. as a user, I can view the latency history and uptime percentage of a monitor
6. as a user, I can edit a monitor's check interval and latency threshold
7. as a user, I can pause, resume or delete a monitor
8. as a user, I can log out

## Research Topics

* (6 points) React
    * I'm going to be using React as the frontend framework; the dashboard has status cards and charts that update as new checks come in
    * planning to build it with Vite and serve the build from Express so there's one deployment
    * possible extras: React Router, Recharts for the latency chart
* (5 points) Integrate user authentication
    * I'm going to be using betterAuth for User Authentication
    * I considered using passport but this has better react integration and automatically hashes passwords so no need for bcrypt
    * /register and /login will be the register and login pages, and /dashboard and /monitors/* will only be accessible when logged in
    * a user will only be able to view and edit their own monitors

11 points total out of 10 required points


## [Link to Initial Main Project File](app.mjs)

## Annotations / References Used

