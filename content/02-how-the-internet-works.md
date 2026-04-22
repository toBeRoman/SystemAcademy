---
id: 2
rank: E
week: 1
day: APR 15
title: How the Internet Works
desc: Follow a packet across the world. Learn how browsers, DNS, and servers speak.
reward: 120
---

## LESSON

### What Happens When You Hit ENTER

You type `beens.app`. In under a second, dozens of systems hand data between each other.

- **DNS** — the phone book. Translates `beens.app` into an IP address like `172.67.22.1`.
- **HTTP/HTTPS** — the language. Your browser asks the server for a page, gets HTML back.
- **Client vs Server** — client = your browser or mobile app. Server = the machine holding the data.
- **Frontend vs Backend** — frontend = what users see. Backend = databases, logic, APIs.

### APIs in One Sentence

An **API** is a menu. The client picks what it wants; the server brings it.

> **BEENS ARCHITECTURE:** Mobile App → HTTPS → API Server → MongoDB (users, plans), KeyDB (fast cache), Stripe (payments), Firebase (files). Chat uses **WebSockets** — an always-open pipe so messages show up instantly.

## TRIAL

```question
Q: What does DNS do?
A) Encrypts your traffic
B) Translates domain names into IP addresses
C) Stores your passwords
D) Caches website images
Answer: B
Why: DNS is the internet phone book. beens.app → 172.67.22.1.
```

```question
Q: In the Beens architecture, what role does the mobile app play?
A) It is the backend
B) It is the database
C) It is the client — it asks the server for data
D) It hosts the API
Answer: C
Why: The mobile app is the client. It sends requests to the API server, which owns the data.
```

```question
Q: Why does Beens use WebSockets for chat instead of plain HTTP?
A) WebSockets are cheaper
B) HTTP cannot send text
C) WebSockets keep a connection open so messages arrive instantly
D) HTTP is blocked by mobile carriers
Answer: C
Why: HTTP is request/response. WebSockets stay open, so the server can PUSH messages without the client asking.
```

```question
Q: What is the difference between HTTP and HTTPS?
A) HTTPS is faster
B) HTTPS encrypts the connection
C) HTTP is newer
D) They are the same
Answer: B
Why: HTTPS = HTTP + TLS encryption. Nobody in the middle can read your data.
```

```question
Q: What is an API, in one sentence?
A) A programming language
B) A contract that lets one program request something from another
C) A type of database
D) A web browser
Answer: B
Why: API = Application Programming Interface. Defines what one system can ask of another.
```

## MISSION

### FIELD MISSION — Trace a Request

- [ ] Open Chrome DevTools (right-click → Inspect → Network tab)
- [ ] Visit 3 different websites with DevTools open and watch the requests
- [ ] Find one request and note: its URL, its HTTP method (GET/POST), its status code
- [ ] Sketch the Beens architecture on paper: App → API Server → MongoDB / KeyDB / Stripe / Firebase
