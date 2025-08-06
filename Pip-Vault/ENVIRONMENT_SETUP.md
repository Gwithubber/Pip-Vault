# Environment Variables Setup Guide

## 🚨 Quick Fix for "process is not defined" Error

The error occurs because environment variables aren't configured yet. Here's how to fix it:

## For Development (Local Testing)

### 1. Create `.env` file in your project root:
```bash
# .env (in project root directory)
VITE_SUPABASE_PROJECT_ID=your-project-id-here
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 2. Get your Supabase credentials:
1. Go to [supabase.com](https://supabase.com)
2. Create new project (or open existing)
3. Go to **Settings → API**
4. Copy these values:
   - **Project URL**: `https://abcdefghijklmnop.supabase.co`
   - **Project ID**: `abcdefghijklmnop` (extract from URL)
   - **Anon/Public Key**: `eyJ0eXAiOiJKV1Q...` (starts with "eyJ")

### 3. Update your `.env` file:
```bash
VITE_SUPABASE_PROJECT_ID=abcdefghijklmnop
VITE_SUPABASE_ANON_KEY=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.your-actual-key-here
```

### 4. Restart your development server:
```bash
npm run dev
# or
yarn dev
```

## For Production (Hosting Platforms)

### Vercel:
1. Go to your project dashboard
2. **Settings → Environment Variables**
3. Add:
   - `VITE_SUPABASE_PROJECT_ID` = `your-project-id`
   - `VITE_SUPABASE_ANON_KEY` = `your-anon-key`
4. Redeploy

### Netlify:
1. Go to **Site Settings → Environment Variables**
2. Add the same variables as above
3. Redeploy

### Other Platforms:
- Add the same `VITE_SUPABASE_PROJECT_ID` and `VITE_SUPABASE_ANON_KEY` variables
- Make sure they start with `VITE_` prefix (required for Vite)

## ✅ Verification

After setup, you should see in browser console:
```
🔧 Supabase Configuration Status: {
  projectId: "abcdefgh...",
  hasAnonKey: true,
  isConfigured: true,
  environment: "development"
}
```

## 🔧 Troubleshooting

### Still getting "process is not defined"?
- ✅ Restart development server after adding `.env`
- ✅ Check `.env` file is in project root (same level as `package.json`)
- ✅ Variable names start with `VITE_`
- ✅ No spaces around `=` in `.env` file
- ✅ Clear browser cache

### Environment variables not working?
- ✅ Check variable names are exact: `VITE_SUPABASE_PROJECT_ID`
- ✅ Check file is named exactly `.env` (not `.env.txt`)
- ✅ Check `.env` file is not in `.gitignore` for local development
- ✅ For production, check hosting platform environment variables

### Admin login still failing?
- ✅ First configure environment variables
- ✅ Use exact credentials: `mosadaboss24@gmail.com` / `20080827@Mosa`
- ✅ Check browser console for specific error messages
- ✅ Try clearing browser cache and cookies

## 🚀 Quick Test

Once configured, test by:
1. Open your app
2. Click "Sign In"
3. Should see proper login form (not setup warning)
4. Try admin login to verify database connection

**Total setup time: 2-3 minutes**