# 📖 MOBILE DEVELOPMENT QUICK REFERENCE

## 🚀 **INSTANT COPY-PASTE EXAMPLES**

---

## 1️⃣ **RESPONSIVE LAYOUT**

### Basic Mobile Container:
```tsx
<div className="fixed inset-0 flex flex-col overflow-hidden">
  {/* Mobile Header */}
  <div className="lg:hidden fixed top-0 left-0 right-0 z-40 h-[57px]">
    {/* Header content */}
  </div>

  {/* Content */}
  <div className="flex-1 overflow-y-auto pt-[57px] lg:pt-0 pb-16 lg:pb-0">
    {/* Your content */}
  </div>

  {/* Mobile Bottom Nav */}
  <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30">
    {/* Navigation */}
  </div>
</div>
```

---

## 2️⃣ **HAPTIC FEEDBACK**

```tsx
import { haptics } from '@/utils/haptics';

// Button tap
<button onClick={() => {
  haptics.impact('medium');
  handleClick();
}}>
  Tap Me
</button>

// Success action
const handleSuccess = () => {
  haptics.notification('success');
  showMessage('Done!');
};

// Error action
const handleError = () => {
  haptics.notification('error');
  showMessage('Failed!');
};

// Selection in list
<div onClick={() => {
  haptics.selection();
  selectItem(item);
}}>
```

---

## 3️⃣ **DEVICE DETECTION**

```tsx
import { isMobile, isIOS, hasNotch } from '@/utils/deviceDetection';

// Conditional rendering
{isMobile() && <MobileView />}
{!isMobile() && <DesktopView />}

// iOS specific
{isIOS() && <iOSFeature />}

// Notch handling
<div className={hasNotch() ? 'pt-safe' : 'pt-4'}>

// React Hook
import { useDevice } from '@/utils/deviceDetection';

function MyComponent() {
  const { isMobile, isTablet, browser, os } = useDevice();
  
  return (
    <div>
      Device: {isMobile ? 'Mobile' : 'Desktop'}
      Browser: {browser}
      OS: {os}
    </div>
  );
}
```

---

## 4️⃣ **MOBILE TOAST**

```tsx
import { useMobileToast } from '@/components/MobileToast';

function MyComponent() {
  const toast = useMobileToast();

  return (
    <>
      <toast.Container />
      
      <button onClick={() => toast.success('Success!', 'Action completed')}>
        Success
      </button>
      
      <button onClick={() => toast.error('Error!', 'Something went wrong')}>
        Error
      </button>
      
      <button onClick={() => toast.warning('Warning!', 'Check this')}>
        Warning
      </button>
      
      <button onClick={() => toast.info('Info', 'New feature available')}>
        Info
      </button>
    </>
  );
}
```

---

## 5️⃣ **PULL TO REFRESH**

```tsx
import { PullToRefresh } from '@/components/PullToRefresh';

function MyList() {
  const [data, setData] = useState([]);
  
  const refreshData = async () => {
    const newData = await fetch('/api/data');
    setData(newData);
  };

  return (
    <PullToRefresh onRefresh={refreshData} threshold={80}>
      <div>
        {data.map(item => <Item key={item.id} {...item} />)}
      </div>
    </PullToRefresh>
  );
}
```

---

## 6️⃣ **SWIPEABLE CARD**

```tsx
import { SwipeableCard } from '@/components/SwipeableCard';

function ProfileCard({ profile, onLike, onPass, onSuperLike, onMessage }) {
  return (
    <SwipeableCard
      onSwipeRight={onLike}
      onSwipeLeft={onPass}
      onSwipeUp={onSuperLike}
      onSwipeDown={onMessage}
      threshold={100}
      showHints={true}
    >
      <div className="bg-white rounded-2xl p-6">
        <img src={profile.avatar} alt={profile.name} />
        <h2>{profile.name}</h2>
        <p>{profile.bio}</p>
      </div>
    </SwipeableCard>
  );
}
```

---

## 7️⃣ **RESPONSIVE GRID**

