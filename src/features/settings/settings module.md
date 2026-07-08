# Settings Module — Short Notes

Personal learning notes. Short form.

---

## Folder structure

```
settings/
├── screens/          → SettingsScreen, SettingsDetailScreen
├── components/       → ProfileCard, SettingsItem, SettingsSection, SettingsFooter
├── hooks/            → useSettingsScreenData, useSettingsNavigation
├── data/             → SETTINGS_MENU_SECTIONS (static menu config)
├── types/            → TypeScript types
├── constants/        → layout, accessibility labels
└── index.ts          → public exports
```

---

## Navigation flow

```
RootNavigator
  └── MainNavigator (bottom tabs)
        └── Settings tab → SettingsNavigator (stack)
              ├── SettingsMain   → SettingsScreen
              └── Account, Chats… → SettingsDetailScreen
```

- Bottom bar tabs: `src/navigation/MainNavigator.tsx`
- Tab types: `src/types/navigation.ts` → `MainTabParamList`
- Settings stack: `src/navigation/SettingsNavigator.tsx`

---

## SettingsScreen — what it does

- **Data** → `useSettingsScreenData()` (profile, menu sections, footer)
- **Navigation** → `useSettingsNavigation()` (menu tap, profile tap)
- **UI** → `FlatList` + header (ProfileCard) + footer (SettingsFooter)
- The screen does not define menu data itself — it comes from `data/settingsMenu.ts`

---

## SettingsScreen — optimizations

| Pattern                                                | Why                                                  |
| ------------------------------------------------------ | ---------------------------------------------------- |
| `FlatList`                                             | Virtualization — only visible rows are rendered      |
| `keyExtractor` outside component                       | Stable function reference, no new fn on every render |
| `useCallback` on renderItem / header / footer          | Keeps FlatList props stable                          |
| `useMemo` in `useSettingsScreenData`                   | Avoids recreating `screenData` object                |
| `useCallback` in navigation hook                       | Stable `navigateToRoute` → child `memo` works        |
| `memo()` on ProfileCard, SettingsItem, SettingsSection | Same props → skip re-render                          |

---

## Related project files

### `src/types/svg.d.ts`

- **Purpose:** Tells TypeScript how to type `.svg` imports
- Without it: `import Icon from './file.svg'` → TS error
- Declares: default export = `React.FC<SvgProps>`
- **Runtime:** does nothing — only types + IDE autocomplete
- **Actual SVG → component:** `metro.config.js` + `react-native-svg-transformer`
- Icons live in: `src/assets/icons/*.svg`

### `src/navigation/PlaceholderTabScreen.tsx`

- Temporary UI for tabs that don't have a real screen yet
- Define name in `MainTabParamList` → use `component={PlaceholderTabScreen}`

### `src/navigation/RootNavigator.tsx`

- Checks `isAuthenticated` → shows Auth or Main
- In `__DEV__`: skips auth + splash (for faster dev testing)

---

## Key files quick ref

| File                             | Role                              |
| -------------------------------- | --------------------------------- |
| `data/settingsMenu.ts`           | Menu items, routes, footer text   |
| `hooks/useSettingsNavigation.ts` | Data + navigation logic           |
| `components/SettingsItem.tsx`    | Single row (icon, label, chevron) |
| `components/SettingsSection.tsx` | Group of items + dividers         |
| `SettingsNavigator.tsx`          | Stack: main + detail screens      |

---

## Add a new menu item

1. `settingsMenu.ts` → add item + `route` name
2. `types/navigation.ts` → add route to `SettingsStackParamList`
3. `SettingsNavigator.tsx` → auto-wired via `SETTINGS_ROUTE_TITLES` map

---

## Terms

| Term                     | Meaning                                         |
| ------------------------ | ----------------------------------------------- |
| `declare module '*.svg'` | TS: any `.svg` file is a valid module           |
| `SvgProps`               | Props for SVG components (width, height, fill…) |
| `memo`                   | Same props → don't re-render the component      |
| `useCallback`            | Keep function reference stable across renders   |
| `useMemo`                | Cache a computed value or object                |

---

_Add more notes below as you learn._
