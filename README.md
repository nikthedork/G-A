# 🎮 Gaming Assistant PWA

This is a simple Progressive Web App (PWA) that answers questions about popular games offline.

## 🚀 How to Deploy on GitHub Pages

1. Create a new public repository on GitHub (e.g. `gaming-assistant`).
2. Upload all these files (keep the folder structure).
3. Go to **Settings → Pages** in your repo.
4. Under *Source*, choose **Deploy from a branch** → `main` branch → `/ (root)` folder.
5. Save. GitHub will give you a URL like:

```
https://your-username.github.io/gaming-assistant/
```

6. Open that link in Safari on iPhone → Share → *Add to Home Screen* to install as an app.

---

## 📂 Files
- `index.html` → Main app page
- `app.js` → Chat logic
- `kb.js` → Offline game knowledge base
- `manifest.webmanifest` → PWA settings
- `service-worker.js` → Offline caching
- `icons/` → App icons

---

## 🛠️ Customize
- Add more rules to `kb.js` for extra games.
- Change styles in `index.html`.
- Update `manifest.webmanifest` for name/theme/icons.

Enjoy your offline Gaming Assistant! 🎮
