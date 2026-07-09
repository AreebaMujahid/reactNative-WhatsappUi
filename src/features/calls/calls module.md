# Calls Module — Senior Notes

Personal learning notes. Short form.

---

## Folder structure

```
calls/
├── screens/          → CallsScreen (thin orchestrator)
├── components/       → CallsHeader, CallsSegmentedControl, CallListItem, CallTypeLabel
├── hooks/            → useCallsScreen (state + actions + derived data)
├── data/             → MOCK_CALLS (static seed data)
├── types/            → CallRecord, CallType, CallFilter
├── constants/        → layout sizes, a11y labels, CALL_TYPE_STYLES map
├── utils/            → formatCallDate (display formatting)
└── index.ts          → public exports only
```

---

## Why this structure?

| Layer      | File                 | Responsibility                                    |
| ---------- | -------------------- | ------------------------------------------------- |
| Screen     | `CallsScreen.tsx`    | Layout + FlatList only — no business logic        |
| Hook       | `useCallsScreen.ts`  | State, filtering, edit mode, delete/clear actions |
| Data       | `mockCalls.ts`       | Raw call records (swap for API later)             |
| Types      | `calls.types.ts`     | Shapes + enums — drives autocomplete              |
| Constants  | `calls.constants.ts` | Layout + style map — single source of truth       |
| Components | `CallListItem`, etc. | Pure UI — receive props, emit events              |

**Rule:** Screen = conductor. Hook = brain. Components = dumb UI.

---

## Navigation flow

```
MainNavigator (bottom tabs)
  └── Calls tab → CallsScreen
```

- Wired in: `src/navigation/MainNavigator.tsx`
- Screen props type: `CallsScreenProps` in `src/navigation/types.ts`

No nested stack yet — add `CallsNavigator` only when you need sub-screens (call info, new call).

---

## CallsScreen — what it does

- **State + actions** → `useCallsScreen()`
- **Header** → `CallsHeader` (Edit/Done, All/Missed filter, Clear)
- **List** → `FlatList` of `CallListItem`
- **Empty** → `EmptyState` when no calls match filter

The screen does NOT define call data or filter logic — that lives in the hook.

---

## Senior patterns used

### 1. Single hook for tightly coupled local state

Settings splits `useSettingsScreenData` + `useSettingsNavigation` because data and navigation are separate concerns.

Calls uses **one hook** (`useCallsScreen`) because filter, edit mode, and delete all share the same `calls` state. Splitting would require prop drilling or Context — overkill for a single screen.

**When to split hooks:** different concerns (data vs navigation vs API).
**When to combine:** one screen, one state tree, actions mutate that state.

### 2. Derived data with `useMemo`

```ts
const filteredCalls = useMemo(() => {
  if (filter === 'missed') return calls.filter(c => c.type === 'missed');
  return calls;
}, [calls, filter]);
```

Never store `filteredCalls` in separate state — it would get out of sync. Always **derive** from source state.

### 3. Style map instead of scattered `if` blocks

```ts
// constants/calls.constants.ts
CALL_TYPE_STYLES = {
  incoming: { nameColor: 'text', statusColor: 'textSecondary', label: 'incoming' },
  missed: { nameColor: 'error', statusColor: 'error', label: 'missed' },
};
```

`CallListItem` reads `CALL_TYPE_STYLES[call.type]` — add a new call type in one place.

### 4. `FlatList` virtualization

```tsx
<FlatList
  data={filteredCalls}
  keyExtractor={keyExtractor} // stable fn OUTSIDE component
  renderItem={renderItem} // wrapped in useCallback
/>
```

Only visible rows render. `keyExtractor` defined outside component = stable reference every render.

### 5. `memo` + `useCallback` chain

```
useCallsScreen → stable deleteCall, toggleEdit
       ↓
CallsScreen → stable renderItem (useCallback)
       ↓
CallListItem (memo) → skips re-render if props unchanged
```

If parent passes new function references every render, `memo` is useless. Always stabilize callbacks in the hook/screen.

### 6. Config-driven segmented control

```ts
CALL_FILTER_OPTIONS = [
  { value: 'all', label: 'All' },
  { value: 'missed', label: 'Missed' },
];
```

`CallsSegmentedControl` maps over options — add a third filter without duplicating JSX.

