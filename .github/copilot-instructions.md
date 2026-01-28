# Aunova Website - Copilot Instructions

## Project Overview

A Next.js 14 marketing website for Aunova, a bespoke EHR software company. The site includes a landing page, about page, and contact form.

## Key Patterns & Conventions

### Component Structure
- **Layout Components**: Use server components by default; use `'use client'` only for interactive features (forms, state management)
- **Page Components**: Located in `src/app/*/page.tsx`; each page has its own metadata export
- **UI Components**: Reusable components in `src/components/`

### Styling
- **Framework**: Tailwind CSS (no separate CSS modules)
- **Responsive**: Mobile-first approach using Tailwind breakpoints (sm, md, lg)
- **Colors**: Primary blue (`blue-600`) for CTAs and accents

### File Structure
```
src/
├── app/          # Next.js App Router (page routes)
├── components/   # Reusable React components
└── (config files in root)
```

## Development Workflows

### Run Development Server
```bash
npm run dev
```
Opens at `http://localhost:3000`

### Build for Production
```bash
npm run build && npm start
```

### Lint Code
```bash
npm run lint
```

## Key Integration Points

### Contact Form (`src/components/ContactForm.tsx`)
- Currently logs to browser console
- **To integrate email**: Replace console.log with API call to email service (SendGrid, Resend, etc.)
- Form fields: name, email, phone, company, message

### Pages & Routing
- **Landing**: `/` (home)
- **About**: `/about`
- **Contact**: `/contact`
- Navigation component (`src/components/Navigation.tsx`) handles routing

### Metadata
- Each page file has `export const metadata = { title, description }`
- Root layout sets base metadata in `src/app/layout.tsx`

## Critical Developer Notes

1. **Next.js 14 App Router**: All routing via file system in `src/app/`
2. **TypeScript**: Strongly typed project; enable strict mode
3. **Tailwind CSS**: All styling through utility classes; no custom CSS unless necessary
4. **Responsive Design**: Test on mobile; use Tailwind breakpoints consistently
5. **Contact Form**: Implement actual email integration before deploying (currently console-only)

## Customization Checklist

- [ ] Update company contact info in Footer component
- [ ] Customize color scheme in `tailwind.config.ts` if needed
- [ ] Replace placeholder phone/email in Footer
- [ ] Integrate contact form with email service
- [ ] Add domain/DNS configuration for production
- [ ] Deploy to Vercel or hosting provider

## Common Tasks

### Add a New Page
1. Create folder in `src/app/newpage/`
2. Create `page.tsx` with metadata and component
3. Add link in Navigation component

### Update Hero Section
Edit `src/components/HeroSection.tsx` - contains headline, subheading, and CTA buttons

### Modify Colors/Theme
Update `tailwind.config.ts` theme section or use Tailwind color utilities inline

### Deploy
Recommended: Push to GitHub and connect to [Vercel](https://vercel.com) for automatic deployments
