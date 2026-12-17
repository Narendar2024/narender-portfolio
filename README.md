# Narendar Korem

Developer portfolio for Narendar Korem, a Node.js backend developer based in Hyderabad, India.

React, TypeScript, Vite and Tailwind CSS. The site runs as a single static page. Google Fonts are bundled locally. The optional Three.js scene loads separately, with a CSS and SVG network visible during loading and when WebGL is unavailable.

## Local development

Use Node.js 22 and run these commands from the project root.

```powershell
npm install
npm run dev
```

Run `npm run build` for a strict TypeScript check and production output in `dist`. Use `npm run preview` to serve the build locally.

The production build renders HTML with React, then hydrates it in the browser. It generates the sitemap, robots file, Person schema and the corrected résumé URL while retaining the previous PDF link. Change the canonical and sharing URLs in `index.html` together if the domain changes.

The four engineering lab walkthroughs run entirely in the browser. Their events, timings and counts are illustrative. Edit the scenarios in `src/data/lab.ts`.

## Source tree

```text
.gitignore
README.md
index.html
package.json
package-lock.json
tsconfig.json
vite.config.ts
scripts/
  extract.ps1
  prerender.mjs
src/
  main.tsx
  Lab.tsx
  lab.css
  Network.tsx
  Scene.tsx
  Showcase.tsx
  Stack.tsx
  stack.css
  Projects.tsx
  style.css
  effects.css
  data/
    lab.ts
    profile.ts
    projects.ts
public/
  portfolio-card.png
  favicon.svg
  favicon.png
  apple-touch-icon.png
  tech/ (37 local technology marks)
  resume/
    narender-korem.pdf
  images/
    bhk/
      04-web-home-hero.png
      07-web-city-hyderabad.png
      02-dashboard.png
      03-properties-list.png
      07-custom-fields.png
    beauty/
      02-beauty-dashboard.png
      08-beauty-revenue-analytics.png
      12-platform-dashboard.png
    ap-messenger/
      02-dashboard.png
      01-home-telugu.png
      05-article-detail.png
      06-notifications.png
    myvilej/
      02-dashboard.png
      02b-dashboard-insights.png
      04-categories.png
      12-notifications.png
      13-payment-reports.png
```

## Refresh screenshots

Technology marks are sourced from [SVG Logos](https://github.com/gilbarbara/logos), [Simple Icons](https://simpleicons.org/), [BullMQ](https://bullmq.io/), [Cashfree](https://www.cashfree.com/) and [MSG91](https://msg91.com/). Some monochrome marks use lighter colors for dark backgrounds. REST APIs, SQL and Supertest use Lucide symbols.

All 17 PNG files are included. To refresh them from the original archive, run the supplied PowerShell script. It overwrites just the listed files and leaves the archive untouched.

```powershell
.\scripts\extract.ps1 -Zip "$HOME\Downloads\portfolio.zip"
```

Update the screenshot paths, captions and engineering details in `src/data/projects.ts`. Edit contact information and skills in `src/data/profile.ts`. The contact form validates locally and opens a draft in the visitor’s email app. The visitor must send it. Hero service labels illustrate backend operations and are independent of live service health.

## Vercel

1. Review the public résumé and screenshots for publication, including any customer details. Push the source and public files to a Git repository.
2. Import that repository into Vercel as a new project. Use the project root and Vite preset.
3. Use `npm install`, build with `npm run build`, and serve `dist`. No environment variables are required.
4. Deploy and check the résumé link, gallery navigation and contact links on the generated URL.
