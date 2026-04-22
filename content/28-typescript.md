---
id: 28
rank: B
week: 6
day: MAY 21
title: TypeScript
desc: Types catch bugs the moment you write them.
reward: 1000
---

## LESSON

### Why Types

JavaScript is forgiving — sometimes too forgiving. `user.email` is fine even if email doesn't exist on user. You find out at runtime, often in production.

TypeScript adds a type layer. Invalid code fails to compile:

```
interface User { name: string; email: string; }

function greet(u: User) {
  return `Hi ${u.nmae}`;  // ❌ Property 'nmae' does not exist on type 'User'
}
```

### Basic Types

```
let count: number = 0;
let name: string = 'Toby';
let active: boolean = true;
let tags: string[] = ['hunter', 'novice'];
let user: { name: string; age: number } = { name: 'Toby', age: 22 };
```

### Interfaces & Type Aliases

```
interface Plan {
  id: string;
  title: string;
  budget: number;
  type: 'Pay to Join' | 'Join to Earn' | 'Bid to Join';
  participants?: string[];   // ? = optional
}

type PlanType = Plan['type'];
```

### TypeScript with React

```
interface PlanCardProps {
  title: string;
  budget: number;
  onApply: () => void;
}

function PlanCard({ title, budget, onApply }: PlanCardProps) { ... }
```

### Elysia's Type Inference

```
app.post('/plan', ({ body }) => createPlan(body), {
  body: t.Object({
    title: t.String(),
    budget: t.Number({ minimum: 0 })
  })
});
```

Elysia uses runtime schemas (`t.Object`, `t.String`) that also generate compile-time types. Request + response types flow automatically.

> **BEENS CONTEXT:** Beens is currently plain JavaScript. The architecture review recommends TypeScript adoption. Converting a few files is a great early ticket — adds type safety without rewriting everything at once.

## TRIAL

```question
Q: What's the main benefit of TypeScript over JavaScript?
A) Runs faster
B) Catches type mismatches at compile time — long before your code hits production
C) Smaller bundle
D) Only works in browsers
Answer: B
Why: TS strips to JS at build time. The compile-time check is the value. Typos, wrong arguments, missing props — all caught early.
```

```question
Q: In an interface, what does `participants?: string[]` mean?
A) The field is required as a string array
B) The field is optional — may be undefined
C) It's computed
D) It's readonly
Answer: B
Why: The `?` makes the property optional. Access it defensively: `plan.participants?.length ?? 0`.
```

```question
Q: What's a union type?
A) A type that combines two classes
B) A type that's one of several specific values — like `'small' | 'medium' | 'large'`
C) An interface
D) A generic
Answer: B
Why: Unions express "one of these". Great for enums without a runtime class. TS narrows via if-checks: `if (size === 'small') { ... }`.
```

```question
Q: TypeScript says "Property 'foo' does not exist on type 'User'". What does that mean?
A) The user has no name
B) You're accessing `user.foo` but `foo` is not defined on the User interface — likely a typo or a missing field
C) Runtime error
D) The file is corrupt
Answer: B
Why: TS compares your access to the declared shape. If it's missing, you get a compile error. Either fix the typo or extend the interface.
```

```question
Q: What does Elysia's `t.String()` in a route schema do?
A) Only compiles on CI
B) Validates the request body at runtime AND generates the TypeScript type for the route
C) Nothing
D) Renders a string
Answer: B
Why: Elysia's schema is dual-purpose — runtime validation + compile-time types. Single source of truth, huge ergonomic win.
```

## MISSION

### FIELD MISSION — Convert to TypeScript

- [ ] Rename your Plan Manager files from .js to .ts (or .jsx to .tsx)
- [ ] Define interfaces for Plan, User, Connection
- [ ] Type your React component props
- [ ] Use Elysia's `t.Object()` schemas on at least 2 routes
- [ ] Run `tsc --noEmit` (or `bun run tsc`) — fix all errors
- [ ] Pair with Claude — ask it to suggest interface improvements, evaluate critically
