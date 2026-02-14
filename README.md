# Prajwal Agrawal - Professional Portfolio

A modern, responsive portfolio website built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Google Fonts (Sora, Space Mono)

## 📁 Project Structure
```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Hero section
│   ├── About.tsx           # About section
│   ├── Skills.tsx          # Skills section
│   ├── Projects.tsx        # Projects section
│   ├── Resume.tsx          # Resume download section
│   └── Contact.tsx         # Contact section
├── data/
│   ├── projects.ts         # Projects data
│   └── skills.ts           # Skills data
├── public/
│   └── resume.pdf          # Your resume PDF
├── next.config.js          # Next.js configuration
├── tailwind.config.ts      # Tailwind configuration
└── package.json            # Dependencies
```

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Cloned the repository:
```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. Installed dependencies:
```bash
npm install
# or
yarn install
```

3. Ran the development server:
```bash
npm run dev
# or
yarn dev
```

4. Opened [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Customization

### Update Personal Information

1. **Hero Section** (`components/Hero.tsx`):
   - Update social media links (GitHub, LinkedIn, Email)

2. **Contact Section** (`components/Contact.tsx`):
   - Update email and social links

3. **Projects** (`data/projects.ts`):
   - Add/edit your projects
   - Update GitHub and demo links

4. **Skills** (`data/skills.ts`):
   - Add/edit your skills
   - Adjust skill levels (0-100)

5. **Resume** (`public/resume.pdf`):
   - Replace with your actual resume PDF

## 🎨 Features

- ✅ Fully responsive design
- ✅ Dark theme with glassmorphism
- ✅ Smooth scroll animations
- ✅ Interactive skill progress bars
- ✅ Project cards with hover effects
- ✅ SEO optimized
- ✅ Fast performance
- ✅ Type-safe with TypeScript

## 📄 License

MIT License - feel free to use this template for your own portfolio!

## 👤 Author

**Prajwal Agrawal**

- GitHub: [@Praz-ctrl](https://github.com/yourusername)
- LinkedIn: [prajwal-agrawal-5b7009385](https://linkedin.com/in/prajwal-agrawal-5b7009385)
```

---

# 📂 Complete Folder Structure
```
portfolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Skills.tsx
│   ├── Projects.tsx
│   ├── Resume.tsx
│   └── Contact.tsx
├── data/
│   ├── projects.ts
│   └── skills.ts
├── public/
│   └── resume.pdf
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.json
└── README.md
