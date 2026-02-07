# PixelNest Studio - Complete Setup & Deployment Guide

## 🎯 Quick Start (5 Minutes)

### Step 1: Install Dependencies
```bash
cd pixelnest-studio
npm install
```

### Step 2: Run Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to `http://localhost:3000`

**That's it! Your site is running locally.** 🎉

---

## 📦 What You Have

This complete website includes:

✅ **Homepage** with all sections:
- Hero section with CTA
- Services overview
- Portfolio preview
- Process timeline
- Testimonials
- Final CTA section

✅ **Contact Page** with:
- Contact form with validation
- Contact information
- WhatsApp integration

✅ **Layout Components**:
- Responsive header/navigation
- Footer with links
- Floating WhatsApp button

✅ **Animations & Interactions**:
- Framer Motion animations
- Hover effects
- Smooth scrolling

✅ **Fully Responsive**:
- Mobile-first design
- Tablet optimized
- Desktop layouts

---

## 🎨 Customization Guide

### Update Contact Information

**1. WhatsApp Button** (`src/components/layout/WhatsAppButton.tsx`)
```typescript
const whatsappNumber = '918791724170' // Change this
```

**2. Contact Page** (`src/app/contact/page.tsx`)
```typescript
// Update phone, email, location
<a href="tel:+918791724170">+91 8791724170</a>
<a href="mailto:studio.pixelnest@gmail.com">studio.pixelnest@gmail.com</a>
```

**3. Footer** (`src/components/layout/Footer.tsx`)
```typescript
// Update all contact links
```

### Change Colors

**Edit `tailwind.config.js`:**
```javascript
colors: {
  primary: {
    500: '#YOUR_COLOR',  // Main brand color
  },
  violet: {
    500: '#YOUR_COLOR',  // Accent color
  },
}
```

### Update Content

**Homepage sections** are in `src/components/home/`:
- `Hero.tsx` - Main headline and hero
- `Services.tsx` - Service cards
- `Portfolio.tsx` - Project previews
- `Process.tsx` - Process steps
- `Testimonials.tsx` - Client testimonials
- `CTA.tsx` - Final call-to-action

**Edit text directly in these files.**

### Add Your Logo

1. Save your logo as SVG
2. Replace the placeholder in `Header.tsx`:
```typescript
// Replace this section:
<div className="w-10 h-10 bg-gradient-primary rounded-lg">
  <span className="text-white font-bold">P</span>
</div>

// With your logo:
<Image src="/logo.svg" alt="PixelNest Studio" width={40} height={40} />
```

---

## 📄 Adding New Pages

### Create Services Page

**1. Create file:** `src/app/services/page.tsx`
```typescript
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Services - PixelNest Studio',
  description: 'UI/UX Design, Web Development, and Branding services',
}

export default function ServicesPage() {
  return (
    <main className="min-h-screen pt-24">
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-bold mb-6">
            Our <span className="text-gradient">Services</span>
          </h1>
          {/* Add your content here */}
        </div>
      </section>
    </main>
  )
}
```

**2. Link already works** - Navigation links in Header.tsx already point to `/services`

### Create Portfolio Page

Same process as above:
1. Create `src/app/portfolio/page.tsx`
2. Add your content
3. Links already configured

### Create About Page

Same process:
1. Create `src/app/about/page.tsx`
2. Add team info, company story
3. Links already configured

---

## 📧 Setting Up Contact Form Emails

### Option 1: Resend (Recommended - Free tier available)

