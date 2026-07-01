---
name: Deep import fix for api-client-react
description: The package only exposes its root via exports map; deep path imports break Vite's resolver
---

## Rule
Never import from `@workspace/api-client-react/src/...` or any subpath.
Always import from `@workspace/api-client-react` (the package root).

## Why
The package.json `exports` field only exposes `"."`. Vite's resolver enforces this strictly and throws `Missing "./src/custom-fetch" specifier` when a deep path is used. The main `index.ts` already re-exports everything including `setAuthTokenGetter`, `setBaseUrl`, all generated hooks, and all Zod schemas.

## How to apply
- `setAuthTokenGetter` — import from `@workspace/api-client-react`
- `User` type — import from `@workspace/api-client-react`
- All generated hooks (`useGetMe`, `useLogin`, etc.) — from `@workspace/api-client-react`
- Same rule likely applies to `@workspace/api-zod` if it has a restricted exports map
