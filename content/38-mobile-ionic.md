---
id: 38
rank: A
week: 8
day: JUN 4
title: Mobile App — Ionic Deep Dive
desc: Open the Beens mobile app. Understand how the users actually see the product.
reward: 1400
---

## LESSON

### Beens Mobile Structure

```
src/
├── pages/        # One component per screen
├── components/   # Reusable UI pieces
├── services/     # API wrappers, auth helpers
├── hooks/        # Custom React hooks
├── App.tsx       # Top-level router
└── main.tsx      # Entry point
```

### Routing

Ionic uses React Router + IonRouterOutlet for page transitions:

```
<IonRouterOutlet>
  <Route exact path="/home" component={Home} />
  <Route exact path="/plan/:id" component={PlanDetail} />
</IonRouterOutlet>
```

IonTabs for bottom-tab navigation. IonRouterOutlet gives you iOS-style slide transitions automatically.

### React Query in Beens

```
const { data: plan, isLoading, error } = useQuery({
  queryKey: ['plan', id],
  queryFn: () => api.get(`/plan/${id}`),
  staleTime: 5 * 60 * 1000    // 5 minutes
});
```

- Cached by `queryKey` — same key = same cache
- `staleTime` — how long until data is considered stale
- Automatic background refetch when window refocuses
- `useMutation` for writes, with invalidation of affected queries

### Authentication Guards

Before rendering protected pages:

```
function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <IonLoading isOpen />;
  if (!user) return <Redirect to="/login" />;
  return children;
}
```

### The C7 Problem

Beens mobile stores JWT in **localStorage**. Any script on the page can read it. The fix: use Capacitor's Secure Storage or Preferences plugin:

```
import { SecureStoragePlugin } from 'capacitor-secure-storage-plugin';
await SecureStoragePlugin.set({ key: 'access_token', value: token });
```

> **LOCALSTORAGE IS NOT SECURE.** For tokens in a mobile app, use the platform keychain. This is a one-day fix that closes a critical gap.

## TRIAL

```question
Q: Why use React Query instead of raw fetch + useState for API data?
A) Faster
B) Built-in caching, background refetch, request deduplication, retry, and optimistic updates — all the stuff you'd re-invent badly
C) Required by Ionic
D) TypeScript support
Answer: B
Why: React Query solves a class of problems (server state synchronization) that useState wasn't designed for. Don't roll your own cache.
```

```question
Q: `staleTime: 5 * 60 * 1000` means...
A) Cache expires after 5 minutes
B) Data is considered fresh for 5 min — no automatic refetch on mount or window focus within that window
C) Query runs every 5 min
D) Request times out in 5 min
Answer: B
Why: staleTime = how long before we consider it stale. Stale data still shows, but background refetch kicks in when you use it.
```

```question
Q: Storing JWT in localStorage on mobile — worst-case exploit?
A) Nothing
B) Any injected script (e.g., via a vulnerable 3rd-party library) can read the token and exfiltrate it — full account takeover
C) Slow
D) Can't log in
Answer: B
Why: localStorage is accessible to any JS on the page. Secure storage (keychain on iOS, KeyStore on Android) isolates credentials from page JS.
```

```question
Q: In Ionic React, what does `IonRouterOutlet` provide that a plain `<Switch>` doesn't?
A) Nothing
B) Native-feeling page transitions (slide on iOS, fade on Android) and participation in Ionic's navigation stack
C) Faster rendering
D) Better types
Answer: B
Why: IonRouterOutlet hooks into the OS-specific transition system. Using plain Router loses the native feel that makes Ionic apps feel like real apps.
```

```question
Q: A Beens mobile screen fetches plans with useQuery. User taps "refresh". What's the best action?
A) Reload the whole app
B) Call `queryClient.invalidateQueries(['plans'])` — marks stale, triggers refetch, keeps cache warm if the result is the same
C) Remount component
D) Clear localStorage
Answer: B
Why: Invalidation is the React Query primitive for "this data might be stale". Refetches without blowing away the cache.
```

## MISSION

### FIELD MISSION — Mobile Improvement

- [ ] Clone and run the Beens mobile app locally
- [ ] Study: `App.tsx`, the main tab pages, one `services/` wrapper, one `useQuery` usage
- [ ] Pick a screen that has weak error handling — missing try/catch, no error boundaries, or blank states on failure
- [ ] Add: error boundary around the screen, proper try/catch on API calls, friendly error UI with retry
- [ ] Write a short doc on how React Query is used in Beens — query keys, stale times, invalidation patterns
- [ ] Optional: sketch the C7 fix (JWT to secure storage) — mentor may pick this up separately
- [ ] Submit PR
