# Wilmer Tech Support Portfolio

A modern, professional Next.js portfolio website for tech support services. Features a clean, bold design with smooth animations and a dark theme.

## Features

- **Modern Tech Stack**: Built with Next.js 14, React 18, TypeScript, and Tailwind CSS
- **Smooth Animations**: Framer Motion for engaging user experience
- **Responsive Design**: Works perfectly on all devices
- **Bold Typography**: Custom font combinations for professional appearance
- **Dark Theme**: Eye-friendly dark mode design with gradient accents
- **Performance Optimized**: Fast loading and smooth scrolling

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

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

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
wilmer-tech-support/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles and Tailwind
├── components/
│   ├── Navigation.tsx      # Fixed navigation bar
│   ├── Hero.tsx           # Hero section
│   ├── WhoIHelp.tsx       # Target audience section
│   ├── Problems.tsx       # Problems solved section
│   ├── Services.tsx       # Services offered section
│   ├── Proof.tsx          # Scenarios and examples
│   ├── Process.tsx        # 4-step workflow
│   ├── Rates.tsx          # Pricing packages
│   └── CTA.tsx            # Call to action section
├── public/                # Static assets
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript config
├── tailwind.config.js    # Tailwind configuration
└── next.config.js        # Next.js configuration
```

## Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  primary: {
    // Your custom colors
  }
}
```

### Content

Each component in the `components/` folder contains the content for its respective section. Simply edit the arrays and text within each component.

### Fonts

Fonts are loaded in `app/layout.tsx`. To change fonts:

1. Import your desired Google Fonts
2. Update the font variables
3. Reference them in your Tailwind config

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repo in Vercel
3. Deploy with one click

### Other Platforms

This is a standard Next.js app and can be deployed to:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Any platform supporting Node.js

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Inter, Space Grotesk, JetBrains Mono)

## License

This project is open source and available under the MIT License.

## Support

For questions or support, contact Wilmer Juntado.
