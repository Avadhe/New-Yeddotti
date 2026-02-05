# Detailed Setup Guide

This guide provides comprehensive setup instructions for developers with some technical experience.

## Prerequisites

- Node.js 18.0.0 or higher
- npm 9.0.0 or higher (or pnpm 8.0.0+)
- Git (optional, for version control)
- A code editor (VS Code recommended)

## Installation Steps

### 1. Verify Node.js Installation

```bash
node --version  # Should be v18.0.0 or higher
npm --version   # Should be 9.0.0 or higher
```

If you need to update:
```bash
# Using npm
npm install -g npm@latest

# Or download from nodejs.org
```

### 2. Clone or Extract the Project

```bash
# If using Git
git clone <repository-url>
cd geetha-portfolio

# Or extract the ZIP file and navigate to it
cd geetha-portfolio
```

### 3. Install Dependencies

```bash
# Using npm
npm install

# Or using pnpm (faster)
pnpm install

# Or using yarn
yarn install
```

The installation will:
- Create a `node_modules` directory with all dependencies
- Generate `package-lock.json` (or `pnpm-lock.yaml`)
- Take 2-5 minutes depending on your internet speed

### 4. Verify Installation

Check that everything is set up correctly:

```bash
npm run check  # Runs TypeScript type checking
```

You should see no errors.

## Development Workflow

### Start Development Server

```bash
npm run dev
```

The server will start on `http://localhost:3000` with hot module replacement (HMR) enabled.

### Available Commands

```bash
# Development
npm run dev          # Start dev server with HMR
npm run check        # Type check with TypeScript
npm run format       # Format code with Prettier

# Production
npm run build        # Build for production
npm run preview      # Preview production build
npm run start        # Start production server

# Utilities
npm list            # List all installed packages
npm outdated        # Check for outdated packages
npm update          # Update packages
```

## Project Structure

```
geetha-portfolio/
├── client/                      # Frontend application
│   ├── public/                  # Static assets (images, fonts, etc.)
│   │   ├── favicon.ico
│   │   └── robots.txt
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   │   ├── ui/             # shadcn/ui components
│   │   │   ├── ErrorBoundary.tsx
│   │   │   └── ...
│   │   ├── pages/              # Page components
│   │   │   ├── Home.tsx        # Main portfolio page
│   │   │   └── NotFound.tsx
│   │   ├── contexts/           # React contexts
│   │   │   └── ThemeContext.tsx
│   │   ├── hooks/              # Custom React hooks
│   │   ├── lib/                # Utility functions
│   │   ├── App.tsx             # Main app component
│   │   ├── main.tsx            # React entry point
│   │   └── index.css           # Global styles
│   ├── index.html              # HTML template
│   └── vite.config.ts          # Vite configuration
├── server/                      # Backend placeholder
├── shared/                      # Shared types and constants
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
└── README.md                   # Project documentation
```

## Configuration Files

### package.json
Defines project metadata, dependencies, and npm scripts.

```json
{
  "name": "geetha-portfolio",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite --host",
    "build": "vite build",
    "preview": "vite preview --host"
  }
}
```

### tsconfig.json
TypeScript compiler configuration.

Key settings:
- `target: "ES2020"` - Modern JavaScript
- `module: "ESNext"` - Modern module syntax
- `strict: true` - Strict type checking

### tailwind.config.ts
Tailwind CSS customization.

### vite.config.ts
Vite build tool configuration.

## Customization Guide

### Update Personal Information

Edit `/client/src/pages/Home.tsx`:

```tsx
// Change your name
<h1>Your Name</h1>

// Change your title
<p>Your Job Title</p>

// Update skills
const skillCategories = [
  {
    name: 'Your Category',
    skills: ['Skill 1', 'Skill 2', ...]
  }
]

// Update experience
const experience = [
  {
    role: 'Your Role',
    company: 'Your Company',
    period: 'Start - End',
    highlights: [...]
  }
]

// Update projects
const projects = [
  {
    title: 'Project Title',
    description: 'Description',
    tags: ['Tag1', 'Tag2'],
    highlights: [...]
  }
]
```

### Customize Colors

Edit `/client/src/index.css`:

```css
:root {
  --primary: #64FFDA;           /* Main accent color */
  --foreground: #0A192F;        /* Text color */
  --secondary: #8892B0;         /* Secondary color */
  --background: #F8FAFC;        /* Background color */
  --border: #E2E8F0;            /* Border color */
  --muted: #E2E8F0;             /* Muted elements */
  --muted-foreground: #64748B;  /* Muted text */
}
```

### Change Fonts

1. Update Google Fonts in `/client/index.html`:
```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;500;600;700&display=swap" rel="stylesheet" />
```

2. Update font-family in `/client/src/index.css`:
```css
body {
  font-family: 'Your Font', sans-serif;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Your Header Font', sans-serif;
}
```

### Add New Components

Create a new component in `/client/src/components/`:

```tsx
// client/src/components/MyComponent.tsx
import { FC } from 'react';

interface MyComponentProps {
  title: string;
  children: React.ReactNode;
}

const MyComponent: FC<MyComponentProps> = ({ title, children }) => {
  return (
    <div className="p-4 border border-border rounded-lg">
      <h3 className="text-lg font-bold">{title}</h3>
      {children}
    </div>
  );
};

export default MyComponent;
```

### Add New Pages

Create a new page in `/client/src/pages/`:

```tsx
// client/src/pages/MyPage.tsx
import { FC } from 'react';

const MyPage: FC = () => {
  return (
    <div className="min-h-screen">
      <h1>My Page</h1>
    </div>
  );
};

export default MyPage;
```

Then add the route in `/client/src/App.tsx`:

```tsx
import MyPage from '@/pages/MyPage';

// In the Router component:
<Route path="/my-page" component={MyPage} />
```

## Debugging

### Browser DevTools

Press `F12` to open browser developer tools:
- **Console** - View JavaScript errors and logs
- **Elements** - Inspect HTML structure
- **Network** - Monitor API requests
- **Performance** - Check page load times

### TypeScript Checking

```bash
npm run check  # Find type errors
```

### Code Formatting

```bash
npm run format  # Auto-format code with Prettier
```

## Performance Optimization

### Image Optimization
- Use WebP format when possible
- Compress images before uploading
- Use responsive image sizes

### Code Splitting
- Components are automatically code-split by Vite
- Use dynamic imports for large components:
```tsx
const HeavyComponent = lazy(() => import('./HeavyComponent'));
```

### Bundle Analysis
```bash
npm run build  # Check build size in terminal output
```

## Environment Variables

Create `.env.local` for local environment variables:

```bash
# .env.local
VITE_API_URL=http://localhost:3001
VITE_APP_NAME=My Portfolio
```

Access in code:
```tsx
const apiUrl = import.meta.env.VITE_API_URL;
```

## Troubleshooting

### Port Already in Use
```bash
# Use a different port
npm run dev -- --port 3001
```

### Clear Cache and Reinstall
```bash
# Remove node_modules and lock file
rm -rf node_modules package-lock.json

# Reinstall
npm install
```

### TypeScript Errors
```bash
# Check for type errors
npm run check

# Fix common issues
npm run format
```

### Hot Module Replacement Not Working
- Check browser console for errors
- Restart the dev server: `Ctrl+C` then `npm run dev`
- Clear browser cache: `Ctrl+Shift+Delete`

## Version Management

### Check Installed Versions
```bash
npm list
npm list react
npm list tailwindcss
```

### Update Packages
```bash
# Check for outdated packages
npm outdated

# Update all packages
npm update

# Update specific package
npm install react@latest
```

## Git Workflow (Optional)

```bash
# Initialize Git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial portfolio setup"

# Add remote repository
git remote add origin <your-repo-url>

# Push to GitHub
git push -u origin main
```

## Next Steps

1. **Customize your portfolio** - Update all personal information
2. **Test locally** - Run `npm run dev` and verify everything works
3. **Build for production** - Run `npm run build`
4. **Deploy** - Follow GITHUB_DEPLOYMENT_GUIDE.md

## Additional Resources

- [Vite Documentation](https://vitejs.dev)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Framer Motion Documentation](https://www.framer.com/motion)

## Support

For issues or questions:
1. Check the error message in the terminal
2. Review the troubleshooting section above
3. Check official documentation of the tool/library
4. Search for similar issues online

---

**Version:** 1.0.0
**Last Updated:** February 2024