```tsx
// Product Grid - 1 mobile, 2 tablet, 3 desktop
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
  {products.map(product => <ProductCard key={product.id} {...product} />)}
</div>

// Stats Grid - 2 mobile, 4 desktop
<div className="grid grid-cols-2 md:grid-cols-4 gap-3">
  <StatCard title="Users" value="12.5K" />
  <StatCard title="Revenue" value="₹145K" />
  <StatCard title="Active" value="8.2K" />
  <StatCard title="Health" value="99.8%" />
</div>

// Image Grid - 2 mobile, 3 tablet, 6 desktop
<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
  {images.map(img => <ImageCard key={img.id} {...img} />)}
</div>
```

---

## 8️⃣ **RESPONSIVE BUTTON**

```tsx
// Full width mobile, auto desktop
<button className="
  w-full sm:w-auto
  bg-gradient-to-r from-purple-600 to-pink-600
  hover:from-purple-700 hover:to-pink-700
  text-white
  px-6 md:px-8
  py-3 md:py-4
  rounded-xl
  font-bold
  text-sm md:text-base
  shadow-lg
  transition-all
  active:scale-95
">
  Click Me
</button>

// With haptic
import { haptics } from '@/utils/haptics';

<button onClick={() => {
  haptics.impact('medium');
  handleClick();
}}>
  Tap Me
</button>
```

---

## 9️⃣ **RESPONSIVE TYPOGRAPHY**

```tsx
// Heading
<h1 className="text-2xl md:text-4xl lg:text-6xl font-bold text-white">
  Welcome
</h1>

// Subheading
<h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
  Dashboard
</h2>

// Body text
<p className="text-sm md:text-base lg:text-lg text-gray-300">
  Lorem ipsum dolor sit amet consectetur adipisicing elit.
</p>

// Small text
<span className="text-xs md:text-sm text-gray-400">
  Last updated 2 hours ago
</span>
```

---

## 🔟 **BOTTOM NAVIGATION**

```tsx
import { motion } from 'motion/react';
import { Home, Users, Radio, Gamepad2, MessageCircle } from 'lucide-react';

const navItems = [
  { id: 'home', icon: Home, label: 'Home', color: 'from-purple-500 to-pink-500' },
  { id: 'browse', icon: Users, label: 'Browse', color: 'from-blue-500 to-cyan-500' },
  { id: 'live', icon: Radio, label: 'Live', color: 'from-red-500 to-pink-500' },
  { id: 'games', icon: Gamepad2, label: 'Games', color: 'from-green-500 to-emerald-500' },
  { id: 'chat', icon: MessageCircle, label: 'Chat', color: 'from-yellow-500 to-orange-500' },
];

function BottomNav({ activeTab, onChange }) {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-gray-900 border-t border-white/10">
      <div className="flex items-center justify-around px-2 py-2 safe-area-bottom">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <motion.button
              key={item.id}
              onClick={() => onChange(item.id)}
              className="relative flex flex-col items-center flex-1 py-2"
              whileTap={{ scale: 0.9 }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl"
                />
              )}
              
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-1 ${
                isActive ? `bg-gradient-to-br ${item.color}` : 'bg-white/5'
              }`}>
                <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
              </div>
              
              <span className={`text-[10px] ${isActive ? 'text-white' : 'text-gray-500'}`}>
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
```

---

## 1️⃣1️⃣ **SLIDE MENU**

```tsx
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';

