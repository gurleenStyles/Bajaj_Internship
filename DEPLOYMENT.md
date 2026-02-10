# Deployment Guide

## Prerequisites
- GitHub account
- Deployment platform account (Vercel/Railway/Render)
- Google Gemini API key

## Step 1: Prepare GitHub Repository

1. **Initialize Git:**
```bash
git init
git add .
git commit -m "Initial commit: Bajaj REST API"
```

2. **Create GitHub Repository:**
   - Go to https://github.com/new
   - Create a public repository named `bajaj-api`
   - Do NOT initialize with README (we already have one)

3. **Push to GitHub:**
```bash
git remote add origin https://github.com/YOUR_USERNAME/bajaj-api.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy to Vercel (Recommended)

### Setup
1. Visit https://vercel.com
2. Sign in with GitHub
3. Click "Add New..." → "Project"
4. Import your `bajaj-api` repository

### Configuration
1. **Framework Preset:** Other
2. **Build Command:** Leave empty
3. **Output Directory:** Leave empty
4. **Install Command:** `npm install`

### Environment Variables
Add these in Project Settings → Environment Variables:
```
OFFICIAL_EMAIL=your.email@chitkara.edu.in
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=production
```

### Deploy
1. Click "Deploy"
2. Wait for deployment to complete
3. Copy your public URL: `https://your-project.vercel.app`

### Testing
```bash
curl https://your-project.vercel.app/health
curl -X POST https://your-project.vercel.app/bfhl -H "Content-Type: application/json" -d "{\"fibonacci\": 7}"
```

## Step 3: Deploy to Railway

### Setup
1. Visit https://railway.app
2. Sign in with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose your `bajaj-api` repository

### Configuration
Railway auto-detects Node.js. Verify settings:
- **Start Command:** `npm start`
- **Build Command:** `npm install`

### Environment Variables
Add in Variables tab:
```
OFFICIAL_EMAIL=your.email@chitkara.edu.in
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=production
```

### Deploy
1. Railway deploys automatically
2. Go to Settings → Generate Domain
3. Copy your public URL: `https://your-project.railway.app`

## Step 4: Deploy to Render

### Setup
1. Visit https://render.com
2. Sign in with GitHub
3. Click "New +" → "Web Service"
4. Connect your `bajaj-api` repository

### Configuration
- **Name:** bajaj-api
- **Environment:** Node
- **Build Command:** `npm install`
- **Start Command:** `npm start`
- **Instance Type:** Free

### Environment Variables
Add in Environment tab:
```
OFFICIAL_EMAIL=your.email@chitkara.edu.in
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=production
```

### Deploy
1. Click "Create Web Service"
2. Wait for deployment (first deploy takes 5-10 minutes)
3. Copy your public URL: `https://your-project.onrender.com`

## Step 5: Testing Deployed API

### Health Check
```bash
curl https://your-deployed-url.com/health
```

### Test All Endpoints
```bash
# Fibonacci
curl -X POST https://your-deployed-url.com/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 7}'

# Prime
curl -X POST https://your-deployed-url.com/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [2,4,7,9,11]}'

# LCM
curl -X POST https://your-deployed-url.com/bfhl \
  -H "Content-Type: application/json" \
  -d '{"lcm": [12,18,24]}'

# HCF
curl -X POST https://your-deployed-url.com/bfhl \
  -H "Content-Type: application/json" \
  -d '{"hcf": [24,36,60]}'

# AI
curl -X POST https://your-deployed-url.com/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital city of Maharashtra?"}'
```

## Alternative: ngrok (Temporary Testing)

**Note:** ngrok URLs expire when your local server stops.

1. **Install ngrok:** Download from https://ngrok.com
2. **Start your local server:** `npm start`
3. **Expose with ngrok:** `ngrok http 3000`
4. **Copy the HTTPS URL:** `https://xxxx-xx-xx-xx.ngrok.io`

**Limitations:**
- URL expires when tunnel closes
- Requires local server to be running
- Free tier has request limits
- Not suitable for production

## Troubleshooting

### Build Failures
- Verify `package.json` is in root directory
- Check Node.js version compatibility
- Review build logs for missing dependencies

### API Errors
- Verify environment variables are set correctly
- Check GEMINI_API_KEY is valid
- Review application logs in platform dashboard

### Port Issues
Most platforms automatically set PORT environment variable. Our app uses:
```javascript
const PORT = process.env.PORT || 3000;
```

### Timeout Issues
- Vercel: 10s limit on free tier
- Railway: 5-minute timeout
- Render: 30s for incoming requests

## Monitoring

### Vercel
- Dashboard → Your Project → Deployments
- View logs: Click on deployment → Function Logs

### Railway
- Project → Deployments → View Logs
- Real-time log streaming available

### Render
- Dashboard → Your Service → Logs
- View metrics and performance

## Custom Domain (Optional)

All platforms support custom domains:
1. Purchase domain from any registrar
2. Add domain in platform settings
3. Update DNS records as instructed
4. Wait for SSL certificate provisioning (automatic)

## Final Checklist

- [ ] Code pushed to public GitHub repository
- [ ] Environment variables configured
- [ ] API deployed and accessible
- [ ] Health endpoint responding
- [ ] All BFHL operations tested
- [ ] Error handling verified
- [ ] API URL documented
- [ ] Repository URL shared
