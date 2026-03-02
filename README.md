# LucaDCZ - Professional Portfolio

A modern, interactive portfolio website for a frontend developer built with React, featuring smooth animations and scrolling effects.

## 🎨 Features

- **Smooth Scrolling**: Powered by [Lenis](https://lenis.studiofreight.com/) for a luxurious scrolling experience
- **Advanced Animations**:
  - Framer Motion for component-level animations
  - GSAP for timeline-based and scroll-triggered animations
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark Mode**: Built-in dark mode support
- **Modern Stack**: React 18 + Vite for optimal development experience
- **Professional UI**: Clean, modern design with smooth transitions

## 📦 Tech Stack

### Frontend

- **React 18** - UI library
- **Vite** - Next generation build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Motion library for React
- **GSAP** - Professional animation library
- **Lenis** - Smooth scrolling library

### Development

- **Node.js** - Runtime environment
- **npm** - Package manager

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:

```bash
cd c:\project\emon
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

The application will open automatically at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
c:/project/emon/
├── src/
│   ├── components/
│   │   ├── Navigation.jsx      # Navigation bar with menu
│   │   ├── Hero.jsx            # Hero section with profile
│   │   ├── Stats.jsx           # Experience stats
│   │   ├── Projects.jsx        # Featured projects showcase
│   │   ├── Skills.jsx          # Skills & expertise section
│   │   ├── Contact.jsx         # Contact form
│   │   └── Footer.jsx          # Footer section
│   ├── App.jsx                 # Main app component with Lenis setup
│   ├── main.jsx                # React entry point
│   └── index.css               # Tailwind directives and custom styles
├── index.html                  # HTML entry point
├── package.json                # Project dependencies
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
└── postcss.config.js           # PostCSS configuration
```

## 🎯 Key Components

### Navigation

- Sticky navigation bar with responsive menu
- Framer Motion animations for smooth interactions
- Dark mode toggle ready

### Hero Section

- Profile photo with animated rings (GSAP)
- Animated text using GSAP stagger effects
- Call-to-action buttons with Framer Motion interactions

### Projects Section

- Grid layout with project cards
- Scroll-triggered animations with GSAP
- Hover effects with elevation and shadows
- Technology tags for each project

### Skills Section

- Organized by categories (Frontend, Backend, Tools)
- Scroll-triggered animations
- Smooth list item animations

### Contact Form

- Form validation
- Success state with animation
- Responsive design

## 🎬 Animation Libraries Usage

### Framer Motion

Used for:

- Component mount animations
- Hover and tap interactions
- View-based animations (whileInView)
- Stagger animations on lists

Example:

```jsx
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  whileHover={{ scale: 1.05 }}
  transition={{ duration: 0.3 }}
>
  Content
</motion.div>
```

### GSAP

Used for:

- Complex timeline animations
- Scroll-triggered animations with ScrollTrigger
- Stagger animations for multiple elements
- Performance-critical animations

Example:

```jsx
gsap.fromTo(
  element,
  { opacity: 0, y: 20 },
  {
    opacity: 1,
    y: 0,
    duration: 0.8,
    scrollTrigger: {
      trigger: element,
      start: "top 80%",
    },
  },
);
```

### Lenis

Smooth scrolling is initialized in `App.jsx`:

```jsx
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});
```

## 🎨 Customization

### Colors

Edit `tailwind.config.js` to customize the color scheme:

```js
colors: {
  primary: "#6D28D9", // Change primary color
  "background-light": "#FFFFFF",
  "background-dark": "#0F172A",
}
```

### Typography

The project uses the Inter font family. Modify `html/index.html` or `tailwind.config.js` to change fonts.

### Content

Update component data directly in each component file (e.g., `projects.map()`, `skillCategories`, etc.)

## 📝 Environment Variables

Create a `.env` file in the root directory if you need environment variables:

```
VITE_API_URL=your_api_url
```

## 🔧 Troubleshooting

### Smooth scrolling not working

- Ensure Lenis is properly initialized in `App.jsx`
- Check that `index.css` includes Lenis styles
- Verify no conflicting scroll behavior in CSS

### Animations not playing

- Check browser console for errors
- Ensure GSAP ScrollTrigger is registered
- Verify element refs are properly connected

### Build issues

- Clear `node_modules` and reinstall: `npm install`
- Clear Vite cache: `rm -rf dist`
- Ensure Node.js version is v16+

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork, modify, and use this portfolio template for your own projects!

## 📞 Contact

For questions or suggestions, feel free to reach out.

---

**Happy coding! 🚀**
