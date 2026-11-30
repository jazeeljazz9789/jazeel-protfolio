# Mohamed Jazeel - Portfolio

A futuristic, high-performance personal portfolio website for Mohamed Jazeel, Full Stack Developer.

---

## 🚀 How to Deploy to Vercel (Free & Instant)

You have two very easy ways to deploy this to Vercel:

### Method 1: Deploy via GitHub (Recommended)
1. **Create a GitHub repository:**
   - Go to [github.com/new](https://github.com/new) and create a new repository (e.g., `portfolio`).
2. **Push your code to GitHub:**
   Open PowerShell in this folder and run:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```
3. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com) and log in.
   - Click **"Add New..."** -> **"Project"**.
   - Select your `portfolio` GitHub repository.
   - Leave all build settings at default and click **"Deploy"**.
   - Your website is now live on a free `.vercel.app` domain (e.g., `mohamed-jazeel.vercel.app`)!

---

### Method 2: Deploy via Vercel CLI (Direct from Terminal)
1. In PowerShell, install and run Vercel:
   ```bash
   npm i -g vercel
   vercel
   ```
2. Follow the prompts:
   - Log in / authenticate with your account.
   - Confirm project settings (press Enter for defaults).
3. To deploy to production:
   ```bash
   vercel --prod
   ```

---

## 📬 Contact Form & Email Setup (`jazeeljazz9789@gmail.com`)

The contact section is pre-configured with a dual-layer delivery system:
1. **Vercel Serverless Function (`/api/contact.js`)**: Runs on the backend when deployed to Vercel, bypassing browser ad-blockers and CORS issues.
2. **FormSubmit Client Fallback**: Direct delivery to `jazeeljazz9789@gmail.com`.

### ⚠️ IMPORTANT: One-Time Email Activation (First Message Only)
For spam prevention, the free FormSubmit service requires a **one-time activation** the very first time a message is sent:
1. Deploy your site to Vercel.
2. Visit your live portfolio and submit a test message in the contact section.
3. Check your Gmail inbox at **`jazeeljazz9789@gmail.com`** (check Spam/Promotions if not in Inbox).
4. Look for an email from **FormSubmit** with the subject:
   > *"Action Required: Confirm your email address to activate your form submission"*
5. Click the green **"Activate Form"** button in that email.
6. **Done!** From that moment on, every message sent by any visitor on your portfolio goes **directly into your Gmail inbox**, with the visitor's email set as `Reply-To`.

---

## 🛠 Local Preview
To test locally before deploying:
- You can run:
  ```bash
  npx serve .
  ```
  and open `http://localhost:3000` in your browser.