### 7. ISO timestamps in data, format in display layer

```ts
// data: '2019-10-13T14:30:00.000Z'  (machine-readable)
// display: formatCallDate() → '10/13/19'  (human-readable)
```

Keep raw data clean. Formatting belongs in `utils/`, not in mock data strings.

### 8. Theme tokens — no magic numbers in components

```tsx
// GOOD
color: colors.error
padding: spacing.md
...typography.body

// BAD
color: '#FF3B30'
fontSize: 17
```

Layout-specific sizes (row height, delete button size) go in `CALLS_LAYOUT` constants.

### 9. Accessibility + testIDs in constants

```ts
CALLS_ACCESSIBILITY = {
  LIST_ITEM: 'calls-list-item',
  DELETE_BUTTON: 'calls-delete-button',
};
```

Used as `testID={`${CALLS_ACCESSIBILITY.LIST_ITEM}-${call.id}`}` — consistent, grep-able.

### 10. Thin public API (`index.ts`)

Only exports: `CallsScreen`, `MOCK_CALLS`, types.

Internal components/hooks stay private to the feature — other features import from `@/features/calls`, not deep paths.

---

## Component breakdown

| Component               | Props in                    | Events out                            | Notes                                    |
| ----------------------- | --------------------------- | ------------------------------------- | ---------------------------------------- |
| `CallsHeader`           | filter, isEditing, canClear | onToggleEdit, onFilterChange, onClear | Safe area + toolbar                      |
| `CallsSegmentedControl` | value                       | onChange                              | Reusable within calls feature            |
| `CallListItem`          | call, isEditing             | onDelete, onPress?                    | memo'd row                               |
| `CallTypeLabel`         | type                        | —                                     | Icon + label, styled by CALL_TYPE_STYLES |

---

## Edit mode behavior

| State   | Left button | Delete icons     | Row press                   |
| ------- | ----------- | ---------------- | --------------------------- |
| Normal  | "Edit"      | hidden           | enabled (future: open call) |
| Editing | "Done"      | red minus circle | disabled                    |

`Clear` removes all calls and exits edit mode.

---

## Junior mistakes avoided

| Mistake                      | What we did instead                                          |
| ---------------------------- | ------------------------------------------------------------ |
| 500-line CallsScreen         | Split into hook + 4 components                               |
| `ScrollView` + `.map()`      | `FlatList`                                                   |
| Hardcoded colors             | `@/theme` tokens + `CALL_TYPE_STYLES`                        |
| `filteredCalls` in useState  | Derived with `useMemo`                                       |
| Delete logic in CallListItem | `onDelete` callback from hook                                |
| Redux for local list state   | `useState` in hook (add Redux when API + global sync needed) |
| String call types            | `CallType` union type                                        |

---

## How to add a real API later

1. Create `src/features/calls/api/callsApi.ts` (axios calls)
2. Replace `useState(MOCK_CALLS)` with React Query: `useQuery({ queryKey: ['calls'], queryFn: fetchCalls })`
3. `deleteCall` → `useMutation` + optimistic update
4. Keep the same hook return shape — **screen and components don't change**

This is the benefit of separating data layer from UI layer.

---

## Key files quick ref

| File                           | Role                    |
| ------------------------------ | ----------------------- |
| `hooks/useCallsScreen.ts`      | All state + actions     |
| `data/mockCalls.ts`            | Seed data               |
| `constants/calls.constants.ts` | Layout, a11y, style map |
| `components/CallListItem.tsx`  | Single call row         |
| `components/CallsHeader.tsx`   | Toolbar + title         |
| `utils/formatCallDate.ts`      | Display formatting      |
| `screens/CallsScreen.tsx`      | FlatList orchestrator   |

---

## Terms

| Term             | Meaning                                                        |
| ---------------- | -------------------------------------------------------------- |
| Derived state    | Value computed from other state (filter → filteredCalls)       |
| Dumb component   | Only renders props, no API/state logic                         |
| Style map        | Object keyed by type → colors/labels in one place              |
| Stable reference | Same function/object identity across renders                   |
| Feature module   | Self-contained folder: screens, components, hooks, data, types |
| Public API       | What `index.ts` exports — hide internals                       |

---

_Add more notes below as you learn._
