# Quick Start Guide

## Get Your Site Running in 3 Steps

### Step 1: Install Dependencies
Open a terminal in the project folder and run:
```bash
npm install
```
This will download all required packages (Next.js, React, Tailwind, etc.)

### Step 2: Start Development Server
```bash
npm run dev
```
Your site will be available at: http://localhost:3000

### Step 3: Make It Yours

#### Update Content
- Edit files in the `components/` folder to change text and content
- Each section (Hero, Services, Rates, etc.) is a separate component

#### Change Colors
- Open `tailwind.config.js`
- Modify the color values in the `extend` section
- The site will automatically update

#### Add Your Photo
- Place your photo in the `public/` folder as `profile.jpg`
- Update the image reference in `Hero.tsx` if needed

## Common Tasks

### Change the Site Title
Edit `app/layout.tsx`:
```typescript
export const metadata = {
  title: 'Your Name - Your Title',
  description: 'Your description'
}
```

### Modify Navigation Links
Edit `components/Navigation.tsx` to add/remove menu items

### Update Pricing
Edit the `packages` array in `components/Rates.tsx`

### Change Contact Form (Coming Soon)
The "Apply Now" button currently just scrolls to the CTA section.
To add a real form, you can use:
- Formspree
- Netlify Forms
- Google Forms
- EmailJS

## Deploy Your Site

### Deploy to Vercel (Free & Easy)
1. Create account at [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Click "Deploy"
5. Done! Your site is live

### Custom Domain
Once deployed on Vercel:
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as shown
4. Site will be available at your domain

## Need Help?

- Check the main README.md for detailed docs
- Next.js docs: https://nextjs.org/docs
- Tailwind docs: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/

## File Structure Quick Reference

```
📁 app/
  - layout.tsx    ← Site-wide settings, fonts
  - page.tsx      ← Main page that loads all sections
  - globals.css   ← Global styles

📁 components/
  - Navigation.tsx  ← Top menu bar
  - Hero.tsx       ← First section visitors see
  - WhoIHelp.tsx   ← Who you work with
  - Problems.tsx   ← Problems you solve
  - Services.tsx   ← What you offer
  - Proof.tsx      ← Examples & scenarios
  - Process.tsx    ← Your workflow
  - Rates.tsx      ← Pricing packages
  - CTA.tsx        ← Application section
```

Start with editing the text in each component file - it's straightforward!
