# vijayalakshmi-portfolio

Personal portfolio website for **Vijayalakshmi S** — Full Stack Developer, MERN specialist, and hackathon builder.

Built with Next.js 14 (App Router), Tailwind CSS, and TypeScript. Fully responsive, dark-mode first, zero external API dependencies.

---

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS + custom CSS variables
- **Language**: TypeScript
- **Fonts**: JetBrains Mono · Inter · Syne (Google Fonts)
- **Animations**: CSS keyframes + Tailwind animation utilities

---

## Local Setup

### Prerequisites
- Node.js 18+ 
- npm 9+

### Steps

```bash
# 1. Clone the repo
git clone https://github.com/your-username/vijayalakshmi-portfolio.git
cd vijayalakshmi-portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm start
```

---

## Project Structure

```
vijayalakshmi-portfolio/
├── app/
│   ├── globals.css        # Global styles + CSS variables
│   ├── layout.tsx         # Root layout with Navbar + Footer
│   └── page.tsx           # Home page (section assembly)
├── components/
│   ├── Navbar.tsx         # Sticky nav with scroll detection
│   ├── Hero.tsx           # Hero with typewriter role animation
│   ├── About.tsx          # About + terminal card
│   ├── Projects.tsx       # Featured & secondary project cards
│   ├── Experience.tsx     # Work experience + education
│   ├── Skills.tsx         # Skill bars, certs, achievements
│   ├── Contact.tsx        # Contact section with social links
│   └── Footer.tsx         # Minimal footer
├── public/                # Static assets
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Customization

To update personal info, edit content directly in each component:
- **Links** (GitHub, LinkedIn, email) — `Navbar.tsx`, `Hero.tsx`, `Contact.tsx`
- **Projects** — `Projects.tsx` → `projects` array
- **Experience** — `Experience.tsx` → `experience` array
- **Skills** — `Skills.tsx` → `skillGroups`, `certifications`, `achievements` arrays

---

## No environment variables required.
