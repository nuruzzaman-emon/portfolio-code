# 🎬 Animation & Scrolling Examples

Quick reference for using animations in your portfolio.

## Framer Motion Basics

### Simple entrance animation

```jsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

### Hover effect

```jsx
<motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
  Click me
</motion.button>
```

### View-based animation (scroll trigger)

```jsx
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>
  This animates when scrolled into view
</motion.div>
```

### Stagger animation

```jsx
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

<motion.ul
  variants={containerVariants}
  initial="hidden"
  animate="visible"
>
  {items.map(item => (
    <motion.li key={item.id} variants={itemVariants}>
      {item}
    </motion.li>
  ))}
</motion.ul>
```

## GSAP Examples

### Basic animation

```jsx
import gsap from "gsap";

useEffect(() => {
  gsap.to(elementRef.current, {
    duration: 1,
    x: 100,
    opacity: 0.5,
    ease: "power2.inOut",
  });
}, []);
```

### From-to animation

```jsx
gsap.fromTo(
  elementRef.current,
  { opacity: 0, y: 20 },
  { opacity: 1, y: 0, duration: 0.8 },
);
```

### Scroll-triggered animation

```jsx
import { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

useEffect(() => {
  gsap.fromTo(
    elementRef.current,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 0.8,
      scrollTrigger: {
        trigger: elementRef.current,
        start: "top 80%",
        toggleActions: "play none none none",
      },
    },
  );
}, []);
```

### Stagger animation

```jsx
gsap.fromTo(
  ".item",
  { opacity: 0, y: 20 },
  {
    opacity: 1,
    y: 0,
    duration: 0.6,
    stagger: 0.1, // 0.1s delay between each item
    ease: "power2.out",
  },
);
```

## Lenis Smooth Scroll

Already configured in `App.jsx`:

```jsx
const lenis = new Lenis({
  duration: 1.2, // Scroll duration
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: "vertical",
  smooth: true,
});
```

**Lenis handles smooth scrolling automatically** - no additional code needed!

## Common Animation Patterns

### Card hover effect

```jsx
<motion.div
  whileHover={{
    y: -5,
    boxShadow: "0 20px 40px rgba(109, 40, 217, 0.15)",
  }}
  className="card"
>
  Content
</motion.div>
```

### Button interaction

```jsx
<motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  className="btn"
>
  Click
</motion.button>
```

### Scroll-based fade in

```jsx
<motion.section
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
>
  Content that fades in
</motion.section>
```

## Performance Tips

1. **Use `viewport={{ once: true }}`** to prevent re-animation on scroll

```jsx
whileInView={{ opacity: 1 }}
viewport={{ once: true }}
```

2. **Limit stagger delays** to keep animations snappy

```jsx
stagger: 0.1, // Not more than 0.15
```

3. **Use `will-change` CSS** for heavy animations

```jsx
className = "... will-change-opacity";
```

4. **Avoid animating large DOM trees** with GSAP selectors

```jsx
// Good - select specific element
gsap.to('.hero-title', { ... })

// Avoid - too many elements
gsap.to('div', { ... })
```

5. **Use transform and opacity** for best performance

```jsx
// Good
{ x: 100, opacity: 0.5 }

// Avoid
{ width: 100, height: 200 } // Position/size changes
```

## Adding New Animations

### Add animation to existing component

```jsx
import { motion } from "framer-motion";
import { useEffect, useRef } from "react";

export default function MyComponent() {
  const ref = useRef(null);

  useEffect(() => {
    // GSAP animations here
  }, []);

  return (
    <motion.div ref={ref} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}>
      Content
    </motion.div>
  );
}
```

### Create animation variant library

```jsx
// animations.js
export const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1 },
};

// Use in component
import { fadeInUp } from "./animations";

<motion.div variants={fadeInUp} initial="hidden" animate="visible">
  Content
</motion.div>;
```

## Debugging Animations

### Check if animation is running

```jsx
// In browser console
gsap.globalTimeline.progress(); // Shows timeline progress
```

### Disable animations temporarily

```jsx
// In App.jsx, temporarily remove Lenis
// Comment out Lenis initialization to test
```

### Slow down animations for testing

```jsx
// Set gsap slow motion
gsap.globalTimeline.timeScale(0.5); // 50% speed
gsap.globalTimeline.timeScale(1); // Normal speed
```

---

**Happy animating! 🎬**

For more examples, check the component files in `src/components/`
