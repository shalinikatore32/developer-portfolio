# Premium Developer Portfolio

A high-end, competition-grade frontend developer portfolio built for the **Frontend Battle 2026 - Round 1: Portfolio Showdown**.

## 🚀 Built With
- **Framework**: [Next.js](https://nextjs.org/) (App Router, React 19)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **3D Rendering**: [React Three Fiber](https://docs.pmnd.rs/react-three-fiber/) & Drei
- **Components**: [Radix/shadcn-ui](https://ui.shadcn.com/)

## 🎨 Features
- **3D Hero Icosahedron**: Custom WebGL interactive hero background powered by `@react-three/fiber`
- **Dynamic Glassmorphism**: Seamless light/dark mode transitions adhering to OKLCH perceptual color space
- **Fluid Marquee & Bento Layout**: Smooth, high-performance typography transforms and grid-alignments
- **Centralized Data Configuration**: A strictly modular architecure pulling 100% of resume components directly from `data/portfolio.ts`

## 💻 Getting Started

1. **Install Dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open the browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Repository Structure
```
├── app/               # Next.js App Router root layout & globals
├── components/        # Isolated UI components (Hero, About, Contact, Projects)
├── data/              # Centralized configuration (portfolio.ts handles all resume data)
├── public/            # Static assets and placeholder images
└── tailwind.config.ts # Core theme variables and UI scaling
```

**Designed & Built by Shalini Katore**
