# Weather App

A simple, responsive weather app. Search by city name, get temperature, conditions, humidity, and wind speed. Includes spelling correction (e.g. "nowyork" → "New York") and clear errors for unknown cities.

## Features

- Search weather by city name
- Temperature, weather description, humidity, wind speed
- Spelling correction (fuzzy matching for common city names)
- Loading state and clear "Undefined" messages for invalid or unknown cities
- Responsive layout for mobile and desktop
- No build step — plain HTML, CSS, and JavaScript

## Setup

1. **Clone or download** this repo.

2. **Get an OpenWeather API key** (free):
   - Go to [OpenWeatherMap API](https://openweathermap.org/api)
   - Sign up and create an API key

3. **Add your API key** (so it’s never committed to GitHub):
   - Copy `config.example.js` to `config.js`.
   - Open `config.js` and replace `YOUR_OPENWEATHER_API_KEY` with your key.
   - `config.js` is in `.gitignore`, so your key will **never** be pushed to GitHub.

4. **Open the app**:
   - Double-click `index.html`, or
   - Run a local server from the project folder, e.g.:
     ```bash
     npx http-server .
     ```
     Then open the URL shown (e.g. `http://127.0.0.1:8080`).

## Project structure

```
weather/
├── index.html        # Main page
├── style.css         # Styles
├── app.js            # Logic and API calls
├── config.example.js # Example config (copy to config.js and add your key)
├── config.js         # Your key lives here — not committed (in .gitignore)
├── images/          # Icons (search, weather icons, humidity, wind)
└── README.md
```

## Tech

- [OpenWeatherMap API](https://openweathermap.org/api) for weather data
- [Fuse.js](https://fusejs.io/) (CDN) for fuzzy city-name matching

## License

MIT (or your choice).
