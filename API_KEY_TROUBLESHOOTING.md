# API Key Troubleshooting Guide

## Error: "Invalid API Key"

If you're seeing "Invalid API Key" error, here are the most common causes and solutions:

### 1. API Key Not Activated Yet ⏱️
**Most Common Issue!**

OpenWeatherMap API keys take **10-15 minutes** to activate after creation.

**Solution:**
- Wait 10-15 minutes after creating your API key
- Try again after waiting
- Check your email for activation confirmation

### 2. Wrong API Key ❌
**Check if you copied the correct key**

**Solution:**
1. Go to: https://home.openweathermap.org/api_keys
2. Make sure you're copying the **entire** API key (32 characters)
3. No spaces before or after the key
4. Make sure it's inside quotes: `'your-key-here'`

### 3. API Key Not Created Properly 🔑

**Solution:**
1. Go to: https://home.openweathermap.org/api_keys
2. Check if your API key exists
3. If not, click "Create" or "Generate" to create a new one
4. Copy the new key and update `src/config/api.ts`

### 4. Account Not Verified 📧

**Solution:**
1. Check your email inbox
2. Look for OpenWeatherMap verification email
3. Click the verification link
4. Try again after verification

### 5. Free Tier Limitations ⚠️

**Solution:**
- Make sure you're on the free tier (no payment required)
- Free tier allows 60 calls per minute
- If you exceed this, wait a minute and try again

## How to Verify Your API Key

### Test Your API Key Directly:

Open this URL in your browser (replace YOUR_API_KEY with your actual key):
```
https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY&units=metric
```

**If it works:** You'll see JSON weather data
**If it fails:** You'll see an error message explaining the issue

## Quick Checklist

- [ ] API key is 32 characters long
- [ ] API key is inside single quotes: `'your-key'`
- [ ] No spaces in the API key
- [ ] Waited 10-15 minutes after creating the key
- [ ] Email is verified
- [ ] API key exists in your OpenWeatherMap dashboard

## Still Not Working?

1. **Create a new API key:**
   - Go to https://home.openweathermap.org/api_keys
   - Delete the old one (if needed)
   - Create a new one
   - Wait 10-15 minutes
   - Try again

2. **Check OpenWeatherMap FAQ:**
   - https://openweathermap.org/faq#error401

3. **Contact OpenWeatherMap Support:**
   - If the key still doesn't work after 15 minutes

