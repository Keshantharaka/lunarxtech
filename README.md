# LunarXtech: animated 3D website

A single-page site built with Three.js (the 3D moon, stars and floating shapes), GSAP + ScrollTrigger (animations) and Lenis (smooth scrolling). There's no build step: it's plain HTML, CSS and JS.

## Files
- index.html: page structure and copy
- style.css: all styling
- main.js: content data (services, projects, social pages), the 3D scene and the animations
- assets/logo.webp: your logo
- assets/shots/*.jpg: website screenshots used in the Web Projects gallery

## Add your contact email and social links
Open main.js and edit the CONFIG block at the top:

    const CONFIG = {
      email: 'hello@yourdomain.com',
      socials: { facebook: 'https://facebook.com/...', instagram: '', linkedin: '', tiktok: '', youtube: '', whatsapp: 'https://wa.me/94XXXXXXXXX' }
    };

## Edit projects and social pages
In main.js, edit the PROJECTS and SOCIAL arrays (name, url, description, tags).
For a project screenshot, drop a 1440x900 image into assets/shots/ and set img: 'file.jpg'.
If a project has no image, it gets a branded placeholder card. AES Lanka and Fibonacci Productions use placeholders right now.

## Preview locally
Browsers block ES modules on file://, so run a tiny local server from this folder instead:
- node serve.js   (then open http://localhost:5173)
- or: npx serve .

## Go live (free)
- Netlify: drag and drop this folder at app.netlify.com/drop
- Vercel: run vercel in this folder
- GitHub Pages: push the folder to a repo and enable Pages
Then point your domain (e.g. lunarxtech.com) at it.
