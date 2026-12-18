# Kyaw Win Khant — Portfolio

Personal portfolio website for **Kyaw Win Khant** (IT Major Student, Co-Founder, Full-Stack Developer & DevOps Engineer), built as a single-file responsive web page with dark/light mode support and scroll animations.

## Overview

- **Role:** Full-Stack Developer & DevOps Engineer
- **Focus:** End-to-end web applications, native Android mobile apps, and containerized cloud deployments.
- **Entry File:** `portfolio.html`

## Tech Stack

### Backend & Databases
- PHP (Custom MVC)
- Node.js & Express.js
- MySQL
- Socket.io
- Python (Basics)

### Frontend & Native Mobile
- Android (Java) & XML Layouts
- Retrofit & OkHttp
- Room DB
- Tailwind CSS
- React Native

### DevOps & System Administration
- Linux (Ubuntu WSL)
- Docker
- GitHub Actions
- Nginx
- Terraform
- Minikube / Kubernetes

## Featured Projects

1. **Event QR Ticket System** *(Live Production Project)*  
   Sequential single-use ticket QR generation, mobile barcode scanner verification, single-scan validation, and real-time transaction logging to MySQL.  
   `PHP` · `JavaScript Scanner` · `MySQL`

2. **GMA Corporate Portal** *(In Real Use Now)*  
   Corporate web portal for Golden Myanmar Alliance with glassmorphism UI, dynamic routing, and custom backend management tools.  
   `Tailwind CSS` · `JavaScript` · `PHP Custom Framework`

3. **Real-Time Chat Engine**  
   WebSocket-based messaging application supporting public channels and private communication.  
   `Node.js` · `Express.js` · `Socket.io`

4. **Smart POS System**  
   Native Android Point of Sale app handling inventory distribution, transactions, and local Room DB to PHP REST API sync.  
   `Android (Java)` · `Room DB` · `PHP REST API`

## UI & Features Included in `portfolio.html`

- **Theme Switcher:** Dark/Light mode toggle persisted in `localStorage`.
- **Responsive Navigation:** Fixed glassmorphism header + slide-out mobile drawer.
- **Animations:** GSAP & ScrollTrigger section/card transitions.
- **Styling & Icons:** Tailwind CSS (CDN), Lucide Icons, and FontAwesome 6.

## Usage

No build step is required. Open `portfolio.html` directly in a browser, or serve it with a local static server:

```bash
# Python
python3 -m http.server 8080

# Node.js (npx)
npx serve .
