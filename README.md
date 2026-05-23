# Khushi Agarwal — Portfolio

A playful 3D portfolio site built with Next.js 14, React Three Fiber, Framer Motion, and Tailwind CSS.

## ✨ Features

- **Interactive 3D hero** — floating distorted geometry, wireframe torus knot, and sparkles powered by Three.js / React Three Fiber. Subtle mouse parallax response.
- **Custom cursor** — magnetic blob with `mix-blend-mode: difference` that grows on interactive elements.
- **Scroll-reveal animations** — staggered headline reveals, parallax content, and smooth section transitions via Framer Motion.
- **Distinctive typography**: Instrument Serif (italic display), Manrope (body), JetBrains Mono (meta/labels). Font pairs that escape the generic Inter-everywhere look.
- **Magnetic project cards** — gentle drift toward the cursor with accent glow on hover.
- **Interactive skills toolkit** — hover categories to swap animated skill bars.
- **Experience timeline** — alternating cards on desktop, single column on mobile.
- **Film grain overlay + diagonal pinstripe accent panels** — texture for atmosphere.
- **Marquee skill banner** + bold contact CTA with display-text background watermark.

## 🚀 Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see it.

## 📦 Deploying to Vercel (recommended)

Vercel was made by the Next.js team — deployment is one click.

### Option A: Vercel CLI (fastest)

```bash
# Install Vercel CLI globally
npm i -g vercel

# Inside the project folder, run:
vercel

# Follow the prompts:
# - Set up and deploy? Y
# - Which scope? (your account)
# - Link to existing project? N
# - Project name? khushi-portfolio (or whatever)
# - In which directory is your code located? ./
# - Want to modify settings? N
```

Vercel detects Next.js and builds automatically. You'll get a `*.vercel.app` URL in under a minute.

For production: `vercel --prod`

### Option B: Via GitHub (recommended for continuous deployment)

1. Push this folder to a new GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/Khushi140303/portfolio.git
   git push -u origin main
   ```

2. Go to [vercel.com/new](https://vercel.com/new)
3. Sign in with GitHub
4. Import the `portfolio` repo
5. Click **Deploy** — Vercel auto-detects Next.js, no config needed.

Every push to `main` afterwards redeploys automatically.

### Custom domain (optional)

After deploying, in the Vercel dashboard: **Settings → Domains → Add**. Vercel walks you through DNS setup. A `khushiagarwal.com` (or similar) takes ~2 minutes.

## 🗂 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Fonts, metadata, root HTML
│   ├── page.tsx            # Main composition
│   └── globals.css         # CSS variables, cursor, grain, utilities
├── components/
│   ├── Nav.tsx             # Top navigation
│   ├── Hero.tsx            # Hero with animated headline
│   ├── HeroScene.tsx       # Three.js 3D scene (client-only)
│   ├── CustomCursor.tsx    # Mouse-following cursor
│   ├── Marquee.tsx         # Infinite scrolling skill banner
│   ├── About.tsx           # About section with parallax
│   ├── Projects.tsx        # Magnetic project grid
│   ├── Skills.tsx          # Tabbed skills with animated bars
│   ├── Experience.tsx      # Vertical timeline
│   └── Contact.tsx         # Big CTA + socials
├── lib/
│   └── projects.ts         # Project data (edit this to add more)
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── package.json
```

## 🛠 Customizing

- **Add a project**: edit `lib/projects.ts` and add an entry to the `projects` array.
- **Change colors**: edit the CSS variables at the top of `app/globals.css` and the color values in `tailwind.config.js`.
- **Update copy**: search for the relevant section component (`About.tsx`, `Hero.tsx`, etc.) and edit the JSX directly.
- **Swap fonts**: change the imports in `app/layout.tsx` to any other [Google Font](https://fonts.google.com).
- **3D scene**: tweak shape positions, colors, and counts in `components/HeroScene.tsx`.

## 📝 Notes

- All your public GitHub repos (MovieMate, ecommerce-customer-segmentation, mp2-brooklyn-dashboard, sports-viz-final) are linked. Projects that aren't on GitHub (ExamBooker, Emotion Detection, WTI research) show as "Private — ask me about it". When you push them to GitHub, just update the `github` field in `lib/projects.ts`.
- The contact phone number and email come straight from your resume. Update in `components/Contact.tsx` if needed.

---

Built with ♥ in New York.
