# 🚀 Book Swipe App - Deployment Guide

## 📋 **Prerequisites**

1. **Supabase Account** (Free)
2. **GitHub Account** (Free)
3. **Vercel/Netlify Account** (Free)

## 🗄️ **Step 1: Set Up Supabase**

### 1.1 Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up with GitHub
4. Click "New Project"
5. Choose organization and enter project details:
   - **Name**: `book-swipe-app`
   - **Database Password**: (generate strong password)
   - **Region**: Choose closest to your users

### 1.2 Set Up Database
1. Go to **SQL Editor** in your Supabase dashboard
2. Copy and paste the contents of `supabase-schema.sql`
3. Click **Run** to create tables and policies

### 1.3 Upload Book Cover Images
1. Go to **Storage** in your Supabase dashboard
2. Create a new bucket called `book-covers`
3. Set it to **Public**
4. Upload all your book cover images from `book_covers_09172025/` folder

### 1.4 Get API Keys
1. Go to **Settings** → **API**
2. Copy your:
   - **Project URL**
   - **anon public key**

## 🔧 **Step 2: Configure App**

### 2.1 Update Supabase Configuration
1. Open `js/supabase-config.js`
2. Replace the placeholder values:
   ```javascript
   const SUPABASE_URL = 'YOUR_SUPABASE_URL_HERE';
   const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY_HERE';
   ```

### 2.2 Test Locally
1. Open `index-supabase.html` in your browser
2. Test login and swiping functionality
3. Check Supabase dashboard to see data being saved

## 🌐 **Step 3: Deploy to Vercel (Recommended)**

### 3.1 Prepare for Deployment
1. Create a new repository on GitHub
2. Upload all files to the repository
3. Make sure `index-supabase.html` is the main file

### 3.2 Deploy with Vercel
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect the configuration
6. Click "Deploy"

### 3.3 Custom Domain (Optional)
1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain

## 🌐 **Alternative: Deploy to Netlify**

### 3.1 Deploy with Netlify
1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "New site from Git"
4. Choose your repository
5. Netlify will auto-detect the configuration
6. Click "Deploy site"

## 📱 **Step 4: Test Deployment**

### 4.1 Test All Features
- [ ] Login with different users
- [ ] Swipe through books
- [ ] Test backtrack functionality
- [ ] View history and edit swipes
- [ ] Test on mobile devices

### 4.2 Verify Data Storage
- [ ] Check Supabase dashboard for user data
- [ ] Verify images are loading from Supabase Storage
- [ ] Test with multiple users

## 🔒 **Step 5: Security & Performance**

### 5.1 Supabase Security
- Review Row Level Security policies
- Consider adding authentication if needed
- Monitor API usage in Supabase dashboard

### 5.2 Performance Optimization
- Images are served from Supabase CDN
- Database queries are optimized with indexes
- Static site loads quickly from global CDN

## 📊 **Step 6: Analytics & Monitoring**

### 6.1 Supabase Analytics
- Monitor database usage
- Track API calls
- View user activity

### 6.2 Vercel/Netlify Analytics
- Monitor site performance
- Track user visits
- Monitor error rates

## 🛠️ **Troubleshooting**

### Common Issues:

**Images not loading:**
- Check Supabase Storage bucket is public
- Verify image URLs in browser network tab
- Ensure images are uploaded to correct bucket

**Database errors:**
- Check Supabase API keys are correct
- Verify database schema is created
- Check browser console for errors

**Deployment issues:**
- Ensure all files are in repository
- Check build logs in Vercel/Netlify
- Verify configuration files are correct

## 📈 **Scaling & Future Enhancements**

### Free Tier Limits:
- **Supabase**: 500MB database, 1GB storage, 50,000 monthly active users
- **Vercel**: 100GB bandwidth, unlimited static sites
- **Netlify**: 100GB bandwidth, 300 build minutes

### Upgrade Options:
- Supabase Pro: $25/month for more storage and features
- Vercel Pro: $20/month for more bandwidth and features
- Netlify Pro: $19/month for more bandwidth and features

## 🎉 **You're Done!**

Your Book Swipe App is now:
- ✅ **Live on the internet**
- ✅ **Using Supabase for data storage**
- ✅ **Scalable and maintainable**
- ✅ **Mobile-friendly**
- ✅ **Free to host**

**Share your app URL with friends and family!** 🚀

---

## 📞 **Support**

If you encounter any issues:
1. Check the troubleshooting section above
2. Review Supabase documentation
3. Check Vercel/Netlify deployment logs
4. Open an issue in your GitHub repository
