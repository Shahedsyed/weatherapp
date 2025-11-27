# Quick Fix: Search Not Working

## The Problem
The search button is not working because the **API Key is missing**. The search functionality itself works, but it can't fetch weather data without an API key.

## Solution: Add Your API Key

### Step 1: Get Your Free API Key
1. Visit: https://openweathermap.org/api
2. Click **"Sign Up"** (it's free, no credit card needed)
3. After signing up, go to: https://home.openweathermap.org/api_keys
4. Click **"Create"** or **"Generate"** to create a new API key
5. **Copy** your API key (it looks like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

### Step 2: Add API Key to Your Project
1. Open the file: `src/config/api.ts`
2. Find this line:
   ```typescript
   export const WEATHER_API_KEY = 'YOUR_API_KEY';
   ```
3. Replace `'YOUR_API_KEY'` with your actual API key:
   ```typescript
   export const WEATHER_API_KEY = 'your-actual-api-key-here';
   ```
4. **Save** the file
5. The app will automatically reload

### Step 3: Test the Search
1. Type a city name in the search bar (e.g., "London", "New York", "Tokyo")
2. Click the search button (magnifying glass icon)
3. Weather data should now appear!

## Example
If your API key is `abc123xyz789`, your `src/config/api.ts` should look like:

```typescript
export const WEATHER_API_KEY = 'abc123xyz789';
export const WEATHER_API_BASE_URL = 'https://api.openweathermap.org/data/2.5';
```

## Note
- The API key usually activates within 10-15 minutes after creation
- Free tier allows 60 API calls per minute (more than enough for personal use)
- No credit card required for the free tier


