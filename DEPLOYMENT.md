# Kunal Khyade Portfolio — Complete Production Deployment Guide

This guide provides step-by-step, zero-ambiguity instructions to deploy the complete full-stack portfolio online so anyone, including recruiters and hiring managers, can access your live website 24/7.

---

## Architecture Summary for Production

| Component | Platform | Free Tier Available? | Purpose |
| :--- | :--- | :--- | :--- |
| **Frontend SPA** | [Vercel](https://vercel.com/) | Yes (Hobby Plan) | Instant global edge CDN, fast load times |
| **Backend REST API** | [Render](https://render.com/) or [Railway](https://railway.app/) | Yes | Express.js API, token verification, rate limiting |
| **Database** | [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) | Yes (M0 Cluster) | 512MB free cloud database for all portfolio content |
| **Media / PDF CDN** | [Cloudinary](https://cloudinary.com/) | Yes (25 credits) | Image transformations and secure resume PDF delivery |

---

## Step 1: Push Code to GitHub

Open a terminal or command prompt in your project root (`c:\Users\kunal khyade\kunal portfolio`):

```bash
# 1. Initialize git if not already done
git init

# 2. Add all files
git add .

# 3. Create initial commit
git commit -m "feat: complete MERN developer portfolio for Kunal Khyade"

# 4. Create repository on GitHub (named kunal-portfolio) and push
git remote add origin https://github.com/kunalkhyade-create/kunal-portfolio.git
git branch -M main
git push -u origin main
```

---

## Step 2: Set Up MongoDB Atlas (Database)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and sign in or create an account.
2. Click **Create a Deployment** -> Select **M0 (Free)**.
3. Choose the region closest to India (e.g., `aws / ap-south-1 Mumbai`).
4. In **Database Access**: Create a database user (e.g., username `kunal_admin`, generate a strong password and save it).
5. In **Network Access**: Click **Add IP Address** -> Select **Allow Access from Anywhere** (`0.0.0.0/0`) so Render and Vercel can connect.
6. Click **Database** -> **Connect** -> **Drivers** (Node.js).
7. Copy your connection string:
   ```
   mongodb+srv://kunal_admin:<password>@cluster0.xxxxx.mongodb.net/kunal_portfolio?retryWrites=true&w=majority
   ```
   *(Replace `<password>` with your database user password).*

---

## Step 3: Deploy Backend on Render

1. Go to [Render Dashboard](https://dashboard.render.com/) and sign in with GitHub.
2. Click **New +** -> **Web Service**.
3. Select your `kunal-portfolio` repository.
4. Configure the service settings:
   - **Name:** `kunal-portfolio-backend`
   - **Region:** Singapore or Oregon
   - **Branch:** `main`
   - **Root Directory:** `server`
   - **Runtime:** `Node`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
5. Click **Advanced** -> **Add Environment Variable** and add:
   ```env
   NODE_ENV=production
   PORT=10000
   MONGODB_URI=mongodb+srv://kunal_admin:<password>@cluster0.xxxxx.mongodb.net/kunal_portfolio?retryWrites=true&w=majority
   JWT_SECRET=generate_a_random_32_character_string_here
   JWT_EXPIRES_IN=7d
   ADMIN_EMAIL=kunalkhyade@gmail.com
   ADMIN_PHONE=+919876543210
   CLIENT_URL=https://kunal-portfolio.vercel.app
   ```
   *(Optional for Cloudinary & Google: add `CLOUDINARY_*` and `GOOGLE_CLIENT_ID` when ready).*
6. Click **Create Web Service**.
7. Render will build and deploy your backend. Once deployed, copy your backend URL:
   ```
   https://kunal-portfolio-backend.onrender.com
   ```

---

## Step 4: Deploy Frontend on Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard) and sign in with GitHub.
2. Click **Add New...** -> **Project**.
3. Import your `kunal-portfolio` repository.
4. In the configuration screen:
   - **Framework Preset:** `Vite`
   - **Root Directory:** Click Edit and select `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. In **Environment Variables**, add:
   ```env
   VITE_API_URL=https://kunal-portfolio-backend.onrender.com/api
   ```
6. Click **Deploy**.
7. In approximately 45 seconds, Vercel will provide your live URL:
   ```
   https://kunal-portfolio.vercel.app
   ```

---

## Step 5: Update CORS in Backend (Final Touch)

1. In Render Dashboard -> `kunal-portfolio-backend` -> **Environment**:
2. Update `CLIENT_URL` to your exact Vercel URL (e.g. `https://kunal-portfolio.vercel.app`).
3. Click **Save Changes** (Render will auto-redeploy in 15 seconds).

---

## Step 6: Seed Production Database & Elevate Admin

Once the backend is live on Render:
1. In Render Dashboard, click your web service -> **Shell** (Terminal tab).
2. Run the seed command to populate your Atlas database with all authentic projects, skills, education, and credentials:
   ```bash
   npm run seed
   ```
3. To elevate your admin account:
   ```bash
   npm run seed:admin -- kunalkhyade@gmail.com +919876543210
   ```

---

## Verification Checklist

- [ ] Public site loads at `https://kunal-portfolio.vercel.app`.
- [ ] 3D WebGL element renders smoothly in Hero section.
- [ ] "View My Projects" scrolls to `#projects` with all 5 verified projects.
- [ ] "Download Resume" serves the active resume.
- [ ] Contact form sends message and returns success toast.
- [ ] Admin logs in at `/login` and accesses `/admin` CMS dashboard.
- [ ] Real database stats appear on `/admin` overview.
