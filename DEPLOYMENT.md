# Deployment Guide

## Quick Start

### Local Development
```bash
npm install
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
npm run build
npm start
```

## Deployment Options

### 1. Vercel (Recommended)
The easiest way to deploy this Next.js application:

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"

Vercel will automatically detect Next.js and configure everything.

### 2. Netlify
1. Push code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Add new site from Git
4. Build command: `npm run build`
5. Publish directory: `.next`

### 3. Docker
Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t plutus-labs-app .
docker run -p 3000:3000 plutus-labs-app
```

### 4. Custom Server
After building:
```bash
npm run build
npm start
```

Use a process manager like PM2:
```bash
npm install -g pm2
pm2 start npm --name "plutus-labs" -- start
```

## Environment Variables
Currently, this app doesn't require environment variables. For future API integrations, create a `.env.local` file:

```
NEXT_PUBLIC_API_URL=your-api-url
```

## Performance Optimization
- All images are optimized with next/image
- Static pages are pre-rendered at build time
- CSS is purged and minified with Tailwind
- JavaScript is split and optimized automatically

## Browser Compatibility
Tested and working on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
