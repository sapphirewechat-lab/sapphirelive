# 📱 RESPONSIVE QUICK REFERENCE

## 🚀 ONE-PAGE CHEAT SHEET

---

## 1️⃣ IMPORT THE HOOK

```typescript
import { useResponsive } from '../hooks/useResponsive';

const { isMobile, isTablet, isDesktop, viewport } = useResponsive();
```

---

## 2️⃣ RESPONSIVE CHECKS

```typescript
{isMobile && <MobileView />}
{isTablet && <TabletView />}
{isDesktop && <DesktopView />}
```

---

## 3️⃣ ADAPTIVE STYLING

```tsx
<div className={isMobile ? 'p-3' : 'p-6'}>
  Content
</div>
```

---

## 4️⃣ RESPONSIVE CONTAINER

```tsx
import { ResponsiveContainer } from './responsive';

<ResponsiveContainer maxWidth="lg" fillHeight>
  {/* Auto-adapts */}
</ResponsiveContainer>
```

---

## 5️⃣ RESPONSIVE GRID

```tsx
import { ResponsiveGrid } from './responsive';

<ResponsiveGrid cols={{ xs: 1, sm: 2, md: 3, lg: 4 }} gap="md">
  <Card />
  <Card />
  <Card />
</ResponsiveGrid>
```

---

## 6️⃣ SAFE AREAS

```tsx
<div className="safe-area-top">Header</div>
<div className="safe-area-bottom">Footer</div>
```

---

## 7️⃣ MOBILE BOTTOM NAV

```tsx
{isMobile && (
  <div className="fixed bottom-0 left-0 right-0 z-30">
    <div className="safe-area-bottom">
      {/* Navigation buttons */}
    </div>
  </div>
)}
```

---

## 8️⃣ RESPONSIVE MODAL

```tsx
import { ResponsiveModal } from './responsive';

<ResponsiveModal isOpen={open} onClose={() => setOpen(false)} size="md">
  {/* Modal content */}
</ResponsiveModal>
```

---

## 9️⃣ SLIDE-IN MENU

```tsx
<AnimatePresence>
  {showMenu && (
    <motion.div
      initial={{ x: '-100%' }}
      animate={{ x: 0 }}
      exit={{ x: '-100%' }}
      className="fixed top-0 left-0 bottom-0 w-72 z-50"
    >
      {/* Menu content */}
    </motion.div>
  )}
</AnimatePresence>
```

---

## 🔟 BREAKPOINT UTILITIES

```tsx
// CSS Classes
<div className="block md:hidden">Mobile only</div>
<div className="hidden md:block lg:hidden">Tablet only</div>
<div className="hidden lg:block">Desktop only</div>

// Responsive padding
<div className="p-3 md:p-4 lg:p-6">Adaptive</div>

// Responsive text
<h1 className="text-xl md:text-2xl lg:text-3xl">Heading</h1>
```

---

## 📐 BREAKPOINTS

| Name | Width | Device |
|------|-------|--------|
| `xs` | 0-639px | Phone (portrait) |
| `sm` | 640-767px | Phone (landscape) |
| `md` | 768-1023px | Tablet |
| `lg` | 1024-1279px | Laptop |
| `xl` | 1280-1535px | Desktop |
| `2xl` | 1536px+ | Wide |

---

## 🎨 COMMON PATTERNS

### **Mobile Header:**
```tsx
{isMobile && (
  <div className="fixed top-0 left-0 right-0 z-40 h-14 bg-gray-900/95 backdrop-blur-xl">
    {/* Logo, menu button, actions */}
  </div>
)}
```

### **Desktop Sidebar:**
```tsx
{isDesktop && (
  <aside className="w-64 h-full bg-gray-900 border-r border-white/10">
    {/* Navigation links */}
  </aside>
)}
```

### **Adaptive Grid:**
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {items.map(item => <Card key={item.id} />)}
</div>
```

### **Responsive Stack:**
```tsx
<div className="flex flex-col md:flex-row gap-4">
  <div>Item 1</div>
  <div>Item 2</div>
</div>
```

---

## ⚡ QUICK TIPS

1. **Always test on mobile first**
2. **Use safe-area classes for bottom nav**
3. **Minimum touch target: 48px**
4. **Avoid fixed pixel widths**
5. **Use viewport units sparingly**
6. **Test both orientations**

---

## 🐛 COMMON ISSUES

### **Horizontal scroll:**
```css
/* Add to container */
overflow-x: hidden;
max-width: 100%;
```

### **Content cut off:**
```tsx
/* Use safe areas */
<div className="safe-area-bottom">
```

### **Input zoom on iOS:**
```css
/* Already fixed in theme.css */
input { font-size: 16px !important; }
```

---

## ✅ TESTING CHECKLIST

- [ ] Test on phone (portrait)
- [ ] Test on phone (landscape)
- [ ] Test on tablet (both)
- [ ] Test on desktop
- [ ] Check safe areas
- [ ] Verify touch targets
- [ ] Check overflow
- [ ] Test animations

---

## 📚 FULL DOCS

See `/RESPONSIVE_SYSTEM_COMPLETE.md` for:
- Complete API reference
- All components
- Advanced patterns
- Troubleshooting

---

## 🎉 YOU'RE READY!

Just import, use the hook, and adapt! 🚀

```typescript
import { useResponsive } from '../hooks/useResponsive';
import { ResponsiveContainer, ResponsiveGrid } from './responsive';

function MyComponent() {
  const { isMobile } = useResponsive();
  
  return (
    <ResponsiveContainer>
      <ResponsiveGrid cols={{ xs: 1, md: 2, lg: 3 }}>
        {/* Your content auto-adapts! */}
      </ResponsiveGrid>
    </ResponsiveContainer>
  );
}
```

---

**Happy Coding! 🎊**
