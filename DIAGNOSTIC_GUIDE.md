# 🔍 Diagnostic Guide - Troubleshooting

## Quick Error Diagnosis

If you're experiencing errors, follow this guide:

---

## 1️⃣ **Check Console Errors**

### How to Check:
1. Open browser (Chrome/Firefox/Safari)
2. Press `F12` or `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac)
3. Go to **Console** tab
4. Look for red errors

### Common Errors:

#### Error: "Module not found"
```
✅ Solution: Package is installed
- Check package.json for the module
- Run: npm install (if needed)
```

#### Error: "Cannot read property of undefined"
```
✅ Solution: Error Boundary will catch this
- Page will show error screen
- Click "Refresh Page" button
```

#### Error: "Failed to fetch"
```
✅ Solution: Check network connection
- Verify internet is working
- Check Supabase is accessible
- Try again in a few moments
```

---

## 2️⃣ **Test Login Flow**

### Step-by-Step Test:

**Test 1: Demo User Login**
```
1. Open app
2. See login screen
3. Click "Demo User Login" button (bottom)
4. Wait 2-3 seconds
5. Should see user dashboard

✅ Expected: Login successful
❌ If Error: Check console for details
```

**Test 2: Demo Agent Login**
```
1. Logout if needed
2. Click "Demo Agent Login" button
3. Wait 2-3 seconds
4. Should see agent dashboard

✅ Expected: Login successful
❌ If Error: Demo account creation may have failed
```

**Test 3: Manual Login**
```
1. Enter: user@sapphirechat.com
2. Password: password123
3. Select "User" tab
4. Click "Sign In"

✅ Expected: Login successful
❌ If Error: Account may not exist yet
```

---

## 3️⃣ **Check API Connection**

### Test Supabase Connection:

Open browser console and run:
```javascript
// Test API
fetch('https://iblagwwfjekcjrxkzhof.supabase.co/rest/v1/')
  .then(r => r.json())
  .then(d => console.log('✅ Supabase OK:', d))
  .catch(e => console.error('❌ Supabase Error:', e));
```

### Expected Result:
- ✅ Should see response data
- ❌ If error: Check internet connection

---

## 4️⃣ **Check Component Loading**

### Test Each Component:

**User Dashboard:**
```
1. Login as User
2. Check tabs:
   - Agents (should show agent cards)
   - Games (should show games profile)
   - Profile (should show user info)
   
✅ All tabs should load
❌ If blank: Check console for errors
```

**Agent Dashboard:**
```
1. Login as Agent
2. Check tabs:
   - Calls (should show call stats)
   - Games (should show earnings)
   - Performance (should show metrics)
   
✅ All tabs should load
❌ If blank: Check console for errors
```

**Admin Panel:**
```
1. Login as Admin
2. Check tabs:
   - Dashboard (should show overview)
   - Users (should show user list)
   - Revenue (should show earnings)
   
✅ All tabs should load
❌ If blank: Check console for errors
```

---

## 5️⃣ **Mobile Testing**

### Test Responsive Design:

**Desktop Test:**
```
1. Open app in desktop browser
2. Check all features work
3. Resize window to smaller size
4. Should adapt to mobile layout

✅ Expected: Smooth responsive behavior
```

**Mobile Test:**
```
1. Open on mobile device or use DevTools device emulation
2. Check touch interactions
3. Verify all buttons are touchable
4. Test navigation

✅ Expected: Touch-friendly interface
```

---

## 6️⃣ **Error Recovery Test**

### Test Error Boundary:

**Simulate Error (Development Only):**
```javascript
// In browser console
throw new Error("Test error");
```

**Expected Behavior:**
```
1. Error boundary catches error
2. Shows error screen
3. Displays error message
4. Provides "Refresh Page" button
5. Clicking refresh reloads app

✅ Should see friendly error screen
❌ If blank screen: Error boundary not working
```

---

## 7️⃣ **Performance Check**

### Check Load Times:

**Open DevTools Network Tab:**
```
1. Press F12
2. Go to Network tab
3. Refresh page (Ctrl+R)
4. Watch resources load

✅ Expected: All files load < 3 seconds
⚠️  Warning: Some files > 5 seconds
❌ Error: Files fail to load
```

### Check Memory Usage:
```
1. Press F12
2. Go to Performance tab
3. Click "Record"
4. Navigate around app
5. Stop recording
6. Check memory graph

✅ Expected: Stable memory usage
⚠️  Warning: Memory increasing steadily
```

---

## 8️⃣ **Data Flow Test**

### Test State Management:

**Test Credits:**
```
1. Login as User
2. Check credits display (top right)
3. Simulate spending (future feature)
4. Credits should update

✅ Expected: Real-time updates
```

**Test Navigation:**
```
1. Click different tabs
2. State should persist
3. No data loss
4. Smooth transitions

✅ Expected: Seamless navigation
```

---

## 9️⃣ **Common Issues & Fixes**

### Issue: "White Screen"
```
Possible Causes:
1. JavaScript error
2. Component crash
3. Missing dependency

