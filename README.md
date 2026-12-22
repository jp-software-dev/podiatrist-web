<div align="center">

# 🦶 Podiatry Clinic — Landing Page

**A single-page website for an advanced clinical podiatry practice, focused on conversion, trust and performance.**

🌐 **Live site:** [consultorio-podologico.vercel.app](https://consultorio-podologico.vercel.app)

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![GSAP](https://img.shields.io/badge/gsap-%2388CE02.svg?style=for-the-badge&logo=greensock&logoColor=white)
![Vercel](https://img.shields.io/badge/vercel-%23000000.svg?style=for-the-badge&logo=vercel&logoColor=white)

![Desktop weight](https://img.shields.io/badge/desktop%20weight-659%20KB-2ea44f?style=flat-square)
![Mobile weight](https://img.shields.io/badge/mobile%20weight-470%20KB-2ea44f?style=flat-square)
![Reduction](https://img.shields.io/badge/reduction-%E2%88%9292%25-2ea44f?style=flat-square)
![No build](https://img.shields.io/badge/build-not%20required-informational?style=flat-square)

</div>

---

## 📑 Contents

- [Overview](#-overview)
- [Features](#-features)
- [Services included](#-services-included)
- [Performance](#-performance)
- [Tech stack](#-tech-stack)
- [Project structure](#-project-structure)
- [Running locally](#-running-locally)
- [Maintenance guide](#-maintenance-guide)
- [Deployment](#-deployment)
- [Commit convention](#-commit-convention)
- [Author](#-author)

---

## 📌 Overview

A professional, responsive landing page for a podiatry clinic. It presents the specialist, the treatment catalog, the clinic location and direct contact channels, with the goal of turning visits into appointments booked over WhatsApp. The site content is in Spanish.

The project follows an **essential architecture**: plain HTML, CSS and JavaScript with no frameworks or build step, which keeps maintenance simple and load times minimal.

## ✨ Features

| | Feature | Description |
| --- | --- | --- |
| 🧭 | **Single page** | Smooth-scroll navigation between Home, About me, Services, Location and Contact, with no reloads. |
| 💬 | **WhatsApp conversion** | Floating button and calls to action that open a direct chat to book appointments. |
| 🎬 | **Video hero** | Lightweight background video with a gradient overlay that keeps the text readable. |
| 🩺 | **Service catalog** | Nine treatments laid out in editorial rows with image, description and benefits. |
| 👨‍⚕️ | **"About me" section** | The specialist's profile with photo, education, specialization and professional experience. |
| 📍 | **Interactive location** | Embedded map and accessible contact details. |
| ✨ | **Reveal animations** | Staggered hero entrance and scroll reveals with GSAP and ScrollTrigger. If the system asks for reduced motion, there is only a fade. |
| 📱 | **Fully responsive** | *Mobile-first* design that adapts to phones, tablets and desktop. |

## 🩺 Services included

The services section presents nine treatments, each with an image, description and benefits:

1. Diagnostic consultation
2. Ingrown toenails
3. Clinical chiropody
4. Onychomycosis
5. Diabetic foot
6. Orthopodiatry
7. Biomechanical gait analysis
8. Plantar wart treatment
9. Podiatric laser therapy

## ⚡ Performance

Measured with Chrome against the site served locally, with the cache disabled:

| Metric | Before | Now | Improvement |
| --- | ---: | ---: | ---: |
| Total weight — desktop | 8.4 MB | **659 KB** | −92% |
| Total weight — mobile | 6.3 MB | **470 KB** | −93% |
| Images (10) | ~21 MB | ~1.5 MB | −93% |
| Hero video | 3.5 MB | 286 KB / 97 KB | −92% / −97% |
| Icon font | 760 KB | 6 KB | −99% |

> LCP was measured without simulating a slow network. For real-world values, run [PageSpeed Insights](https://pagespeed.web.dev/) on the production URL.

### Techniques applied

- **WebP images** (quality 85, original resolution) served with `<picture>` and the original PNG as a fallback for browsers without support.
- **Real dimensions** (`width` / `height`) on every image and on the video to reserve their space and avoid layout shifts (CLS).
- **Lazy loading** with `loading="lazy"` and `decoding="async"` on all images.
- **Self-hosted hero video**, with no audio track, in two resolutions: 720p for desktop and 360p for mobile (`<source media>`).
- **WebP poster** of the video's first frame, preloaded with `fetchpriority="high"` to speed up LCP.
- **Icon subset**: the Tabler Icons font contains only the 25 icons the site uses.
- **Long-term caching** (`max-age=31536000, immutable`) for every `/public` asset on Vercel.

## 🛠 Tech stack

| Area | Tool |
| --- | --- |
| Markup | Semantic HTML5 |
| Styles | CSS3 — custom properties, Flexbox and Grid |
| Interaction | Vanilla JavaScript (ES6+) |
| Animations | GSAP 3 + ScrollTrigger |
| Icons | Tabler Icons 2.47.0 (self-hosted subset) |
| Typography | Montserrat and Open Sans (Google Fonts) |
| Version control | Git and GitHub |
| Hosting | Vercel (continuous deployment from `main`) |

## 📁 Project structure

```
podiatrist-web/
├── index.html                     # Page markup
├── css/
│   ├── styles.css                 # Styles and responsive breakpoints
│   └── tabler-icons-subset.css    # Rules for the Tabler icons used on the site
├── js/
│   └── main.js                    # Navigation, smooth scrolling and animations
├── public/
│   ├── icono_circular.ico         # Favicon
│   ├── fonts/                     # Reduced icon font (~6 KB)
│   ├── images/                    # WebP images + original PNG fallbacks
│   └── videos/                    # Hero video (720p and 360p) and its WebP poster
├── vercel.json                    # Cache headers for static assets
└── README.md
```

## 🚀 Running locally

**Requirements:** a modern browser. Node.js is optional, only to start a local server.

```bash
# 1. Clone the repository
git clone https://github.com/jp-software-dev/podiatrist-web.git

# 2. Enter the folder
cd podiatrist-web

# 3. Start a static server (or open index.html directly)
npx serve .
```

There are no dependencies to install and no build step.

## 🧰 Maintenance guide

### Adding or replacing images

1. Convert the image to **WebP** (quality 85, maximum 1600 px wide) and keep the original PNG next to it in `public/images/`.
2. Insert it with `<picture>`, the WebP `<source>` first and the PNG `<img>` as the fallback:

   ```html
   <picture>
     <source srcset="public/images/Name.webp" type="image/webp">
     <img src="public/images/Name.png" alt="Description" width="1402" height="1122" loading="lazy" decoding="async">
   </picture>
   ```

3. Always use the image's real `width` and `height`.

### Replacing the hero video

1. Export two MP4 (H.264) versions **without audio**: 1280×720 and 640×360.
2. Extract the first frame and save it as a WebP poster.
3. Put them in `public/videos/` under **new names** and update the paths in `index.html` (video, `<source>` and `<link rel="preload">`).

### Adding icons

The icon font only includes the 25 icons the site uses. To add a new one from [Tabler Icons](https://tabler.io/icons), regenerate `public/fonts/tabler-icons-subset.woff` including its code point and add its rule to `css/tabler-icons-subset.css`. Otherwise the icon will not show.

### Caching and file names

Assets in `/public` are cached by the browser for **one year**. When you replace an image, video or font, **rename the file**; if you reuse the name, visitors will keep seeing the old version.

## 🚢 Deployment

The site is published on **Vercel** with continuous deployment:

1. Every push to `main` on GitHub creates a new deployment automatically.
2. Cache and security headers (`X-Frame-Options`, `X-Content-Type-Options`) are defined in `vercel.json` and apply only to the Vercel deployment.
3. `development` is the working branch: changes are tested there (Vercel builds a preview) and then merged into `main`.

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" }
      ]
    },
    {
      "source": "/public/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}
```

## 📝 Commit convention

The history follows [Conventional Commits](https://www.conventionalcommits.org/en/):

| Prefix | Use |
| --- | --- |
| `feat` | New feature or section |
| `fix` | Bug fix |
| `perf` | Performance improvement |
| `style` | Visual or style changes that do not alter logic |
| `docs` | Documentation |

## 👤 Author

**Juan Pablo Mercado** — [@jp-software-dev](https://github.com/jp-software-dev)
