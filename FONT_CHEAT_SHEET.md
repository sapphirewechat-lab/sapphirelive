# 🔤 FONT SYSTEM CHEAT SHEET

## ⚡ INSTANT REFERENCE

---

## 📦 IMPORT

```typescript
import { 
  ResponsiveHeading, 
  ResponsiveBodyText, 
  GradientText 
} from './typography';
```

---

## 🎯 QUICK USE

```tsx
{/* Heading */}
<ResponsiveHeading level={1} gradient>
  Title
</ResponsiveHeading>

{/* Body */}
<ResponsiveBodyText muted>
  Text
</ResponsiveBodyText>

{/* Gradient */}
<GradientText>Fancy!</GradientText>
```

---

## 📐 FONT SIZES (Auto-Scale)

| Size | Mobile | Desktop |
|------|--------|---------|
| xs | 10px | 12px |
| sm | 12px | 14px |
| base | **14px** | **16px** |
| lg | 16px | 18px |
| xl | 18px | 20px |
| 2xl | 20px | 24px |
| 3xl | 24px | 30px |
| 4xl | 28px | 36px |
| 5xl | 32px | 48px |

---

## 🎨 CSS CLASSES

### Fluid Fonts
```tsx
className="text-fluid-base"    // 14px → 16px
className="text-fluid-2xl"     // 20px → 24px
className="text-fluid-5xl"     // 32px → 48px
```

### Gradients
```tsx
className="gradient-text"           // Purple-pink
className="gradient-text-animated"  // Animated!
```

### Glow
```tsx
className="text-glow"        // Subtle
className="text-glow-strong" // Strong
```

### Truncate
```tsx
className="truncate-1"  // 1 line
className="truncate-2"  // 2 lines
```

---

## 🔧 COMPONENTS

### Heading
```tsx
<ResponsiveHeading level={1} gradient truncate glow>
  Title
</ResponsiveHeading>
```

### Body Text
```tsx
<ResponsiveBodyText variant="default" muted lines={2}>
  Paragraph
</ResponsiveBodyText>
```

### Caption
```tsx
<ResponsiveCaption muted>
  Small text
</ResponsiveCaption>
```

### Display (Hero)
```tsx
<ResponsiveDisplayText size="xl" gradient glow>
  HERO
</ResponsiveDisplayText>
```

### Counter
```tsx
<CounterText value={12500} prefix="₹" />
```

---

## 💡 COMMON PATTERNS

### Profile Name
```tsx
<ResponsiveHeading level={2} gradient glow>
  {name}
</ResponsiveHeading>
```

### Description
```tsx
<ResponsiveBodyText muted lines={2}>
  {bio}
</ResponsiveBodyText>
```

### Stat Number
```tsx
<ResponsiveHeading level={1} gradient={false}>
  ₹{amount}
</ResponsiveHeading>
```

### Timestamp
```tsx
<ResponsiveCaption muted>
  2 hours ago
</ResponsiveCaption>
```

---

## ⚙️ PROPS

### ResponsiveHeading
- `level` - 1 to 6
- `gradient` - true/false
- `truncate` - true/false
- `lines` - 1, 2, 3
- `glow` - true/false
- `weight` - normal|bold|black
- `align` - left|center|responsive

### ResponsiveBodyText
- `variant` - default|large|small
- `muted` - true/false
- `lines` - 1, 2, 3
- `truncate` - true/false
- `align` - left|center|responsive

---

## 🎯 ALIGNMENT

```tsx
align="left"        // Always left
align="center"      // Always center
align="responsive"  // Auto (center mobile, left desktop)
```

---

## ✨ EFFECTS

### Gradient Options
```tsx
from="purple-400" 
via="pink-400" 
to="purple-400"
```

### Glow Levels
```tsx
glow={false}  // No glow
glow={true}   // Subtle glow
className="text-glow-strong"  // Strong glow
```

---

## 📱 RESPONSIVE BEHAVIOR

**Mobile (< 640px)**
- Smaller fonts (14px base)
- Center-aligned (responsive mode)
- Truncate at 30 chars

**Desktop (≥ 1024px)**
- Larger fonts (16px base)
- Left-aligned (responsive mode)
- Truncate at 80 chars

---

## 🚀 EXAMPLES

### Example 1: Card
```tsx
<div>
  <ResponsiveHeading level={3} gradient truncate>
    Sarah Johnson
  </ResponsiveHeading>
  <ResponsiveBodyText muted lines={2}>
    Professional influencer
  </ResponsiveBodyText>
</div>
```

### Example 2: Hero
```tsx
<div>
  <ResponsiveDisplayText size="xl" glow>
    SAPPHIRE LIVE
  </ResponsiveDisplayText>
  <ResponsiveBodyText variant="large" align="center">
    Connect with influencers
  </ResponsiveBodyText>
</div>
```

### Example 3: Stats
```tsx
<div>
  <ResponsiveHeading level={2}>
    ₹45,000
  </ResponsiveHeading>
  <ResponsiveCaption muted>
    Earnings
  </ResponsiveCaption>
</div>
```

---

## 📖 FULL DOCS

`/TYPOGRAPHY_SYSTEM_COMPLETE.md` - Complete reference  
`/TYPOGRAPHY_QUICK_GUIDE.md` - Quick start  
`/COMPLETE_RESPONSIVE_FONT_SYSTEM.md` - Implementation

---

**🔤 Perfect fonts on ANY device!**