Fix:
1. Open console (F12)
2. Look for red errors
3. Read error message
4. Error boundary should catch it
5. Click "Refresh Page"
```

### Issue: "Login Button Not Working"
```
Possible Causes:
1. API not responding
2. Network error
3. Supabase down

Fix:
1. Check console for errors
2. Check network tab for failed requests
3. Wait and try again
4. Use demo login buttons
```

### Issue: "Tabs Not Loading"
```
Possible Causes:
1. Component error
2. Missing data
3. TypeScript error

Fix:
1. Check console for errors
2. Error boundary should show error
3. Try refreshing page
4. Try different tab
```

### Issue: "Slow Performance"
```
Possible Causes:
1. Too many components
2. Memory leak
3. Large data sets

Fix:
1. Close other tabs
2. Refresh page
3. Clear browser cache
4. Try incognito mode
```

---

## 🔟 **Advanced Debugging**

### React DevTools:
```
1. Install React DevTools extension
2. Open DevTools (F12)
3. Go to "Components" tab
4. Inspect component tree
5. Check props and state

✅ Helps identify component issues
```

### Network Debugging:
```
1. Open Network tab
2. Filter by "XHR" or "Fetch"
3. Look for API calls
4. Check request/response
5. Look for errors

✅ Helps identify API issues
```

### Performance Profiling:
```
1. Open Performance tab
2. Start recording
3. Interact with app
4. Stop recording
5. Analyze flame graph

✅ Helps identify bottlenecks
```

---

## 📊 Health Check Script

### Run in Console:
```javascript
// Sapphire Chat Health Check
console.log('🔍 Running Health Check...\n');

// 1. Check React
console.log('React Version:', React.version || '❌ Not loaded');

// 2. Check Contexts
console.log('Translation Context:', typeof useTranslation === 'function' ? '✅' : '❌');

// 3. Check Local Storage
console.log('Access Token:', localStorage.getItem('accessToken') ? '✅ Present' : '⚠️ Missing');
console.log('User ID:', localStorage.getItem('userId') ? '✅ Present' : '⚠️ Missing');

// 4. Check API
fetch('https://iblagwwfjekcjrxkzhof.supabase.co/rest/v1/')
  .then(() => console.log('API Connection:', '✅ OK'))
  .catch(() => console.log('API Connection:', '❌ Failed'));

// 5. Check Components
console.log('\n✅ Health Check Complete!');
```

---

## 🎯 Quick Fixes

### Fix 1: Clear Everything
```bash
1. Clear browser cache (Ctrl+Shift+Del)
2. Clear local storage (DevTools > Application > Clear)
3. Close all tabs
4. Restart browser
5. Open app again
```

### Fix 2: Reset Login
```bash
1. Logout
2. Clear local storage
3. Close tab
4. Open new tab
5. Login again
```

### Fix 3: Force Refresh
```bash
1. Hold Ctrl+Shift (Windows) or Cmd+Shift (Mac)
2. Click Refresh button
3. Or press Ctrl+Shift+R / Cmd+Shift+R
```

---

## 📞 Support Checklist

### Before Asking for Help:

- [ ] Checked console for errors
- [ ] Tried demo login
- [ ] Tested in incognito mode
- [ ] Cleared cache
- [ ] Refreshed page
- [ ] Read error message
- [ ] Checked network tab
- [ ] Tried different browser

### Information to Provide:

1. **Error Message**: Copy exact text
2. **Console Output**: Screenshot console
3. **Steps to Reproduce**: Detailed steps
4. **Browser**: Chrome/Firefox/Safari + version
5. **Device**: Desktop/Mobile + OS
6. **Network**: WiFi/4G/5G speed

---

## ✅ Everything Working?

If all tests pass:
```
✅ Console: No red errors
✅ Login: Demo accounts work
✅ Navigation: All tabs load
✅ Mobile: Touch-friendly
✅ Performance: Fast loading
✅ Error Recovery: Boundary working

🎉 Your app is healthy!
```

---

## 🚨 Still Having Issues?

### Emergency Reset:
```javascript
// Run in console
localStorage.clear();
sessionStorage.clear();
location.reload();
```

### Nuclear Option:
```bash
1. Close browser completely
2. Clear ALL browser data
3. Restart computer
4. Open browser fresh
5. Navigate to app
6. Try demo login
```

---

## 📚 Reference Links

### Documentation:
- React Docs: https://react.dev
- Vite Docs: https://vitejs.dev
- Tailwind CSS: https://tailwindcss.com
- Supabase Docs: https://supabase.com/docs

### Tools:
- Chrome DevTools: F12
- React DevTools: Browser extension
- Network Monitor: DevTools Network tab
- Performance Profiler: DevTools Performance tab

---

**Your diagnostic toolkit is ready!** 🔧

Use this guide anytime you encounter issues. Most problems can be solved by:
1. Checking the console
2. Reading the error
3. Refreshing the page

**The Error Boundary will catch and display most errors automatically!** ✅

