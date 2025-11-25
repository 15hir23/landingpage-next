# Next.js Migration Guide

This guide will help you migrate from Create React App to Next.js for better performance.

## Step 1: Install Next.js Dependencies

```bash
npm install next@latest react@latest react-dom@latest
npm install --save-dev @types/node @types/react @types/react-dom
```

## Step 2: Update package.json scripts

Replace the scripts section with:
```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint"
}
```

## Step 3: Create next.config.js

See `next.config.js` file in root directory.

## Step 4: Create app directory structure

- Create `app/` directory
- Move components to `app/components/`
- Create `app/layout.js` for root layout
- Create `app/page.js` for home page
- Move `public/` folder (already exists)

## Step 5: Performance Optimizations

- Use Next.js Image component for all images
- Use dynamic imports for heavy components
- Enable static generation where possible
- Optimize Three.js canvas loading

## Benefits

- **Faster Initial Load**: Code splitting and automatic optimization
- **Better SEO**: Server-side rendering
- **Improved Performance**: Image optimization, automatic code splitting
- **Better Developer Experience**: Fast refresh, better error messages

