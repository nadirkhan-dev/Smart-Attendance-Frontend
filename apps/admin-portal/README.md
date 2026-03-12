# Smart Attendance Portal - Admin Portal

Admin web application for managing organizations, HR users, and system settings in the Smart Attendance Portal monorepo.

**Roles and access**

1. Admin can add organizations and HR users.
2. HR users can access the web portal to manage their organization.

**Package manager**
`pnpm` (workspace root has `pnpm-workspace.yaml` and `pnpm-lock.yaml`)

**Development**

```sh
# From repo root
pnpm install
pnpm --filter admin-portal dev
```

```sh
# Or from the app folder (after root install)
cd apps/admin-portal
pnpm run dev
```

**Scripts**

1. `pnpm --filter admin-portal dev`
2. `pnpm --filter admin-portal build`
3. `pnpm --filter admin-portal build:dev`
4. `pnpm --filter admin-portal lint`
5. `pnpm --filter admin-portal preview`
6. `pnpm --filter admin-portal test`
7. `pnpm --filter admin-portal test:watch`

**Packages (dependencies)**

1. `@hookform/resolvers`
2. `@radix-ui/react-accordion`
3. `@radix-ui/react-alert-dialog`
4. `@radix-ui/react-aspect-ratio`
5. `@radix-ui/react-avatar`
6. `@radix-ui/react-checkbox`
7. `@radix-ui/react-collapsible`
8. `@radix-ui/react-context-menu`
9. `@radix-ui/react-dialog`
10. `@radix-ui/react-dropdown-menu`
11. `@radix-ui/react-hover-card`
12. `@radix-ui/react-label`
13. `@radix-ui/react-menubar`
14. `@radix-ui/react-navigation-menu`
15. `@radix-ui/react-popover`
16. `@radix-ui/react-progress`
17. `@radix-ui/react-radio-group`
18. `@radix-ui/react-scroll-area`
19. `@radix-ui/react-select`
20. `@radix-ui/react-separator`
21. `@radix-ui/react-slider`
22. `@radix-ui/react-slot`
23. `@radix-ui/react-switch`
24. `@radix-ui/react-tabs`
25. `@radix-ui/react-toast`
26. `@radix-ui/react-toggle`
27. `@radix-ui/react-toggle-group`
28. `@radix-ui/react-tooltip`
29. `@tanstack/react-query`
30. `axios`
31. `class-variance-authority`
32. `clsx`
33. `cmdk`
34. `date-fns`
35. `embla-carousel-react`
36. `input-otp`
37. `lucide-react`
38. `next-themes`
39. `react`
40. `react-day-picker`
41. `react-dom`
42. `react-hook-form`
43. `react-hot-toast`
44. `react-resizable-panels`
45. `react-router-dom`
46. `recharts`
47. `sonner`
48. `tailwind-merge`
49. `tailwindcss-animate`
50. `vaul`
51. `zod`

**Packages (devDependencies)**

1. `@eslint/js`
2. `@tailwindcss/typography`
3. `@testing-library/jest-dom`
4. `@testing-library/react`
5. `@types/node`
6. `@types/react`
7. `@types/react-dom`
8. `@vitejs/plugin-react-swc`
9. `autoprefixer`
10. `eslint`
11. `eslint-plugin-react-hooks`
12. `eslint-plugin-react-refresh`
13. `globals`
14. `jsdom`
15. `lovable-tagger`
16. `postcss`
17. `tailwindcss`
18. `typescript`
19. `typescript-eslint`
20. `vite`
21. `vitest`
