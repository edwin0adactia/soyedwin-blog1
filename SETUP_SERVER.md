
# Server-Side Meta Tag Injection Setup Guide

## Overview

This guide explains how to set up and run the Express.js server for server-side Open Graph meta tag injection. This ensures that when your articles are shared on social media platforms (WhatsApp, Facebook, Twitter, LinkedIn), they display the correct title, description, and image.

---

## Why Server-Side Meta Tag Injection?

**Problem:** Social media crawlers (Facebook, Twitter, WhatsApp) read the initial HTML sent by the server. They do NOT execute JavaScript or wait for React to render. This means client-side meta tags injected by `react-helmet-async` are invisible to these crawlers.

**Solution:** The Express server intercepts requests to article pages, injects the correct Open Graph meta tags into the HTML **before** sending it to the client. This ensures that:
- Social media crawlers see the correct meta tags
- Articles display properly when shared on WhatsApp, Facebook, Twitter, etc.
- The React app continues to work normally for users

---

## Architecture

### How It Works

1. **User requests an article page:** `https://soyedwin.com/cronicas/tu-seguro-no-subio-te-lo-subieron`
2. **Express server intercepts the request:**
   - Extracts the article slug from the URL
   - Finds the corresponding article in `src/data/articles.js`
   - Generates Open Graph meta tags using the article data
3. **Server injects meta tags into HTML:**
   - Reads the built `index.html` from `dist/`
   - Injects the meta tags into the `<head>` section
   - Sends the modified HTML to the client
4. **Social media crawler reads the HTML:**
   - Sees the correct `og:title`, `og:description`, `og:image`, etc.
   - Displays the article properly when shared

---

## Installation & Setup

### Step 1: Install Dependencies

The required dependencies are already listed in `package.json`:

\`\`\`bash
npm install
\`\`\`

This installs:
- `express` - Web server framework
- `compression` - Gzip compression middleware
- `helmet` - Security headers middleware

### Step 2: Build the Client

Before running the server, you must build the Vite client app:

\`\`\`bash
npm run build
\`\`\`

This creates a `dist/` folder with the production-ready React app.

### Step 3: Start the Server

**Production Mode:**

\`\`\`bash
npm start
\`\`\`

The server will start on port 5000 by default.

**Development Mode (if you want to test server-side rendering locally):**

\`\`\`bash
npm run dev:server
\`\`\`

---

## Environment Variables

Create a `.env.server` file (or add to `.env`) with the following variables:

\`\`\`env
PORT=5000
NODE_ENV=production
BASE_URL=https://soyedwin.com
\`\`\`

- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (production or development)
- `BASE_URL`: Base URL of your website (used for canonical URLs and Open Graph URLs)

---

## Testing Open Graph Tags

### Method 1: Using curl

\`\`\`bash
curl -s http://localhost:5000/cronicas/tu-seguro-no-subio-te-lo-subieron | grep "og:"
\`\`\`

You should see output like:

\`\`\`html
<meta property="og:type" content="article">
<meta property="og:url" content="https://soyedwin.com/cronicas/tu-seguro-no-subio-te-lo-subieron">
<meta property="og:title" content="Tu seguro no subió: te lo subieron (y el culpable no es quien tú crees)">
<meta property="og:description" content="Si este mes el recibo de tu póliza te hizo dudar...">
<meta property="og:image" content="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?...">
\`\`\`

### Method 2: Using Facebook Sharing Debugger

1. Go to [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
2. Enter your article URL: `https://soyedwin.com/cronicas/tu-seguro-no-subio-te-lo-subieron`
3. Click "Debug"
4. Verify that the title, description, and image are correct

### Method 3: Using Twitter Card Validator

