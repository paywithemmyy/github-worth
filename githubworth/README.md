# 💰 GitHub Worth

> Find out the estimated dollar value of any GitHub profile in seconds.

A React + Vite app that pulls data from the **free GitHub public API** (no auth needed) and calculates a profile's worth based on stars, forks, followers, repos, and more.

## ✨ Features

- 🔍 Search any GitHub username instantly
- 💵 Animated dollar counter reveal
- 🏆 Developer tier ranking (Just Getting Started → GitHub Legend)
- 📊 Full breakdown with animated progress bars
- 📦 Top repositories display
- 🔗 Share result button
- 🌑 Dark terminal aesthetic
- 📱 Fully responsive

## 🛠️ Tech Stack

React 18 · Vite · GitHub Public API · CSS Variables · `requestAnimationFrame` counter animation

## 🚀 Run Locally

```bash
git clone https://github.com/paywithemmyy/github-worth.git
cd github-worth
npm install
npm run dev
```

No API key or `.env` needed — uses GitHub's free public API.

## 📐 Worth Formula

| Metric | Rate |
|--------|------|
| ⭐ Stars received | $2.50 each |
| 🍴 Forks received | $5.00 each |
| 👥 Followers | $3.00 each |
| 📦 Public repos | $1.50 each |
| 👁️ Watchers | $1.00 each |
| 📝 Public gists | $0.75 each |

## 🌐 Deploy

```bash
npm run build
```
Push to GitHub → connect to [Vercel](https://vercel.com) for free auto-deploy.

---

Built by [@paywithemmyy](https://github.com/paywithemmyy)
