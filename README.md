# 🧠 HappyMind – AI-Powered Student Wellness Companion

> Your empathetic, always-available AI companion for exam preparation and mental wellness.

![HappyMind](assets/icon.png)

---

## 🌟 About HappyMind

HappyMind is a full-stack AI-powered web application designed specifically for students preparing for competitive exams — **NEET, JEE, CUET, CAT, GATE, UPSC, and Board Exams**. It uses **Google Gemini AI** to provide hyper-personalised mental wellness support, academic guidance, and motivational encouragement.

### Key Features

| Feature | Description |
|---------|-------------|
| 🧠 **AI Profile Analysis** | Gemini analyses your exam type, stress patterns, and builds a unique support profile |
| 📓 **Smart Journaling** | Write daily journals; AI uncovers hidden stress triggers and emotional patterns |
| 📊 **Emotional Insights** | Visualise mood trends, stress triggers, and emotional patterns over time |
| 🧘 **Wellness Hub** | AI-generated coping strategies, mindfulness exercises, and motivational boosts |
| 💬 **AI Companion Chat** | Real-time empathetic AI chat that knows your exam, stress, and personal context |
| 🔥 **Streak Tracker** | Daily streak system to build healthy habits |

---

## 🚀 Live Demo

**[Click here to open HappyMind →](https://YOUR-USERNAME.github.io/happymind/)**

*(Replace YOUR-USERNAME with your GitHub username after deploying)*

---

## 🛠️ Tech Stack

- **Frontend**: HTML5 + Vanilla CSS3 + JavaScript (Single Page Application)
- **AI Engine**: Google Gemini 1.5 Flash API
- **Images**: Unsplash Source API (CDN-based, no key required)
- **Storage**: Browser LocalStorage (private, never sent to any server)
- **Hosting**: GitHub Pages (free, static hosting)

---

## 📦 How to Deploy to GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click **"New repository"**
3. Name it: `happymind`
4. Set it to **Public**
5. Click **"Create repository"**

### Step 2: Upload the Files

**Option A – Using GitHub Web Interface:**
1. Open your new repository
2. Click **"uploading an existing file"**
3. Drag and drop the entire `HappyMind` folder contents
4. Click **"Commit changes"**

**Option B – Using Git (Recommended):**
```bash
cd "path/to/HappyMind"
git init
git add .
git commit -m "Initial commit: HappyMind AI Student Wellness App"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/happymind.git
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository → **Settings**
2. Scroll down to **"Pages"** in the left sidebar
3. Under **"Source"**, select **"Deploy from a branch"**
4. Select **"main"** branch and **"/ (root)"** folder
5. Click **"Save"**

### Step 4: Get Your Live Link

After 1-2 minutes, your app will be live at:
```
https://YOUR-USERNAME.github.io/happymind/
```

---

## 🔑 Getting Your Free Gemini API Key

1. Go to **[aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)**
2. Sign in with your Google account (completely free)
3. Click **"Create API Key"**
4. Copy the key (starts with `AIza...`)
5. Paste it in the HappyMind setup screen when you first open the app

> 🔒 **Privacy**: Your API key is stored only in your browser's LocalStorage. It is never sent to any server except Google's own API.

---

## 📁 Project Structure

```
HappyMind/
├── index.html          # Main SPA — all 7 views
├── css/
│   └── style.css       # Complete styling with animations & glassmorphism
├── js/
│   ├── app.js          # Main application logic, routing, UI
│   ├── gemini.js       # Google Gemini API integration
│   └── storage.js      # LocalStorage helper
├── assets/
│   └── icon.png        # HappyMind app icon
└── README.md           # This file
```

---

## 🎨 Design Highlights

- **Dark Cosmic Theme**: Deep purple-blue gradient background
- **Glassmorphism Cards**: Frosted glass effect on all cards
- **Particle Animation**: Connected particle network in the background
- **Smooth Transitions**: Page transitions, hover effects, micro-animations
- **Google Fonts**: Poppins + Inter for premium typography
- **Fully Responsive**: Works beautifully on mobile, tablet, and desktop

---

## 🤖 AI Features (Powered by Gemini 1.5 Flash)

- **Personalised onboarding analysis** — unique message for every student
- **Daily tip generation** — different each session based on profile
- **Journal analysis** — emotional depth analysis + hidden trigger detection
- **Insights engine** — weekly pattern analysis in JSON format
- **Coping strategy generation** — 3 personalised strategies per student
- **Motivational boost** — personalised quote + message
- **Companion chat** — streaming real-time empathetic conversation

---

## 📝 License

MIT License — Free to use, share, and modify.

---

## 💙 Made with Love

**HappyMind** was created to support every student who feels the weight of exam pressure. You are more than your rank. Your wellbeing matters. 

*Keep going, HappyMind believes in you.* 🌟

---

*Built with Google Gemini AI + Antigravity IDE*
