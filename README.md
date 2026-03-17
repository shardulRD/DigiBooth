# 📸 PhotoBooth — by shardulRD

A free, open-source, in-browser photo booth built with React.  
No sign-up. No backend. No data collected. Just fun.

**Live demo:** [your-app.vercel.app](https://your-app.vercel.app) ← update this after deploy

---

## ✨ Features

- 🎥 Live camera with 3-pose shooting session
- 📤 Upload your own photos (up to 3)
- 🎨 12 photo filters (B&W, Sepia, Vivid, Neon, and more)
- 🖼️ 12 strip layout themes
- 📷 7 vintage camera skins
- 🖊️ Custom watermark with your name
- 🔏 Auto @shardulRD credit on every print
- 📱 Share via native share sheet (mobile)
- ⬇️ Download strip as JPEG
- 📋 Copy to clipboard
- ✅ Fully responsive — mobile, tablet, desktop

---

## 🚀 Quick Start (Local Development)

### Prerequisites
- Node.js 18+ installed → [nodejs.org](https://nodejs.org)
- Git installed → [git-scm.com](https://git-scm.com)

### 1. Clone / Extract the project

If you downloaded this as a zip, extract it. Then open a terminal in the project folder.

```bash
cd photobooth-react
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start dev server

```bash
npm start
```

Opens at **http://localhost:3000** — camera will work on localhost.

---

## 📦 Build for Production

```bash
npm run build
```

Creates an optimised `build/` folder ready for deployment.

---

## 🌐 Deploy to Vercel (Recommended)

### Option A — Vercel CLI (fastest)

```bash
# Install Vercel CLI globally (one time)
npm install -g vercel

# Deploy from the project root
vercel

# Follow the prompts:
# - Set up and deploy: Y
# - Which scope: your account
# - Link to existing project: N
# - Project name: photobooth (or any name)
# - Directory: ./
# - Override build settings: N

# Your app will be live at https://photobooth-xxx.vercel.app
```

### Option B — GitHub → Vercel (recommended for ongoing updates)

**Step 1: Push to GitHub**

```bash
# Inside the photobooth-react folder
git init
git add .
git commit -m "feat: initial photobooth app"

# Create a new repo on github.com/shardulRD first, then:
git remote add origin https://github.com/shardulRD/photobooth.git
git branch -M main
git push -u origin main
```

**Step 2: Connect to Vercel**

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **"Add New Project"**
3. Import your `photobooth` repository
4. Framework: **Create React App** (auto-detected)
5. Click **Deploy**

✅ Done! Your URL: `https://photobooth.vercel.app`

**Step 3: Auto-deploy on every push**

Every time you push to `main`, Vercel rebuilds and redeploys automatically.

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Fixed top navigation
│   ├── Navbar.module.css
│   ├── InfoPage.jsx        # Reusable info page wrapper
│   ├── InfoPage.module.css
│   ├── ShareModal.jsx      # Share/download modal
│   ├── ShareModal.module.css
│   ├── StripOutput.jsx     # Canvas strip display
│   └── StripOutput.module.css
├── hooks/
│   └── useCamera.js        # Camera start/stop/capture logic
├── pages/
│   ├── Landing.jsx         # Home page with booth illustration
│   ├── Landing.module.css
│   ├── Shoot.jsx           # Main camera + controls page
│   ├── Shoot.module.css
│   ├── Layouts.jsx         # Strip layout gallery
│   ├── Layouts.module.css
│   ├── FAQ.jsx
│   ├── About.jsx
│   ├── Privacy.jsx
│   └── Contact.jsx
├── styles/
│   ├── globals.css         # CSS variables + resets
│   └── info.module.css     # Shared info page styles
├── utils/
│   └── stripUtils.js       # Canvas drawing, layouts, filters data
├── App.js                  # Router + page wiring
└── index.js                # React entry point
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| UI Framework | React 18 |
| Routing | React Router v6 |
| Styling | CSS Modules |
| Camera | WebRTC getUserMedia |
| Photo rendering | HTML5 Canvas API |
| Sharing | Web Share API |
| Deployment | Vercel |

---

## 👤 Author

**Shardul Deshmukh**  
- GitHub: [@shardulRD](https://github.com/shardulRD)  
- LinkedIn: [shardul-deshmukh-394874229](https://www.linkedin.com/in/shardul-deshmukh-394874229/)

---

## 📄 License

MIT — free to use, modify, and distribute with attribution.
