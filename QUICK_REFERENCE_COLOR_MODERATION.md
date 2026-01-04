# ⚡ QUICK REFERENCE - Colors & Moderation

---

## 🎨 COLOR SYSTEM

### Import
```typescript
import { useColors, useUIColor, useGlassmorphism } from './hooks/useColors';
```

### Use Colors
```typescript
const colors = useColors();

// Background
<div style={{ background: colors.background.primary }}>

// Gradient
<div style={{ background: colors.gradients.primary }}>

// Text
<p style={{ color: colors.text.primary }}>

// RGBA
<div style={{ background: colors.rgba('#a855f7', 0.5) }}>
```

### UI Colors
```typescript
const button = useUIColor('button');

<button style={{
  background: button.primary.bg,
  color: button.primary.text
}}>
```

### Glassmorphism
```typescript
const glass = useGlassmorphism();

<div style={glass.medium}>
  Glass effect!
</div>
```

---

## 🛡️ MODERATION BOT

### Import
```typescript
import { useStreamModeration } from './hooks/useContentModeration';
import { ModerationDashboard } from './components/moderation/ModerationDashboard';
```

### Basic Setup
```typescript
const {
  isMonitoring,
  violations,
  healthMetrics,
  startMonitoring,
  stopMonitoring,
  analyzeFrame,
  analyzeAudio,
  analyzeText
} = useStreamModeration(streamId, userId);

// Start monitoring
useEffect(() => {
  startMonitoring();
  return () => stopMonitoring();
}, []);
```

### Analyze Content
```typescript
// Video frame
const result = await analyzeFrame(imageData);

// Audio
const result = await analyzeAudio(audioBlob);

// Text (chat)
const result = await analyzeText(message);

if (result?.isViolation) {
  alert(`⚠️ ${result.details}`);
}
```

### Dashboard
```typescript
<ModerationDashboard 
  streamId={streamId}
  userId={userId}
  onAction={(action) => console.log(action)}
/>
```

---

## 📊 QUICK STATS

### Health Score
```typescript
const { healthMetrics } = useStreamModeration(streamId, userId);

console.log(healthMetrics.streamScore);  // 0-100
console.log(healthMetrics.status);       // 'healthy' | 'warning' | 'critical'
console.log(healthMetrics.totalViolations);
```

### Violations
```typescript
const { violations } = useStreamModeration(streamId, userId);

console.log(violations.length);  // Total count
console.log(violations[0].violation.violationType);  // 'nudity'
console.log(violations[0].violation.confidence);     // 0.85
console.log(violations[0].actionTaken);              // 'end_stream'
```

---

## 🎯 COMMON PATTERNS

### Chamet-Style Card
```typescript
const colors = useColors();
const glass = useGlassmorphism();

<div style={{
  ...glass.medium,
  background: colors.rgba(colors.surface.elevated, 0.5),
  border: `1px solid ${colors.border.medium}`
}}>
  Content
</div>
```

### Protected Live Stream
```typescript
function LiveStream() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { isMonitoring, startMonitoring } = useStreamModeration(streamId, userId);
  
  useVideoModerationMonitor(videoRef, streamId, userId);
  
  useEffect(() => {
    startMonitoring();
  }, []);
  
  return (
    <video ref={videoRef} />
  );
}
```

### Moderated Chat
```typescript
function Chat() {
  const { analyzeText } = useStreamModeration(streamId, userId);
  
  const sendMessage = async (text: string) => {
    const result = await analyzeText(text);
    if (result?.isViolation) {
      alert('⚠️ Message blocked');
      return;
    }
    // Send message
  };
}
```

---

## 🚀 READY!

✅ **Colors:** Auto-adapt to any device  
✅ **Moderation:** Real-time AI protection  
✅ **Easy:** Simple APIs, quick setup  
✅ **Production:** Ready to deploy now  

---

**📖 Full Docs:** `/COLOR_AND_MODERATION_COMPLETE.md`