function SlideMenu({ isOpen, onClose, children }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
          
          {/* Menu */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 left-0 bottom-0 w-72 bg-gray-900 z-50 overflow-y-auto"
          >
            <div className="p-4">
              <button onClick={onClose} className="mb-4">
                <X className="w-6 h-6 text-white" />
              </button>
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
```

---

## 1️⃣2️⃣ **PAGE TRANSITION**

```tsx
import { motion, AnimatePresence } from 'motion/react';

function PageContainer({ activeTab, children }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.2 }}
        className="h-full"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
```

---

## 1️⃣3️⃣ **RESPONSIVE CARD**

```tsx
<motion.div
  className="
    bg-white/5
    backdrop-blur-xl
    rounded-2xl
    border border-white/10
    p-4 md:p-6
    shadow-2xl
    shadow-purple-500/20
    transition-transform
    hover:scale-105
  "
  whileHover={{ y: -8 }}
  whileTap={{ scale: 0.95 }}
>
  <h3 className="text-lg md:text-xl text-white font-bold">Card Title</h3>
  <p className="text-sm md:text-base text-gray-300 mt-2">
    Card content goes here
  </p>
</motion.div>
```

---

## 1️⃣4️⃣ **PERFORMANCE MONITORING**

```tsx
import { usePerformance } from '@/utils/performanceMonitor';

function PerformanceIndicator() {
  const { fps, memory, level, isGood } = usePerformance();

  return (
    <div className="fixed top-4 right-4 bg-black/80 text-white p-2 rounded-lg text-xs">
      <div>FPS: {fps}</div>
      <div>Memory: {memory}%</div>
      <div>Level: {level}</div>
      <div>Status: {isGood ? '✅ Good' : '⚠️ Poor'}</div>
    </div>
  );
}

// Conditional quality
function VideoPlayer() {
  const { shouldReduceQuality } = usePerformance();
  
  return (
    <video
      src={shouldReduceQuality() ? 'low-quality.mp4' : 'high-quality.mp4'}
      controls
    />
  );
}
```

---

## 1️⃣5️⃣ **SAFE AREA CLASSES**

```tsx
// Top safe area (for iOS notch)
<div className="safe-area-top">
  <Header />
</div>

// Bottom safe area (for iOS home indicator)
<div className="safe-area-bottom">
  <BottomNav />
</div>

// All sides
<div className="safe-area-top safe-area-bottom safe-area-left safe-area-right">
  <Content />
</div>
```

---

## 1️⃣6️⃣ **COMMON PATTERNS**

### Modal/Dialog:
```tsx
<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogContent className="
    max-w-full h-full 
    lg:max-w-2xl lg:h-auto 
    lg:rounded-2xl
  ">
    <DialogHeader>
      <DialogTitle className="text-lg md:text-xl">Title</DialogTitle>
    </DialogHeader>
    {/* Content */}
  </DialogContent>
</Dialog>
```

### Input:
```tsx
<input
  type="text"
  className="
    w-full
    bg-white/5
    border border-white/10
    rounded-xl
    px-4 py-3
    text-white
    text-base
    focus:outline-none
    focus:ring-2
    focus:ring-purple-500
  "
  placeholder="Enter text..."
/>
```

### Avatar:
```tsx
<Avatar className="w-9 h-9 md:w-12 md:h-12 lg:w-16 lg:h-16 border-2 border-purple-500">
  <AvatarImage src={user.avatar} />
  <AvatarFallback className="bg-gradient-to-br from-purple-600 to-pink-600 text-white">
    {user.name[0]}
  </AvatarFallback>
</Avatar>
```

### Badge:
```tsx
<Badge className="
  absolute -top-1 -right-1
  w-5 h-5 p-0
  flex items-center justify-center
  bg-red-500 text-white
  text-xs
">
  3
</Badge>
```

---

## 📱 **QUICK CHECKLIST**

When creating a new mobile component:

- [ ] Use fixed viewport container
- [ ] Add safe area classes
- [ ] Make responsive (mobile → tablet → desktop)
- [ ] Add touch feedback (haptics)
- [ ] Minimum 44px touch targets
- [ ] Test on multiple devices
- [ ] Add loading states
- [ ] Add error states
- [ ] Optimize images
- [ ] Test performance

---

## 🎨 **COMMON CLASSES**

```css
/* Container */
.mobile-container {
  @apply fixed inset-0 overflow-hidden bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900;
}

/* Glassmorphism */
.glass {
  @apply bg-white/5 backdrop-blur-xl border border-white/10;
}

/* Button */
.btn-primary {
  @apply bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-6 py-3 rounded-xl font-bold transition-all active:scale-95;
}

/* Card */
.card {
  @apply bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-4 md:p-6 shadow-2xl;
}

/* Gradient Text */
.gradient-text {
  @apply bg-gradient-to-r from-purple-200 to-pink-200 bg-clip-text text-transparent;
}
```

---

## 🚀 **READY TO USE!**

All code examples are production-ready and can be copy-pasted directly into your components!

**Happy coding! 🎉**
