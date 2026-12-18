# Pasala Rakesh Kumar — Premium Developer Portfolio

A modern, high-performance, recruiter-focused personal developer portfolio built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Designed with an Apple/Linear/Vercel aesthetic featuring deep dark modes, ambient glows, bento grids, and interactive developer tooling.

---

## 🌟 Highlights & Features

- **Linear / Vercel Dark UI**: Deep `#050508` palette with electric blue and violet gradients, glassmorphism, and ambient mouse-tracking spotlight.
- **Single Centralized Data File**: All personal details, projects, skills, education, experience, and links are managed in one location: [`src/data/portfolioData.ts`](src/data/portfolioData.ts).
- **Interactive Developer Workspace (Hero)**: Real-time code preview window with tabs (`DeveloperProfile.java`, `config.ts`, `status.json`) and an interactive **Run** simulation button.
- **Transparent Skill Dashboard**: Skills categorized by genuine proficiency tiers (*Core Foundation*, *Active Practice*, *Academic Specialization*, *Developing & Exploring*) with zero arbitrary percentages.
- **Flagship Project Deep Dive**: Dedicated showcase for **Finder AI** (Team NEXORA / Smart India Hackathon) deployed on Render, complete with architecture flow, problem/solution breakdown, and an in-depth modal.
- **DSA Journey**: Realistic depiction of ~50+ foundational practice problems solved across Java and Python on LeetCode, HackerRank, and GeeksforGeeks.
- **Institutional Experience & Leadership**: Verified timeline of Administrative Internship at Parul University (Doctoral Studies & Research), National Cadet Corps (NCC) involvement, and Smart India Hackathon presentation.
- **Interactive Resume Modal**: In-browser printable/downloadable CV with instant copy-to-clipboard plain text and confetti celebration.
- **Validated Contact Form**: Full form validation, instant status feedback, and one-click email copying.
- **Dark & Light Mode**: Seamless theme switching with persistence in `localStorage`.

---

## 🚀 Getting Started

### 1. Development Server
Run the local Vite development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 2. Production Build
Compile TypeScript and bundle for production:
```bash
npm run build
```

### 3. Local Production Preview
Preview the production build locally:
```bash
npm run preview
```
Visit [http://localhost:4173](http://localhost:4173).

---

## 🛠️ How to Customize Your Information

Everything is centralized in **`src/data/portfolioData.ts`**:

1. **Profile Handles & URLs**:
   - Update `codingProfiles` with your actual LeetCode, HackerRank, GeeksforGeeks, and GitHub usernames.
   - Update `socialLinks` with your LinkedIn and GitHub URLs.
2. **Contact Email**:
   - Replace `contact.emailPlaceholder` with your preferred email address.
3. **Resume File**:
   - Place your real `resume.pdf` inside the `public/` directory and update `personal.resumeUrl` to `"/resume.pdf"`.
4. **New Projects**:
   - Append new entries to `projects` or `futureProjects` following the TypeScript interface.

---

## 📂 Project Architecture

```
Rakesh portfolio/
├── public/                 # Static assets & public files
├── src/
│   ├── components/         # Reusable UI components
│   │   ├── About.tsx           # Split-layout bio & core engineering values
│   │   ├── Activities.tsx      # NCC cadet involvement & SIH Hackathon
│   │   ├── BackgroundEffects.tsx # Ambient mouse spotlight & grid overlay
│   │   ├── CodingProfiles.tsx  # LeetCode, HackerRank, GFG, GitHub, LinkedIn
│   │   ├── Contact.tsx         # Validated message form & direct info
│   │   ├── Education.tsx       # B.Tech CSE (AI & ML), CGPA 8.7 & coursework
│   │   ├── Experience.tsx      # Parul University Administrative Internship
│   │   ├── Footer.tsx          # Clean copyright, quick links & back-to-top
│   │   ├── Goals.tsx           # 7 learning priorities & career roadmap
│   │   ├── Hero.tsx            # Headline, identity tags & interactive IDE
│   │   ├── Icons.tsx           # Clean vector SVG icons for platforms
│   │   ├── Navbar.tsx          # Glassmorphic header, progress bar & theme toggle
│   │   ├── Projects.tsx        # Finder AI showcase, DSA journey & modal
│   │   ├── ResumeModal.tsx     # Printable CV preview with copy & confetti
│   │   └── Skills.tsx          # Categorized competency matrix
│   ├── data/
│   │   └── portfolioData.ts    # Single centralized data source
│   ├── utils/
│   │   └── cn.ts               # Tailwind class merger utility
│   ├── App.tsx                 # Root application wrapper
│   ├── index.css               # Tailwind directives & glassmorphic styles
│   └── main.tsx                # React root mount
├── index.html              # SEO meta tags, Google Fonts & viewport config
├── tailwind.config.js      # Custom theme colors, animations & fonts
├── tsconfig.json           # Strict TypeScript configuration
└── vite.config.ts          # Vite build pipeline
```

---

## 🌐 One-Click Deployment Options

- **Vercel**: Import the repository and set framework preset to `Vite`. Build command: `npm run build`, Output directory: `dist`.
- **Render**: Deploy as a Static Site with publish directory `dist`.
- **Netlify**: Connect GitHub repository and deploy `dist`.
