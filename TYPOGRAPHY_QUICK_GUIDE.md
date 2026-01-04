# 🔤 TYPOGRAPHY QUICK GUIDE

## ⚡ 5-MINUTE SETUP

---

## 1️⃣ IMPORT COMPONENTS

```typescript
import { 
  ResponsiveHeading, 
  ResponsiveBodyText,
  GradientText 
} from './typography';
```

---

## 2️⃣ USE IN YOUR CODE

### **Headings**

```tsx
<ResponsiveHeading level={1} gradient>
  Sapphire Live
</ResponsiveHeading>
```

### **Body Text**

```tsx
<ResponsiveBodyText variant="default" muted>
  Your text here
</ResponsiveBodyText>
```

### **Gradient Text**

```tsx
<GradientText>Beautiful!</GradientText>
```

---

## 3️⃣ CSS CLASSES (Alternative)

```tsx
{/* Fluid fonts */}
<h1 className="text-fluid-5xl gradient-text">
  Auto-scaling!
</h1>

{/* Truncate */}
<p className="truncate-2">
  Two lines max...
</p>

{/* Glow */}
<h1 className="text-glow">
  Glowing!
</h1>
```

---

## 🎨 COMMON PATTERNS

### **Card Title**

```tsx
<ResponsiveHeading level={3} gradient truncate>
  {cardTitle}
</ResponsiveHeading>
```

### **Description**

```tsx
<ResponsiveBodyText muted lines={2}>
  {description}
</ResponsiveBodyText>
```

### **Stats Number**

```tsx
<ResponsiveHeading level={2} gradient={false}>
  ₹{amount.toLocaleString()}
</ResponsiveHeading>
```

### **Caption/Label**

```tsx
<ResponsiveCaption muted>
  Last updated 2h ago
</ResponsiveCaption>
```

### **Hero Text**

```tsx
<ResponsiveDisplayText size="xl" glow>
  SAPPHIRE LIVE
</ResponsiveDisplayText>
```

---

## 📐 FONT SCALE

| Class | Mobile → Desktop |
|-------|------------------|
| `text-fluid-xs` | 10px → 12px |
| `text-fluid-sm` | 12px → 14px |
| `text-fluid-base` | 14px → 16px |
| `text-fluid-lg` | 16px → 18px |
| `text-fluid-xl` | 18px → 20px |
| `text-fluid-2xl` | 20px → 24px |
| `text-fluid-3xl` | 24px → 30px |
| `text-fluid-4xl` | 28px → 36px |
| `text-fluid-5xl` | 32px → 48px |

---

## ✨ GRADIENT STYLES

```tsx
className="gradient-text"           // Purple-pink
className="gradient-text-purple"    // Purple only
className="gradient-text-blue"      // Blue-purple
className="gradient-text-animated"  // Animated!
```

---

## 💡 GLOW EFFECTS

```tsx
className="text-glow"        // Subtle
className="text-glow-pink"   // Pink
className="text-glow-strong" // Strong multi-layer
```

---

## 📏 TRUNCATION

```tsx
className="truncate-1"  // 1 line
className="truncate-2"  // 2 lines
className="truncate-3"  // 3 lines

{/* Or with component */}
<ResponsiveBodyText lines={2}>
  Long text...
</ResponsiveBodyText>
```

---

## 🎯 ALIGNMENT

```tsx
{/* Auto: center on mobile, left on desktop */}
<ResponsiveBodyText align="responsive">
  Auto-aligned
</ResponsiveBodyText>

{/* Always center */}
<ResponsiveBodyText align="center">
  Centered
</ResponsiveBodyText>
```

---

## 🔢 ANIMATED COUNTER

```tsx
<CounterText 
  value={12500}
  prefix="₹"
  duration={1000}
/>
```

---

## ✅ BENEFITS

✅ **Auto-scales** - Fits any screen  
✅ **No overflow** - Perfect fit  
✅ **Beautiful** - Chamet-style gradients  
✅ **Easy** - Simple components  
✅ **Fast** - Minimal code  

---

## 📖 FULL DOCS

See `/TYPOGRAPHY_SYSTEM_COMPLETE.md` for:
- Complete API reference
- All 11 components
- 12 typography hooks
- Advanced examples
- Best practices

---

**🎉 Start using responsive typography in 5 minutes!**
