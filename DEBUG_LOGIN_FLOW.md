# 🐛 DEBUG LOGIN FLOW - Step by Step

## 🎯 **How to Debug the Login Issue**

### **Step 1: Open Browser Console**
1. Press **F12** to open DevTools
2. Go to **Console** tab
3. Clear console (click 🚫 icon)
4. Keep it open

---

### **Step 2: Attempt Login**
1. Enter credentials:
   ```
   Email: user@sapphirelive.com
   Password: demo123456
   ```
2. Click "Sign In"
3. **Watch the console carefully!**

---

### **Step 3: Check Console Logs**

You should see logs in this order:

#### **✅ Expected Flow (Working):**

```
1. 🔍 Current state: { appState: 'login', isAuthenticated: false, currentUser: null }
2. 📄 Rendering EnhancedAuthScreen

[User clicks Sign In]

3. 🔐 handleAuthSuccess called with: { user: {...}, session: {...} }
4. 📊 User data: { id: '...', email: 'user@sapphirelive.com', ... }
5. ✅ Setting currentUser: { ... }
6. ✅ Setting isAuthenticated to true
7. ✅ Setting appState to app
8. 🎉 Auth success complete!

[Component re-renders]

9. 🔍 Current state: { appState: 'app', isAuthenticated: true, currentUser: {...} }
10. 📄 Rendering AuthenticatedApp with user: { ... }
11. 🔄 AuthenticatedApp: Loading session for user: { ... }
12. 🔑 Access token loaded: demo_token_...
13. ✅ Setting currentUser from props: { ... }

[Dashboard appears! 🎉]
```

#### **❌ Error Flow (Broken):**

```
1. 🔍 Current state: { appState: 'login', isAuthenticated: false, currentUser: null }
2. 📄 Rendering EnhancedAuthScreen

[User clicks Sign In]

3. 🔐 handleAuthSuccess called with: { user: {...}, session: {...} }
4. 📊 User data: { id: '...', email: 'user@sapphirelive.com', ... }
5. ✅ Setting currentUser: { ... }
6. ✅ Setting isAuthenticated to true
7. ✅ Setting appState to app
8. 🎉 Auth success complete!

[Component re-renders]

9. 🔍 Current state: { appState: 'app', isAuthenticated: true, currentUser: {...} }
10. 📄 Rendering AuthenticatedApp with user: { ... }

❌ [THEN ONE OF THESE ERRORS]

Option A - AuthenticatedApp fails to load:
11. ❌ Failed to load session: [error]
12. 🚪 Logging out due to failed verification

Option B - State gets reset somehow:
11. 🔍 Current state: { appState: 'login', isAuthenticated: false, currentUser: null }
12. 📄 Rendering EnhancedAuthScreen

[Back to login page 😢]
```

---

### **Step 4: Check localStorage**

While console is open, type:

```javascript
// Check session
localStorage.getItem('sapphire_session')

// Check user
localStorage.getItem('sapphire_user')
```

#### **✅ Expected Result:**
```javascript
// Session should be:
{"access_token":"demo_token_1735...","refresh_token":"demo_token_1735...","expires_in":3600,...}

// User should be:
{"id":"user_1735...","email":"user@sapphirelive.com","name":"Demo User","role":"user",...}
```

#### **❌ If null:**
```javascript
null  // ← This means login didn't save to localStorage!
```

---

### **Step 5: Check Network Requests**

In DevTools:
1. Go to **Network** tab
2. Click "Sign In"
3. Look for these requests:

#### **Request 1: POST /auth/signin**
```
URL: https://[project].supabase.co/functions/v1/make-server-144dce42/auth/signin
Method: POST
Status: 200 ✅

Request Body:
{
  "email": "user@sapphirelive.com",
  "password": "demo123456"
}

Response:
{
  "success": true,
  "session": {
    "access_token": "demo_token_...",
    ...
  },
  "user": {
    "id": "user_...",
    "email": "user@sapphirelive.com",
    "name": "Demo User",
    "role": "user"
  }
}
```