**1. Sign up at** [resend.com](https://resend.com)

**2. Get API key** from dashboard

**3. Install Resend:**
```bash
npm install resend
```

**4. Create `.env.local`:**
```
RESEND_API_KEY=re_xxxxxxxxxxxxx
```

**5. Update** `src/app/api/contact/route.ts` (code is already there, just uncomment)

**6. Verify your domain** in Resend dashboard

### Option 2: SendGrid

**1. Sign up** at [sendgrid.com](https://sendgrid.com)

**2. Get API key**

**3. Install:**
```bash
npm install @sendgrid/mail
```

**4. Add to `.env.local`:**
```
SENDGRID_API_KEY=SG.xxxxxxxxxxxxx
```

**5. Update API route** with SendGrid code

### Option 3: Simple Email Forwarding

Use a service like FormSubmit:
1. Change form action to: `https://formsubmit.co/studio.pixelnest@gmail.com`
2. No code needed
3. Free and instant

---

## 🚀 Deployment to Vercel (Production)

### Prerequisites
- GitHub account
- Vercel account (free)

### Step-by-Step Deployment

**1. Initialize Git Repository**
```bash
cd pixelnest-studio
git init
git add .
git commit -m "Initial commit - PixelNest Studio website"
```

**2. Create GitHub Repository**
- Go to github.com
- Click "New Repository"
- Name it "pixelnest-studio"
- Don't initialize with README
- Copy the repository URL

**3. Push to GitHub**
```bash
git remote add origin https://github.com/YOUR_USERNAME/pixelnest-studio.git
git branch -M main
git push -u origin main
```

**4. Deploy to Vercel**
- Go to [vercel.com](https://vercel.com)
- Sign up/Login with GitHub
- Click "Add New Project"
- Select your "pixelnest-studio" repository
- Click "Deploy"
- Wait 2-3 minutes

**Your site is live!** 🎉

You'll get a URL like: `pixelnest-studio.vercel.app`

### Add Custom Domain

**1. Buy Domain** (Namecheap, GoDaddy, etc.)
   - Recommended: `pixelneststudio.com`

**2. In Vercel Dashboard:**
   - Go to your project
   - Click "Settings" → "Domains"
   - Add your domain: `pixelneststudio.com`

**3. Update DNS Records:**

Vercel will show you DNS records to add. Go to your domain registrar and add:

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**4. Wait 24-48 hours** for DNS to propagate

**5. SSL Certificate** - Automatic! Vercel provisions SSL for free

### Environment Variables in Vercel

**1. Go to:** Project Settings → Environment Variables

**2. Add your variables:**
```
RESEND_API_KEY = your_key_here
NEXT_PUBLIC_GA_ID = G-XXXXXXXXXX
```

**3. Redeploy** - Variables will be available

---

## 📊 Add Google Analytics

**1. Create GA4 Property**
- Go to [analytics.google.com](https://analytics.google.com)
- Create account → Create property
- Get Measurement ID (G-XXXXXXXXXX)

**2. Create** `src/app/analytics.tsx`:
```typescript
'use client'
import Script from 'next/script'

export default function Analytics() {
  return (
    <>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-XXXXXXXXXX');
        `}
      </Script>
    </>
  )
}
```

**3. Add to** `src/app/layout.tsx`:
```typescript
import Analytics from './analytics'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
```

---

## 🎨 Adding Images

### Portfolio Images

**1. Add images to** `public/images/portfolio/`
```
public/
  images/
    portfolio/
      masalastreet.jpg
      cloudmetrics.jpg
      fitfusion.jpg
```

**2. Update Portfolio component:**
```typescript
import Image from 'next/image'

<Image
  src="/images/portfolio/masalastreet.jpg"
  alt="MasalaStreet Project"
  width={800}
  height={600}
  className="rounded-lg"
/>
```

### Optimize Images

Use [TinyPNG](https://tinypng.com) or [Squoosh](https://squoosh.app) to compress images before uploading.

---

## 🔒 Security Best Practices

**1. Never commit `.env.local`** (already in .gitignore)

**2. Use environment variables** for sensitive data

**3. Enable CORS** only for your domain:
```typescript
// In API routes
const allowedOrigins = ['https://pixelneststudio.com']
```

**4. Add rate limiting** to prevent spam (use Vercel's built-in protection)

---

## 📱 Testing Checklist

Before going live:

- [ ] Test on Chrome, Safari, Firefox
- [ ] Test on mobile devices
- [ ] Test contact form submission
- [ ] Test WhatsApp button
- [ ] Check all links work
- [ ] Verify contact information is correct
- [ ] Test on slow internet (3G)
- [ ] Run Lighthouse audit (aim for 90+)
- [ ] Check SEO with Google Search Console
- [ ] Verify SSL certificate works

---

## 🐛 Common Issues & Solutions

### Issue: "Module not found"
**Solution:**
```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Issue: "Port 3000 already in use"
**Solution:**
```bash
# Kill the process
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### Issue: Contact form not working
**Solution:**
1. Check browser console for errors
2. Verify API route exists: `/api/contact/route.ts`
3. Test with simple console.log first
4. Check network tab in DevTools

### Issue: Build fails on Vercel
**Solution:**
1. Check build locally: `npm run build`
2. Fix any TypeScript errors
3. Verify all imports are correct
4. Check Vercel deployment logs

---

## 📈 Performance Optimization

### Already Implemented:
✅ Next.js Image optimization
✅ Font optimization
✅ Code splitting
✅ Lazy loading
✅ Minification

### Additional Optimizations:

**1. Compress Images:**
```bash
npm install sharp
# Images auto-optimized by Next.js
```

**2. Enable Caching:**
```javascript
// next.config.js
module.exports = {
  images: {
    formats: ['image/webp', 'image/avif'],
  },
}
```

**3. Use CDN** (Vercel provides this automatically)

---

## 🎯 Next Steps

1. **Customize content** - Update all text to match your brand
2. **Add images** - Replace placeholders with real images
3. **Create remaining pages** - Services, Portfolio, About
4. **Setup email** - Configure contact form emails
5. **Deploy** - Push to Vercel
6. **Add domain** - Connect custom domain
7. **Add analytics** - Setup Google Analytics
8. **Launch!** - Share on social media

---

## 💡 Pro Tips

1. **Make small commits** - Easier to debug
2. **Test locally first** - Before pushing to production
3. **Use branches** - For major changes
4. **Keep dependencies updated** - `npm outdated`
5. **Monitor analytics** - Track what works
6. **Backup regularly** - Keep code safe
7. **Ask for feedback** - From real users

---

## 📞 Need Help?

If you get stuck:

1. Check the README.md
2. Look at Next.js docs: [nextjs.org/docs](https://nextjs.org/docs)
3. Search on Stack Overflow
4. Check GitHub issues in Next.js repo

---

## 🎉 You're Ready!

You now have everything you need to:
- Customize the website
- Add your content
- Deploy to production
- Start getting clients

**Good luck with PixelNest Studio!** 🚀

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
