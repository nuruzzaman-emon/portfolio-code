# 📝 Quick Command Reference

## Essential Commands

### Development

```bash
npm install          # Install all dependencies
npm run dev         # Start development server
```

### Production

```bash
npm run build       # Create production build
npm run preview     # Preview production build
```

## Node Version Check

```bash
node --version      # Should be v16 or higher
npm --version       # Check npm version
```

## Troubleshooting Commands

### Clear cache and reinstall

```bash
rm -r node_modules     # Remove node_modules
npm install           # Clean install
npm run dev           # Start fresh
```

### Kill port if in use

```bash
# Windows (PowerShell)
Get-Process -Name node | Stop-Process -Force

# Mac/Linux
lsof -ti:3000 | xargs kill -9
```

### Check npm packages

```bash
npm list            # Show installed packages
npm outdated        # Show outdated packages
npm update          # Update packages
```

## File Locations

- **Components**: `src/components/`
- **Styles**: `src/index.css`
- **Config**: `tailwind.config.js`, `vite.config.js`
- **Entry**: `src/App.jsx`, `src/main.jsx`
- **HTML**: `index.html`

## Quick Edits

### Change portfolio name

`src/components/Navigation.jsx` & `src/components/Footer.jsx`

### Update projects

`src/components/Projects.jsx` (locate `projects` array)

### Update skills

`src/components/Skills.jsx` (locate `skillCategories` array)

### Change primary color

`tailwind.config.js` (update `primary: "#6D28D9"`)

### Adjust scroll speed

`src/App.jsx` (change `duration: 1.2`)

---

**All set! Your portfolio is ready to customize and deploy! 🚀**
