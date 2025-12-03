Dependency usage report

Overview:
This report lists each dependency flagged by `depcheck` and files where it is directly imported or referenced (searches: import/require/identifier in code files). If "No matches" is shown, a dependency may be safe to remove, but review for dynamic imports or server-only use before uninstalling.

Findings:

- framer-motion:
  - Found many imports across UI components and pages (these are used in animations):
    - src/hooks/useLazyLoading.tsx
    - src/components/ui/modern-components.tsx
    - src/components/Toast.tsx
    - src/components/TestGradients.tsx
    - src/components/StatCard.tsx
    - src/components/Skeleton.tsx
    - src/components/SymptomTracker.tsx
    - src/components/UserManagement.tsx
    - src/components/SymptomForm.tsx
    - src/components/ProductCard.tsx
    - src/components/ProtectedRoute.tsx
    - src/components/ProductManagement.tsx
    - src/components/PerformanceMonitor.tsx
    - src/components/OptimizedNavigation.tsx
    - src/components/OrderManagement.tsx
    - src/components/ModernCard.tsx
    - src/components/MainNavigation.tsx
    - src/components/LoadingSpinner.tsx
    - src/app/* (multiple pages import motion)
  - Recommendation: keep, or lazy-load heavy animations where possible. Replacing may require UI changes.

- jspdf:
  - src/utils/pdfGenerator.ts (uses `jsPDF` to generate downloadable PDFs)
  - Recommendation: keep if you need client-side PDF generation; otherwise consider server-side generation to reduce client bundle.

- autoprefixer / postcss:
  - `postcss.config.js` references `autoprefixer` and `postcss` configuration.
  - Recommendation: keep as build tooling (should be in devDependencies if not required at runtime). Note: `autoprefixer` currently is in `dependencies` — consider moving to `devDependencies`.

- sharp:
  - No direct code imports in app source (but `sharp` native binaries exist in node_modules and some scripts may call it at build time). Check `scripts/` and CI build steps.
  - Recommendation: decide whether image optimization runs during build/CI (keep) or in server (move accordingly).

- react-hook-form, react-to-print, recharts, html2canvas, axios, lodash, moment, multer, compression, express-rate-limit, express-validator, helmet, ioredis, redis, rate-limiter-flexible, stripe, swr, uuid, postcss (other than config):
  - No direct import matches found by automated search in code files (`src/**/*.ts*`, `src/**/*.js*`).
  - This suggests they may be unused or used dynamically / only in server scripts.
  - Recommendation: manually verify usage in `scripts/` and `src/app/api/*` before uninstalling. I can produce a per-dependency file list of import locations (including scripts) if you want.

Notes & next steps:
- `depcheck` can return false positives for dependencies used via string-based dynamic imports or used only in non-code contexts. Manual validation is required before removal.
- I will next produce a per-dependency listing of files that import them (including `scripts/` and `src/app/api`) so you can confirm whether each is safe to remove.

Commands I can run if you confirm:
- Create a branch and a PR to move build-only packages (`@types/*`, `typescript`, `autoprefixer`, `postcss`) into `devDependencies`.
- Create a branch/PR to add `public/uploads/` to `.gitignore` and remove committed uploads.
- Produce an uninstall plan (`npm uninstall <pkg>`) for clearly unused packages after you review the per-dependency import list.

Would you like me to now generate the per-dependency import list including `scripts/` and `src/app/api` (recommended)?