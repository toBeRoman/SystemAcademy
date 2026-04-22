---
id: 37
rank: A
week: 8
day: JUN 3
title: WebSockets Deep Dive
desc: Real-time chat. In-memory state. The scaling problem.
reward: 1360
---

## LESSON

### WebSockets vs HTTP

HTTP is request/response — client asks, server answers, connection closes. WebSockets open a persistent, bidirectional connection. Server can push anytime.

Use cases: chat, live typing indicators, presence, collaborative editing.

### The Beens Implementation

`utils/websocket.js` has a `WebSocketManager` class:

- Map of `userId → WebSocket connection`
- Rooms (chat IDs) with member lists
- Broadcast methods (sendToUser, sendToRoom)
- Typing-indicator timeouts

Works great — on one server instance.

### The C8 Problem — Horizontal Scale

When traffic grows, you run multiple API instances behind a load balancer. But:

- User A connects to Instance 1 → their socket lives on Instance 1's in-memory map
- User B connects to Instance 2 → their socket on Instance 2
- User A sends a message to User B → Instance 1 doesn't know about User B's socket → message never arrives

Also: if the server restarts, ALL connections and ALL pending messages vanish.

### The Fix — Pub/Sub

Use Redis (or KeyDB, or a message broker) as a shared channel:

```
// Any instance:
await redis.publish(`user:${userId}`, JSON.stringify(message));

// Every instance subscribes on startup:
redis.subscribe(`user:*`, (channel, message) => {
  const userId = extractUserId(channel);
  const conn = this.connections.get(userId);
  if (conn) conn.send(message);   // only the instance holding the socket delivers
});
```

Every instance publishes; only the instance with that user's local socket forwards.

### Beens Has LavinMQ

Already deployed. Could be used instead of Redis for this. Design decision: Redis is simpler (pub/sub is built-in), LavinMQ is more robust (queueing, dead-letter).

> **NO IMPLEMENTATION YET.** Today is design. Sketch the scalable architecture; don't rewrite the whole system.

## TRIAL

```question
Q: The fundamental difference between HTTP and WebSocket?
A) WebSocket is newer
B) HTTP closes after each request/response; WebSocket stays open for bidirectional push-pull
C) HTTP is faster
D) WebSocket requires SSL
Answer: B
Why: HTTP is transactional. WebSocket is a persistent conversation. Server can push without the client asking.
```

```question
Q: Why does the in-memory-only WebSocketManager break at scale?
A) Memory limits
B) When multiple API instances run behind a load balancer, each has its own connection map — messages for users on other instances never get delivered
C) It doesn't
D) TypeScript
Answer: B
Why: Horizontal scale = multiple servers. In-memory state is per-server. Cross-server messaging requires a shared channel (Redis/queue).
```

```question
Q: What role does Redis Pub/Sub play in scaling WebSockets?
A) Stores messages forever
B) Shared message bus — any instance can publish, every instance listens, the one holding the target socket delivers
C) Replaces WebSockets
D) Caches responses
Answer: B
Why: Pub/Sub is the bridge between instances. Each subscribes on startup, publishes when sending cross-instance messages.
```

```question
Q: A user's connection drops and reconnects. What happens to messages sent during the gap?
A) Nothing — they're lost (in a purely in-memory design)
B) They need to be persisted somewhere (DB or queue) and replayed on reconnect — this is the second WebSocket scaling concern
C) Automatically delivered
D) Only text messages get lost
Answer: B
Why: Delivery guarantee requires persistence. WebSocket alone is ephemeral. Production systems pair WS with a queue or DB-backed message log.
```

```question
Q: Between Redis Pub/Sub and LavinMQ (already in Beens), which is simpler for this specific problem?
A) LavinMQ
B) Redis Pub/Sub — built-in, stateless, no queue configuration. LavinMQ adds queuing semantics that may be overkill for typing indicators.
C) Both identical
D) Neither
Answer: B
Why: Match the tool to the job. Pub/Sub = ephemeral broadcast. Queues = persistent work. Typing indicators are ephemeral — Pub/Sub wins on simplicity.
```

## MISSION

### FIELD MISSION — Mini Chat + Design Doc

- [ ] Build a mini chat with Elysia WebSocket: connect, send message, join room, typing indicator
- [ ] Deploy on `localhost` — open 2 browser tabs, chat between them
- [ ] Read `utils/websocket.js` in Beens thoroughly
- [ ] Write a design doc: "Scaling Beens WebSockets"
  - Current architecture diagram
  - Proposed architecture with Redis Pub/Sub
  - Alternative with LavinMQ — pros/cons
  - Migration plan (backwards-compatible rollout)
- [ ] Share with mentor for review
