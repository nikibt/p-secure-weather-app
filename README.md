# P-Secure Weather App

A simple weather application that allows users to search for locations, view current weather data, and interact with a map to select locations. The app uses OpenWeatherMap for weather data and Leaflet for map functionality.

## Features

- Search for locations and view their weather
- Interactive map to select a location by clicking
- Weather details include temperature, wind speed, and description
- Toggle between Celsius/Fahrenheit and m/s/mph
- Responsive design for desktop and mobile
- Remembers last selected location

## Setup Instructions

1. **Clone the repository:**

   ```sh
   git clone https://github.com/nikibt/p-secure-weather-app.git
   cd p-secure-weather-app
   ```

2. **Install dependencies:**

   ```sh
   npm install
   ```

3. **Set up environment variables:**
   - Create a `.env` file in the root directory.
   - Add your OpenWeatherMap API key:
     ```
     VITE_OPENWEATHERMAP_API_KEY=your_api_key_here
     ```

4. **Run the development server:**

   ```sh
   npm run dev
   ```

5. **Open the app:**
   - Visit [http://localhost:5173](http://localhost:5173) in your browser.

## Build for Production

```sh
npm run build
```

## Technologies Used

- React
- TypeScript
- Vite
- Leaflet (react-leaflet)
- Tailwind CSS
- OpenWeatherMap API

## License

MIT
