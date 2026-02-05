# Geetha Muneendra | Professional Portfolio

A stunning, modern portfolio website showcasing professional experience, technical skills, and key projects. Built with React 19, TypeScript, Tailwind CSS 4, and shadcn/ui components.

## 🎨 Design Philosophy

**The AI Architect** - A futuristic yet professional aesthetic emphasizing AI and automation expertise.

### Color Palette
- **Primary (Electric Cyan):** `#64FFDA` - Accent color for CTAs and highlights
- **Foreground (Deep Midnight Blue):** `#0A192F` - Primary text color
- **Secondary (Slate Gray):** `#8892B0` - Secondary text and muted elements
- **Background:** `#F8FAFC` - Clean, light background

### Typography
- **Headers:** Space Grotesk (bold, modern, tech-focused)
- **Body:** Sora (readable, professional, clean)

## 📋 Features

- **Hero Section:** Eye-catching introduction with animated elements
- **About Me:** Professional summary with background information
- **Technical Skills:** Organized by categories (Backend, AI, Cloud, etc.)
- **Professional Experience:** Timeline of work experience with detailed highlights
- **Key Projects:** Showcase of major projects with descriptions and technologies
- **Education & Certifications:** Academic background and professional certifications
- **Contact Section:** Multiple ways to get in touch
- **Responsive Design:** Fully optimized for desktop, tablet, and mobile devices
- **Smooth Animations:** Framer Motion animations for enhanced UX
- **LinkedIn Sharing:** Open Graph meta tags for professional sharing
- **Accessibility:** WCAG compliant with proper semantic HTML

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (or use the included pnpm)
- npm or pnpm package manager

### Installation

1. **Clone or extract the project:**
   ```bash
   cd geetha-portfolio
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Start the development server:**
   ```bash
   pnpm dev
   ```

4. **Open in browser:**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
geetha-portfolio/
├── client/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── contexts/        # React contexts
│   │   ├── hooks/           # Custom React hooks
│   │   ├── lib/             # Utility functions
│   │   ├── App.tsx          # Main app component
│   │   ├── main.tsx         # React entry point
│   │   └── index.css        # Global styles & theme
│   └── index.html           # HTML template
├── server/                  # Backend placeholder
├── shared/                  # Shared types
├── package.json             # Dependencies
└── README.md                # This file
```

## 🎯 Available Scripts

### Development
```bash
pnpm dev          # Start development server with hot reload
pnpm check        # Run TypeScript type checking
pnpm format       # Format code with Prettier
```

### Production
```bash
pnpm build        # Build for production
pnpm preview      # Preview production build locally
pnpm start        # Start production server
```

## 🎨 Customization

### Update Personal Information

Edit `/client/src/pages/Home.tsx` to update:
- Name and title
- Professional summary
- Contact information
- Social media links
- Work experience details
- Projects and achievements
- Education and certifications

### Modify Colors

Update CSS variables in `/client/src/index.css`:
```css
:root {
  --primary: #64FFDA;           /* Change primary accent color */
  --foreground: #0A192F;        /* Change text color */
  --secondary: #8892B0;         /* Change secondary color */
  --background: #F8FAFC;        /* Change background color */
}
```

### Change Fonts

Update Google Fonts import in `/client/index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;500;600;700&display=swap" rel="stylesheet" />
```

Then update the font-family in `/client/src/index.css`.

### Replace Profile Photo

Replace the image URL in the hero section of `/client/src/pages/Home.tsx`:
```tsx
<img
  src="YOUR_NEW_IMAGE_URL"
  alt="Profile"
  className="w-full h-full object-cover"
/>
```

## 📱 Responsive Breakpoints

- **Mobile:** < 640px
- **Tablet:** 640px - 1024px
- **Desktop:** > 1024px

All sections are optimized for each breakpoint with appropriate spacing and layout adjustments.

## 🔗 Social Media Links

Update the following links in `/client/src/pages/Home.tsx`:
- LinkedIn: `https://linkedin.com/in/your-profile`
- GitHub: `https://github.com/your-username`
- Email: `your.email@example.com`

## 📊 Performance Optimization

- Lazy loading for images
- Optimized animations with Framer Motion
- CSS-in-JS with Tailwind for minimal bundle size
- Server-side rendering ready
- Web vitals optimized

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast meets WCAG AA standards
- Focus indicators on interactive elements

## 🔒 Security

- No sensitive data in frontend code
- Environment variables for secrets
- CSP-ready headers
- XSS protection with React's built-in escaping

## 🚢 Deployment

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### Deploy to GitHub Pages
```bash
npm run build
# Push the dist folder to gh-pages branch
```

See `GITHUB_DEPLOYMENT_GUIDE.md` for detailed deployment instructions.

## 📚 Documentation

- **BEGINNER_GUIDE.md** - For users unfamiliar with Node.js and web development
- **SETUP_GUIDE.md** - Detailed local setup instructions
- **GITHUB_DEPLOYMENT_GUIDE.md** - Step-by-step GitHub and deployment guide
- **DEPLOYMENT_COMMANDS.md** - Quick copy-paste commands for deployment

## 🛠️ Tech Stack

- **Frontend Framework:** React 19 with TypeScript
- **Styling:** Tailwind CSS 4
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion
- **Routing:** Wouter
- **Build Tool:** Vite
- **Package Manager:** pnpm
- **Icons:** Lucide React

## 📝 License

This portfolio template is open source and available under the MIT License.

## 🤝 Support

For issues or questions:
1. Check the documentation files in the project
2. Review the code comments for guidance
3. Refer to the official documentation of dependencies

## 📞 Contact

- **Email:** muneedra.yedoti9876@gmail.com
- **LinkedIn:** [Geetha Muneendra](https://linkedin.com/in/geetha-muneendra)
- **Phone:** +91-7995293729

---

**Last Updated:** February 2024
**Version:** 1.0.0
