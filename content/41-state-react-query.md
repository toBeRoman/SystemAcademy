---
id: 41
rank: A
week: 9
day: JUN 9
title: State Management & React Query
desc: Push past useState. Caching, optimistic updates, custom hooks.
reward: 1560
---

## LESSON

### When useState Isn't Enough

- State needed across unrelated components → **Context** or a store (Zustand, Redux)
- Data that lives on the server → **React Query** (not useState)
- Derived state → **useMemo** (don't duplicate state)
- Complex state transitions → **useReducer**

### React Query — The Server State Library

Server state is FUNDAMENTALLY different from client state:

- Client state: count, theme, form input
- Server state: plans, users, messages — owned by the server, you're just caching

React Query is the cache-coordination layer.

```
const { data, isLoading, error, refetch } = useQuery({
  queryKey: ['plan', id],
  queryFn: () => api.get(`/plan/${id}`),
  staleTime: 5 * 60 * 1000
});
```

### Custom Hooks — The Abstraction Layer

Never call `useQuery` directly from components. Wrap it in a domain hook:

```
function usePlan(id) {
  return useQuery({
    queryKey: ['plan', id],
    queryFn: () => api.get(`/plan/${id}`),
    staleTime: 5 * 60 * 1000
  });
}
```

Now every component uses `usePlan(id)`. Change the cache strategy in ONE place.

### Optimistic Updates with useMutation

```
const toggleBookmark = useMutation({
  mutationFn: (planId) => api.post(`/bookmark/${planId}`),
  onMutate: async (planId) => {
    await queryClient.cancelQueries(['plan', planId]);
    const prev = queryClient.getQueryData(['plan', planId]);
    queryClient.setQueryData(['plan', planId], (old) => ({ ...old, bookmarked: !old.bookmarked }));
    return { prev };
  },
  onError: (err, planId, ctx) => {
    queryClient.setQueryData(['plan', planId], ctx.prev);
  },
  onSettled: (data, err, planId) => {
    queryClient.invalidateQueries(['plan', planId]);
  }
});
```

UI updates instantly. Server call in background. Roll back on error.

> **THE SHIFT:** stop thinking "when do I fetch?" Start thinking "what data does this component need and when is it stale?"

## TRIAL

```question
Q: Which belongs in React Query (not useState)?
A) Form input value
B) Current theme
C) List of plans fetched from an API
D) Sidebar open/closed
Answer: C
Why: Server data is owned elsewhere. React Query handles caching, staleness, and sync. Local UI state stays in useState.
```

```question
Q: Why wrap `useQuery` in a custom hook like `usePlan(id)`?
A) More code is better
B) One place to configure cache behavior, transform the data, handle errors — consistency across components
C) TypeScript needs it
D) It's faster
Answer: B
Why: Reusable abstraction. Change staleTime or transform the response — the change applies everywhere that hook is used.
```

```question
Q: In an optimistic update, what does `onMutate` do?
A) Calls the server
B) Runs BEFORE the mutation — snapshot previous data and optimistically update the cache
C) Handles errors
D) Sends telemetry
Answer: B
Why: onMutate fires before the request. Used to optimistically update. Its return value is passed to onError/onSettled for rollback.
```

```question
Q: `queryClient.invalidateQueries(['plan'])` triggers...
A) Clears the cache completely
B) Marks all queries matching ['plan', ...] as stale — they'll refetch on next use
C) Deletes the query
D) Pauses queries
Answer: B
Why: Invalidation = "this data might be outdated". React Query refetches in the background while showing stale data.
```

```question
Q: Benefit of `useReducer` over `useState`?
A) Faster
B) When state transitions are complex (multiple fields, dependent updates), reducers centralize the logic and make transitions explicit
C) Required for TypeScript
D) Smaller bundle
Answer: B
Why: Reducers shine for complex state with discrete actions. Clearer than chains of setX calls when fields interact.
```

## MISSION

### FIELD MISSION — Advanced Patterns

- [ ] Pick a Beens mobile feature with raw fetch + useState (or even fetch in useEffect) and refactor to React Query
- [ ] Extract custom hooks: `usePlan`, `useBookmarks`, etc.
- [ ] Add optimistic update to one mutation (e.g., bookmark toggle, chat send)
- [ ] Include proper rollback on error
- [ ] Test: disconnect network mid-mutation, verify rollback works
- [ ] PR with before/after explanation
