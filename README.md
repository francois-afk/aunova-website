# Aunova Website

A modern website for Aunova, a company specializing in bespoke Electronic Health Record (EHR) software solutions.

## Features

- **Landing Page**: Hero section showcasing the value proposition
- **About Page**: Company mission and services
- **Contact Form**: Get in touch with the team
- **Responsive Design**: Works seamlessly on all devices
- **Modern UI**: Built with Tailwind CSS and Next.js

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Linting**: [ESLint](https://eslint.org/)

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── globals.css         # Global styles
│   ├── page.tsx            # Landing page
│   ├── about/
│   │   └── page.tsx        # About page
│   └── contact/
│       └── page.tsx        # Contact page
└── components/
    ├── Navigation.tsx      # Header navigation
    ├── HeroSection.tsx     # Hero section on landing page
    ├── FeaturesSection.tsx # Features showcase
    ├── CTASection.tsx      # Call-to-action section
    ├── Footer.tsx          # Footer component
    └── ContactForm.tsx     # Contact form component
```

## Development

### Build for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Customization

- **Update company info**: Edit footer contact details in `src/components/Footer.tsx`
- **Modify colors/theme**: Update `tailwind.config.ts`
- **Add new pages**: Create new folders in `src/app/` with a `page.tsx` file
- **Contact form handling**: Currently logs to console. Integrate with email service or API in `src/components/ContactForm.tsx`

## Deployment

This site can be deployed to:
- [Vercel](https://vercel.com) (recommended for Next.js)
- [Netlify](https://netlify.com)
- Any Node.js hosting provider

## License

All rights reserved © 2024 Aunova