1. Go to [Twitter Card Validator](https://cards-dev.twitter.com/validator)
2. Enter your article URL
3. Verify that the card preview shows the correct information

### Method 4: Using WhatsApp

1. Send the article URL to yourself on WhatsApp
2. WhatsApp will generate a preview showing the article title, description, and image
3. Verify that all information is correct

---

## Deployment

### Option 1: Vercel (Recommended)

Vercel does NOT natively support custom Express servers for SSR. However, you can:

1. Deploy the static build (`dist/`) to Vercel
2. Use Vercel Edge Functions for meta tag injection (requires rewriting routes)
3. OR use a different hosting provider that supports Node.js servers

### Option 2: Heroku

1. Create a `Procfile`:

\`\`\`
web: node server.js
\`\`\`

2. Deploy to Heroku:

\`\`\`bash
git push heroku main
\`\`\`

3. Set environment variables:

\`\`\`bash
heroku config:set NODE_ENV=production
heroku config:set BASE_URL=https://your-app.herokuapp.com
\`\`\`

### Option 3: DigitalOcean / AWS / Custom VPS

1. Install Node.js on your server
2. Clone the repository
3. Run \`npm install && npm run build\`
4. Start the server with \`npm start\`
5. Use PM2 or similar for process management

---

## Troubleshooting

### Issue: Meta tags not showing in social media previews

**Possible Causes:**
1. The server is not running
2. The article slug is incorrect
3. The article is missing required metadata (title, description, image)
4. Social media crawler cached the old version

**Solutions:**
1. Verify the server is running: `curl http://localhost:5000/cronicas/[slug]`
2. Check server logs for errors
3. Use Facebook Sharing Debugger to clear the cache and re-scrape

### Issue: Images not loading in Open Graph previews

**Possible Causes:**
1. Image URL is relative instead of absolute
2. Image URL is not accessible (CORS issues)
3. Image is too large or wrong format

**Solutions:**
1. Ensure all image URLs in `src/data/articles.js` are absolute (start with `https://`)
2. Verify images are publicly accessible
3. Use images under 5MB and in JPEG/PNG format

### Issue: Server crashes on startup

**Possible Causes:**
1. `dist/` folder doesn't exist (forgot to build)
2. Port is already in use
3. Missing dependencies

**Solutions:**
1. Run `npm run build` first
2. Change the PORT in `.env.server`
3. Run `npm install` to ensure all dependencies are installed

---

## How Client-Side and Server-Side Meta Tags Work Together

### Server-Side (Primary)
- **When:** Request comes to the server
- **Purpose:** Serve correct meta tags to social media crawlers
- **Implementation:** Express server injects meta tags into `index.html`

### Client-Side (Fallback)
- **When:** User navigates within the app (React Router)
- **Purpose:** Update meta tags dynamically without page reload
- **Implementation:** `DynamicMetaTags.jsx` uses `react-helmet-async`

**Both systems work together:**
- Social media crawlers see the server-injected tags
- Users navigating the app see the client-side updated tags
- No conflicts because server-injected tags are replaced by client-side tags after React loads

---

## File Structure

\`\`\`
project-root/
├── server.js                          # Express server
├── src/
│   ├── server/
│   │   ├── articleResolver.js         # Get article by slug
│   │   └── metaTagInjector.js         # Generate and inject meta tags
│   ├── data/
│   │   └── articles.js                # Article data source
│   └── components/
│       └── DynamicMetaTags.jsx        # Client-side meta tag updates (fallback)
├── dist/                               # Built React app (generated by npm run build)
├── .env.server                         # Server environment variables
├── package.json                        # Dependencies and scripts
└── SETUP_SERVER.md                     # This file
\`\`\`

---

## Next Steps

1. **Build the client:** `npm run build`
2. **Start the server:** `npm start`
3. **Test locally:** `curl http://localhost:5000/cronicas/tu-seguro-no-subio-te-lo-subieron | grep "og:"`
4. **Deploy to production**
5. **Test with Facebook Sharing Debugger**

---

## Additional Resources

- [Open Graph Protocol Documentation](https://ogp.me/)
- [Twitter Card Documentation](https://developer.twitter.com/en/docs/twitter-for-websites/cards/overview/abouts-cards)
- [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [Express.js Documentation](https://expressjs.com/)

---

**Questions or Issues?** Check the server logs for detailed error messages.
