# Vercel Deployment Guide - 10xTutor

## 🚀 Quick Deployment (3 Minutes)

### Method 1: Using Vercel CLI (Fastest)

#### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2: Login to Vercel
```bash
vercel login
```
Yeh aapka browser open karega - login kar lein (GitHub/GitLab/Email se)

#### Step 3: Deploy!
```bash
vercel
```

Yeh questions puchega:
- **Set up and deploy?** → Press **Y** (Yes)
- **Which scope?** → Select your account
- **Link to existing project?** → Press **N** (No)
- **Project name?** → Press Enter (default: 10x-tutor)
- **Directory?** → Press Enter (current directory)
- **Override settings?** → Press **N** (No)

**Done!** 🎉 Vercel automatically detect karega React app aur deploy kar dega.

#### Step 4: Production Deploy
```bash
vercel --prod
```

Aapko milega live URL jaise: `https://10x-tutor.vercel.app`

---

### Method 2: Using Vercel Dashboard (No CLI)

#### Step 1: GitHub pe push karein

Pehle Git initialize karein:
```bash
git init
git add .
git commit -m "Initial commit - 10xTutor"
```

GitHub pe new repository banayein aur push karein:
```bash
git remote add origin https://github.com/YOUR_USERNAME/10x-tutor.git
git branch -M main
git push -u origin main
```

#### Step 2: Vercel Dashboard

1. **Visit**: https://vercel.com/new
2. **Login** with GitHub
3. **Import** your repository
4. **Framework Preset**: Vite (auto-detected)
5. **Root Directory**: ./
6. **Build Command**: `npm run build`
7. **Output Directory**: `dist`
8. Click **Deploy**

**Done!** ✅

---

### Method 3: Drag & Drop (Easiest)

#### Step 1: Build locally
```bash
npm install
npm run build
```

Yeh `dist` folder create karega.

#### Step 2: Upload
1. Visit: https://vercel.com/new
2. Login
3. Drag & drop the **dist** folder
4. Deploy!

---

## 🔧 Troubleshooting

### Issue: "Command failed: npm run build"
**Solution:**
```bash
# Local pe pehle test karein
npm install
npm run build

# Agar error aaye toh dependencies check karein
npm install --legacy-peer-deps
```

### Issue: "404 on refresh"
**Solution:**
Already fixed! `vercel.json` mein rewrites add kar di hain.

### Issue: "Build exceeds size limit"
**Solution:**
Vercel free tier: 100MB limit hai. Humara app chhota hai, problem nahi hona chahiye.

---

## 📊 After Deployment

### Your Live URLs:
- **Preview**: `https://10x-tutor-<random>.vercel.app`
- **Production**: `https://10x-tutor.vercel.app`

### Share with Judges:
```
🎓 10xTutor - AI-Powered Adaptive Learning Platform
🔗 Live Demo: https://10x-tutor.vercel.app
📱 Mobile-friendly ✅
🚀 Deployed on Vercel
```

### Custom Domain (Optional):
Vercel dashboard → Project Settings → Domains → Add your domain

---

## 🔄 Future Updates

Har baar update karne ke liye:

**CLI Method:**
```bash
git add .
git commit -m "Updated features"
vercel --prod
```

**GitHub Method:**
Just push to main branch - auto deploy hoga!
```bash
git push origin main
```

---

## ✅ Deployment Checklist

- [ ] `npm install` successful locally
- [ ] `npm run build` works without errors
- [ ] `vercel.json` config file exists
- [ ] Environment variables set (if needed)
- [ ] Deployed to Vercel
- [ ] Tested live URL
- [ ] Shared link with judges

---

## 🎯 Performance Optimization (Already Done!)

✅ Vite for fast builds
✅ Code splitting enabled
✅ Lazy loading routes
✅ Optimized images
✅ Tailwind CSS purging

**Expected Load Time:** < 2 seconds ⚡

---

**Need help?** Check Vercel docs: https://vercel.com/docs

**Ready to deploy!** 🚀
