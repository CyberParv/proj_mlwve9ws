# Fixed



![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)

---

## About

Build a modern SaaS project management platform called 'TaskFlow'. It should have a sleek dark-themed design with animated UI effects. Pages needed: Home (hero with features overview, testimonials, pricing, CTA), About (team, company story, stats), Features (detailed feature cards with 3D effects), Pricing (3-tier pricing table), Contact (contact form with map), Login (email/password with social login via GitHub and Google), Signup (full registration form with social signup options, first/last name, email, password). The brand colors are indigo and cyan. Target audience is tech startups and development teams.


## Tech Stack

| Technology | Description |
|-----------|-------------|
| Next.js | React framework with App Router & SSR |
| React | UI component library |


## Project Structure

```
├── .env.example
├── _no_custom_components.txt
├── app/
│   ├── about/
│   │   └── page.tsx
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/
│   │   │   │   └── route.ts
│   │   │   ├── signup/
│   │   │   │   └── route.ts
│   │   │   └── social/
│   │   │       └── route.ts
│   │   ├── contact/
│   │   │   └── route.ts
│   │   └── newsletter/
│   │       └── route.ts
│   ├── contact/
│   │   └── page.tsx
│   ├── error.tsx
│   ├── features/
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── loading.tsx
│   ├── login/
│   │   └── page.tsx
│   ├── not-found.tsx
│   ├── page.tsx
│   ├── pricing/
│   │   └── page.tsx
│   └── signup/
│       └── page.tsx
├── components.json
├── components/
│   ├── CTAVortex.tsx
│   ├── ContactForm.tsx
│   ├── FeaturesCards3D.tsx
│   ├── FooterMultiColumn.tsx
│   ├── HeroAurora.tsx
│   ├── NavbarSticky.tsx
│   ├── PricingTable.tsx
│   ├── StatsCounter.tsx
│   ├── TeamGrid.tsx
│   ├── TestimonialsAnimated.tsx
│   └── ui/
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── select.tsx
│       ├── separator.tsx
│       ├── skeleton.tsx
│       └── textarea.tsx
├── error.txt
├── lib/
│   ├── auth.ts
│   ├── memory-store.ts
│   ├── types.ts
│   ├── utils.ts
│   └── validators.ts
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/CyberParv/proj_mlwve9ws.git

# Navigate to the project
cd proj_mlwve9ws

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

## Deployment

The easiest way to deploy is with [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/CyberParv/proj_mlwve9ws)

Alternatively, you can build for production:

```bash
npm run build
npm run start
```

## License

This project is open source and available under the [MIT License](LICENSE).

---

<p align="center">
  Built with ❤️ by <a href="https://github.com/CyberParv">Codex Studio</a>
</p>
