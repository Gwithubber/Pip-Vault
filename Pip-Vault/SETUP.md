# Pip-Vault Setup Instructions

## 🚀 Quick Deployment Guide

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a free account
2. Click "New Project" and name it (e.g., "pip-vault")
3. Wait 2-3 minutes for project creation
4. Go to **Settings → API** in your dashboard
5. Copy these values:
   - **Project URL**: `https://[your-project-id].supabase.co`
   - **Anon/Public Key**: `eyJ0eXAiOiJKV1Q...` (starts with "eyJ")

### 2. Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and import your repository
3. In **Environment Variables**, add:
   ```
   VITE_SUPABASE_PROJECT_ID=your-project-id-here
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```
4. Deploy!

### 3. Deploy to Netlify (Alternative)
1. Go to [netlify.com](https://netlify.com)
2. Drag & drop your build folder OR connect to Git
3. In **Site Settings → Environment Variables**, add:
   ```
   VITE_SUPABASE_PROJECT_ID=your-project-id-here
   VITE_SUPABASE_ANON_KEY=your-anon-key-here
   ```
4. Deploy!

### 4. Admin Access
Once deployed:
1. Visit your website
2. Click "Sign In"
3. Use admin credentials:
   - Email: `mosadaboss24@gmail.com`
   - Password: `20080827@Mosa`
4. System automatically creates admin account and logs you in

## 🔧 Environment Variables

Your hosting platform needs these environment variables:

### For Vercel/Netlify:
```bash
VITE_SUPABASE_PROJECT_ID=abcdefghijklmnop
VITE_SUPABASE_ANON_KEY=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9...
```

### Extract Project ID:
From URL: `https://abcdefghijklmnop.supabase.co`
Project ID: `abcdefghijklmnop`

## 🗄️ Database Setup
- ✅ **Automatic**: Database tables are created automatically
- ✅ **No SQL needed**: Uses built-in KV store system
- ✅ **Admin account**: Created automatically on first login

## 🔐 Admin Features
Once logged in as admin, you can:
- ✅ Upload indicators and EAs
- ✅ Manage user subscriptions
- ✅ View analytics and user data
- ✅ Configure platform settings

## 🌐 Domain Setup (Optional)
1. In Vercel/Netlify, go to **Domain Settings**
2. Add your custom domain
3. Update DNS records as instructed
4. SSL certificate is automatic

## 🛠️ Troubleshooting

### "Failed to Fetch" Error
- ✅ Check environment variables are set
- ✅ Verify Supabase project is active
- ✅ Ensure keys are correct (no extra spaces)

### Admin Login Issues
- ✅ Use exact credentials: `mosadaboss24@gmail.com` / `20080827@Mosa`
- ✅ Clear browser cache and try again
- ✅ Check browser console for errors

### Deployment Issues
- ✅ Ensure all files are pushed to GitHub
- ✅ Check build logs for errors
- ✅ Verify environment variables are set

## 📞 Support
If you need help:
1. Check browser console for error messages
2. Verify Supabase credentials are correct
3. Ensure hosting platform environment variables are set
4. Try clearing cache and hard refresh

## 📋 Deployment Checklist
- [ ] Supabase project created
- [ ] Environment variables configured
- [ ] Code deployed to hosting platform
- [ ] Website loads without errors
- [ ] Admin login works
- [ ] Database operations functional

**Total setup time: ~5-10 minutes**