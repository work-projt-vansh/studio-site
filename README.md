# PixelNest Studio Website

A modern, professional agency website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Features

- ✨ Modern, responsive design
- 🎨 Gradient-based color scheme (Blue/Purple)
- 🎬 Smooth animations with Framer Motion
- 📱 Mobile-first approach
- 🎯 SEO optimized
- 📧 Contact form with validation
- 💬 Floating WhatsApp button
- ⚡ Fast performance
- 🎭 Professional UI/UX

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js 18.x or higher
- npm or yarn package manager

## 🛠️ Installation

1. **Navigate to the project directory:**
```bash
cd pixelnest-studio
```

2. **Install dependencies:**
```bash
npm install
# or
yarn install
```

3. **Run the development server:**
```bash
npm run dev
# or
yarn dev
```

4. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
pixelnest-studio/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Homepage
│   │   ├── contact/            # Contact page
│   │   ├── services/           # Services page (to be created)
│   │   ├── portfolio/          # Portfolio page (to be created)
│   │   ├── about/              # About page (to be created)
│   │   └── api/                # API routes
│   │       └── contact/        # Contact form API
│   ├── components/             # React components
│   │   ├── layout/             # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── WhatsAppButton.tsx
│   │   ├── home/               # Homepage sections
│   │   │   ├── Hero.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── Portfolio.tsx
│   │   │   ├── Process.tsx
│   │   │   ├── Testimonials.tsx
│   │   │   └── CTA.tsx
│   │   └── forms/              # Form components
│   │       └── ContactForm.tsx
│   └── styles/                 # Global styles
│       └── globals.css
├── public/                     # Static assets
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## 🎨 Customization

### Colors
Edit colors in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#4F46E5',  // Primary blue
    600: '#4338CA',
  },
  violet: {
    500: '#7C3AED',  // Purple accent
  },
}
```

### Contact Information
Update contact details in:
- `src/components/layout/WhatsAppButton.tsx`
- `src/app/contact/page.tsx`
- `src/components/layout/Footer.tsx`

### Content
- Homepage content: `src/components/home/*.tsx`
- About page: Create `src/app/about/page.tsx`
- Services page: Create `src/app/services/page.tsx`
- Portfolio page: Create `src/app/portfolio/page.tsx`

## 📧 Contact Form Setup

The contact form currently logs submissions to the console. To enable email notifications:

1. **Choose an email service:**
   - Resend (recommended)
   - SendGrid
   - Nodemailer with SMTP

2. **Install the service:**
```bash
npm install resend
```

3. **Add environment variables:**
Create `.env.local`:
```
RESEND_API_KEY=your_api_key_here
```

4. **Uncomment email code in:**
`src/app/api/contact/route.ts`

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub:**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_REPO_URL
git push -u origin main
```

2. **Deploy to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Click "Deploy"

3. **Add custom domain:**
   - Go to Project Settings → Domains
   - Add your domain
   - Update DNS records as instructed

### Build for Production

```bash
npm run build
npm run start
```

## 📱 Pages to Create

The following pages need to be created based on the full documentation:

1. **Services Page** (`/services`)
   - Detailed service descriptions
   - Pricing information
   - Process breakdown

2. **Portfolio Page** (`/portfolio`)
   - Case studies
   - Project showcase
   - Results and testimonials

3. **About Page** (`/about`)
   - Company story
   - Team members
   - Values and mission

## 🔧 Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm run start

# Lint code
npm run lint
```

## 📊 Performance Optimization

- Images: Use Next.js `Image` component
- Fonts: Optimized with `next/font`
- Code splitting: Automatic with Next.js
- Lazy loading: Components load on demand
- CSS: Tailwind CSS with PurgeCSS

## 🎯 SEO Setup

Each page includes:
- Unique title tags
- Meta descriptions
- Open Graph tags
- Semantic HTML

Add Google Analytics:
1. Get tracking ID from Google Analytics
2. Create `src/app/analytics.tsx`
3. Add to layout.tsx

## 📞 Support

For questions or issues:
- Email: studio.pixelnest@gmail.com
- WhatsApp: +91 8791724170

## 📄 License

This project is proprietary and confidential.

## 🙏 Acknowledgments

- Next.js 14
- Tailwind CSS
- Framer Motion
- Heroicons

---

Built with ❤️ by PixelNest Studio
