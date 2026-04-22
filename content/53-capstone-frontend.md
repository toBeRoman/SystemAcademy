---
id: 53
rank: S
week: 11
day: JUN 25
title: Capstone — Frontend
desc: Connect the UI. Components, queries, mutations, states.
reward: 2300
---

## LESSON

### Layer the UI

1. **Service wrapper** — `services/admin.ts` with api methods (getUsers, updateUser, etc.)
2. **Custom hooks** — `hooks/useAdminUsers.ts` wrapping React Query
3. **Components** — presentational pieces
4. **Pages** — composed from components, using hooks

Thin components. Fat hooks. Fat services.

### Page Structure

```
<IonPage>
  <IonHeader>
    <IonToolbar>
      <IonTitle>User Management</IonTitle>
    </IonToolbar>
  </IonHeader>

  <IonContent>
    {isLoading ? <IonLoading isOpen /> : null}
    {error ? <ErrorView error={error} onRetry={refetch} /> : null}
    {data?.length === 0 ? <EmptyState /> : null}
    {data ? <UserList users={data} /> : null}
  </IonContent>
</IonPage>
```

Every page handles four states: loading, error, empty, data.

### Mutations with Invalidation

```
const updateUser = useMutation({
  mutationFn: (user) => api.patch(`/admin/user/${user.id}`, user),
  onSuccess: () => {
    queryClient.invalidateQueries(['admin', 'users']);
  }
});
```

After every write, invalidate related reads so UI stays fresh.

### Platform Differences

iOS and Android have subtly different UX expectations. Ionic handles most automatically, but test both:

- Chrome DevTools → device toolbar → iPhone / Pixel
- Real device testing with Capacitor: `bunx cap run ios` / `bunx cap run android`

### Accessibility

- Every form field has a label
- Buttons have meaningful text (not just an icon)
- Contrast passes WCAG AA
- Tab navigation works

> **POLISH AS YOU BUILD.** Loading/error/empty are first-class, not afterthoughts. Each one prevents a user-reported bug later.

## TRIAL

```question
Q: Why wrap API calls in a service file like `services/admin.ts`?
A) Convention
B) One place for API paths, error handling, and auth header logic — components don't need to know URL details
C) Performance
D) TypeScript
Answer: B
Why: Services centralize external concerns. Change the API base URL, error normalization, or auth — in one file.
```

```question
Q: Why invalidate queries after a mutation?
A) Speed
B) The mutation changed server state — any cached query that depends on it is now potentially stale. Invalidation triggers a refetch.
C) Required
D) For tests
Answer: B
Why: React Query's cache is eager. After writes, related reads must refresh. invalidateQueries is the signal.
```

```question
Q: Every page should handle which states?
A) Only the happy path
B) Loading, error, empty, and data — all four
C) Only errors
D) Data only
Answer: B
Why: Real UX covers the whole lifecycle. A blank screen during loading is a bug. An unhelpful error page is a bug. Empty state with no guidance is a bug.
```

```question
Q: On Capacitor, how do you test the actual native app (not just the web view)?
A) You can't
B) `bunx cap run ios` or `bunx cap run android` launches in the simulator/device with the actual native shell
C) Use Docker
D) Upload to the App Store
Answer: B
Why: Capacitor's run commands build and launch the app in a simulator or connected device. Only way to test native APIs (camera, push, etc.).
```

```question
Q: An Ionic button has just an icon and no label. Accessibility concern?
A) None
B) Screen readers can't announce its purpose — add `aria-label="..."` or a sr-only text
C) Only on iOS
D) Irrelevant
Answer: B
Why: Icon-only buttons fail accessibility unless labeled. aria-label describes the action to assistive tech without changing visual UI.
```

## MISSION

### FIELD MISSION — Build the Frontend

- [ ] Create service file(s) wrapping every API call
- [ ] Create custom hooks for every data fetch + mutation
- [ ] Build pages: loading/error/empty/data states on each
- [ ] Wire up routing with IonRouterOutlet
- [ ] Test the full flow end-to-end in the browser
- [ ] Verify in mobile device mode (DevTools device toolbar)
- [ ] Bonus: run on an iOS or Android simulator via Capacitor
- [ ] Daily standup
