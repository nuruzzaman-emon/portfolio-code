# 🚀 Setup & Installation Guide

Your professional React portfolio has been created with all the requested libraries and features!

## What's Included

✅ **React 18** - Modern UI library
✅ **Vite** - Lightning-fast build tool
✅ **Tailwind CSS** - Responsive styling
✅ **Framer Motion** - Smooth component animations
✅ **GSAP** - Advanced scroll and timeline animations
✅ **Lenis** - Smooth scrolling experience
✅ **Dark Mode** - Built-in theme support
✅ **Responsive Design** - Mobile-friendly layout

## 📋 Project Structure

```
c:/project/emon/
├── src/
│   ├── components/          # React components
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── Stats.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx             # Main app with Lenis setup
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
├── index.html              # HTML entry point
├── package.json            # Dependencies configuration
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS config
├── postcss.config.js       # PostCSS config
├── .gitignore             # Git ignore rules
└── README.md              # Full documentation
```

## 🛠️ Getting Started

### Step 1: Install Dependencies

Open terminal in `c:\project\emon` and run:

```bash
npm install
```

This will install:

- React & React DOM
- Vite & build tools
- Framer Motion
- GSAP
- Lenis
- Tailwind CSS & utilities

### Step 2: Start Development Server

```bash
npm run dev
```

This will:

- Start the development server on `http://localhost:3000`
- Open the browser automatically
- Enable hot module reloading for instant updates

### Step 3: Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

## 📚 Features Overview

### 1. **Smooth Scrolling (Lenis)**

- Initialized in `App.jsx`
- 1.2s smooth scroll duration
- Works across all sections
- Easing function for natural motion

### 2. **Animations - Framer Motion**

Used for:

- Hover effects on buttons and cards
- Component entrance animations
- View-based animations (when scrolling into view)
- Stagger effects on lists

### 3. **Animations - GSAP**

Used for:

- Hero section profile image animations
- Title text stagger effects
- Scroll-triggered animations on projects and skills
- Performance-optimized scroll animations

### 4. **Components**

| Component      | Purpose                      |
| -------------- | ---------------------------- |
| **Navigation** | Sticky navbar with menu      |
| **Hero**       | Landing section with profile |
| **Stats**      | Experience, projects, awards |
| **Projects**   | Featured work showcase       |
| **Skills**     | Technical expertise          |
| **Contact**    | Contact form                 |
| **Footer**     | Links and social media       |

## 🎨 Customization Guide

### Change Portfolio Information

1. **Hero Section** - Edit `src/components/Hero.jsx`
   - Change name, title, description
   - Update profile image URL

2. **Projects** - Edit `src/components/Projects.jsx`
   - Update projects array with your work
   - Add project links and descriptions

3. **Skills** - Edit `src/components/Skills.jsx`
   - Modify skillCategories array
   - Add/remove skill items

4. **Contact** - Edit `src/components/Contact.jsx`
   - Update email and contact form action
   - Customize success message

### Change Colors

Edit `tailwind.config.js`:

```js
colors: {
  primary: "#6D28D9",  // Change this color
  "background-light": "#FFFFFF",
  "background-dark": "#0F172A",
}
```

### Change Smooth Scroll Speed

Edit `src/App.jsx`:

```jsx
const lenis = new Lenis({
  duration: 1.2, // Change this value (in seconds)
});
```

## 🚀 Deploy Your Portfolio

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repo to Vercel
3. Vercel automatically detects Vite and deploys

### Deploy to Netlify

1. Run `npm run build`
2. Drag and drop the `dist` folder to Netlify
3. Or connect your GitHub repo for auto-deploy

### Deploy to GitHub Pages

Update package.json and use gh-pages package

## 🐛 Troubleshooting

### Port 3000 already in use?

Edit `vite.config.js`:

```js
server: {
  port: 3001,  // Change port number
}
```

### Styles not applying?

```bash
npm install -D tailwindcss postcss autoprefixer
```

### Animations not smooth?

- Check browser DevTools for errors
- Ensure JavaScript is enabled
- Try a different browser (Chrome recommended)

## 📖 Resources

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [GSAP](https://greensock.com/gsap)
- [Lenis](https://lenis.studiofreight.com)

## 🎯 Next Steps

1. ✅ Run `npm install`
2. ✅ Run `npm run dev`
3. ✅ Customize content in components
4. ✅ Update colors and branding
5. ✅ Test animations and scrolling
6. ✅ Build and deploy!

## 📝 Notes

- All components use React hooks (useState, useEffect, useRef)
- Animations are optimized for performance
- Dark mode is CSS-based and ready to implement
- Form submission is prepared for backend integration

---

**You're all set! Happy coding! 🎉**

For questions on specific features:

- Check `README.md` for detailed documentation
- Review component files for implementation examples
- Test in your browser and use DevTools to inspect

If you need help customizing, just ask!