**❌ If status is NOT 200:** Something is wrong with the backend!

---

### **Step 6: Check Application State**

In Console, after attempting login:

```javascript
// Check React state (this won't work, but check the logs)
// Look for: 🔍 Current state: { ... }

// The state should show:
{
  appState: 'app',           // ← Should be 'app', NOT 'login'
  isAuthenticated: true,     // ← Should be true
  currentUser: { ... }       // ← Should have user object
}
```

---

## 🔧 **Common Issues & Solutions**

### **Issue 1: currentUser is null**

**Symptoms:**
```javascript
🔍 Current state: { appState: 'app', isAuthenticated: true, currentUser: null }
```

**Cause:** `handleAuthSuccess` isn't setting `currentUser` properly

**Solution:** Check if user data is valid in handleAuthSuccess logs

---

### **Issue 2: appState goes back to 'login'**

**Symptoms:**
```javascript
🔍 Current state: { appState: 'login', isAuthenticated: false, currentUser: null }
```

**Cause:** Something is calling `handleLogout()` or setting state back to login

**Solution:** Look for "🚪 Logging out" in console logs

---

### **Issue 3: AuthenticatedApp not rendering**

**Symptoms:**
```javascript
// No logs after:
✅ Setting appState to app

// Missing:
📄 Rendering AuthenticatedApp
```

**Cause:** Condition `appState === 'app' && isAuthenticated && currentUser` is false

**Solution:** Check which part is false in the state logs

---

### **Issue 4: localStorage is empty**

**Symptoms:**
```javascript
localStorage.getItem('sapphire_session') // null
localStorage.getItem('sapphire_user')    // null
```

**Cause:** EnhancedAuthScreen isn't saving data after successful signin

**Solution:** Check if /auth/signin request was successful (Status 200)

---

### **Issue 5: Backend /auth/signin fails**

**Symptoms:**
```
POST /auth/signin
Status: 401 or 500
Response: { "error": "..." }
```

**Cause:** Backend isn't recognizing demo credentials

**Solution:** Check backend logs (server console)

---

## 📋 **Debugging Checklist**

Run through this checklist:

- [ ] Console shows "🔐 handleAuthSuccess called"
- [ ] Console shows "✅ Setting currentUser"
- [ ] Console shows "✅ Setting isAuthenticated to true"
- [ ] Console shows "✅ Setting appState to app"
- [ ] Console shows "📄 Rendering AuthenticatedApp"
- [ ] Console shows "🔄 AuthenticatedApp: Loading session"
- [ ] localStorage has 'sapphire_session'
- [ ] localStorage has 'sapphire_user'
- [ ] Network tab shows POST /auth/signin with status 200
- [ ] State shows appState: 'app'
- [ ] State shows isAuthenticated: true
- [ ] State shows currentUser: { ... }

**If ALL are checked:** Login should work! 🎉

**If ANY are unchecked:** That's where the problem is!

---

## 🚨 **Emergency Fallback**

If nothing works, try this manual test:

```javascript
// In console, manually set the state:
localStorage.setItem('sapphire_session', JSON.stringify({
  access_token: 'demo_token_test',
  refresh_token: 'demo_token_test',
  expires_in: 3600,
  token_type: 'bearer'
}));

localStorage.setItem('sapphire_user', JSON.stringify({
  id: 'user_test',
  email: 'user@sapphirelive.com',
  name: 'Test User',
  role: 'user'
}));

// Reload page
location.reload();
```

**If this works:** The issue is in the signin flow  
**If this doesn't work:** The issue is in App.tsx state management

---

## 📞 **Report Back With:**

1. **Console logs** (copy/paste entire log sequence)
2. **localStorage values** (copy/paste)
3. **Network response** for /auth/signin (copy/paste)
4. **Last state shown** in console before issue
5. **Any error messages** in red

This will help identify exactly where the flow is breaking!

---

Built with ❤️ for debugging Sapphire Live  
**© 2024 - Debug Guide**
