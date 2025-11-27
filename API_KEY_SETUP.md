# How to Get Your OpenWeatherMap API Key

## Step 1: Sign Up for Free API Key

1. Go to https://openweathermap.org/api
2. Click on "Sign Up" or "Sign In" if you already have an account
3. Create a free account (it's completely free!)
4. After signing up, go to your API keys section: https://home.openweathermap.org/api_keys

## Step 2: Generate API Key

1. Click "Create" or "Generate" to create a new API key
2. Give it a name (e.g., "Weather Dashboard")
3. Copy the generated API key (it will look like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

## Step 3: Add API Key to Your Project

1. Open `src/config/api.ts` in your project
2. Replace `'YOUR_API_KEY'` with your actual API key
3. Save the file
4. The app will automatically reload and work!

## Example:

```typescript
export const WEATHER_API_KEY = 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6';
```

## Note:
- Free tier allows 60 calls per minute
- No credit card required
- API key is usually activated within 10 minutes


