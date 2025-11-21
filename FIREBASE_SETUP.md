# How to Connect to a Real Firebase Project

Follow these steps to connect your Zamzom website to a real Firebase backend.

## 1. Create a Firebase Project
1. Go to the [Firebase Console](https://console.firebase.google.com/).
2. Click **"Add project"** or **"Create a project"**.
3. Enter a name (e.g., `zamzom-shop`) and click **Continue**.
4. Disable Google Analytics for now (simpler setup) and click **Create project**.
5. Wait for it to be ready and click **Continue**.

## 2. Register Your App
1. In the project overview, click the **Web icon** (</>) to add a web app.
2. Give it a nickname (e.g., `Zamzom Web`).
3. Click **Register app**.
4. You will see a code block with `firebaseConfig`. **Copy the content inside `const firebaseConfig = { ... };`**.

## 3. Update Code
1. Open the file `d:/Zamzom/src/services/firebase.js` in your editor.
2. Replace the placeholder `firebaseConfig` object with the one you copied.

Example of what it should look like:
```javascript
const firebaseConfig = {
  apiKey: "AIzaSyDOCAbC...",
  authDomain: "zamzom-shop.firebaseapp.com",
  projectId: "zamzom-shop",
  storageBucket: "zamzom-shop.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

## 4. Enable Authentication
1. In the Firebase Console left menu, click **Build** > **Authentication**.
2. Click **Get started**.
3. Select **Email/Password** from the Sign-in method list.
4. Enable the **Email/Password** switch and click **Save**.

## 5. Enable Firestore Database
1. In the left menu, click **Build** > **Firestore Database**.
2. Click **Create database**.
3. Choose a location (e.g., `nam5 (us-central)` or one closer to India if available like `asia-south1`).
4. Start in **Test mode** (for development) and click **Create**.

## 6. Enable Storage (Optional for now)
1. In the left menu, click **Build** > **Storage**.
2. Click **Get started**, choose **Test mode**, and click **Done**.

Once you have done these steps, your website will be connected to the real backend! You can try signing up a new user on your localhost website.
