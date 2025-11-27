# How to Add Your OpenWeatherMap API Key

## Step 1: Get Your Free API Key

1. **Visit OpenWeatherMap**: Go to https://openweathermap.org/api
2. **Sign Up**: Click "Sign Up" button (top right)
   - It's completely FREE
   - No credit card required
   - Takes 2 minutes to sign up
3. **Verify Email**: Check your email and click the verification link
4. **Get API Key**: 
   - Go to https://home.openweathermap.org/api_keys
   - Click "Create" or "Generate" button
   - Give it a name (e.g., "Weather Dashboard")
   - **Copy your API key** (it looks like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

## Step 2: Add API Key to Your Project

1. **Open the file**: `src/config/api.ts` in your code editor
2. **Find this line** (line 5):
   ```typescript
   export const WEATHER_API_KEY = 'YOUR_API_KEY';
   ```
3. **Replace** `'YOUR_API_KEY'` with your actual API key
4. **Save** the file (Ctrl+S or Cmd+S)

## Example

**Before:**
```typescript
export const WEATHER_API_KEY = 'YOUR_API_KEY';
```

**After (with your actual key):**
```typescript
export const WEATHER_API_KEY = 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6';
```

## Step 3: Test It

1. The app will automatically reload
2. The error message will disappear
3. Try searching for a city (e.g., "London", "New York")
4. Weather data should now appear!

## Important Notes

- ⏱️ **Activation Time**: API key usually activates within 10-15 minutes after creation
- 🔄 **Free Tier**: 60 API calls per minute (more than enough for personal use)
- 💰 **Cost**: Completely free, no credit card needed
- 🔒 **Keep it Safe**: Don't share your API key publicly or commit it to public repositories

## Troubleshooting

**If search still doesn't work after adding API key:**
1. Wait 10-15 minutes (key needs to activate)
2. Make sure you copied the entire key (no spaces)
3. Make sure the key is inside quotes: `'your-key-here'`
4. Check browser console (F12) for any errors
5. Try refreshing the page (Ctrl+R or F5)


