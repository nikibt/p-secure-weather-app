# P-Secure Weather App

A simple weather application that allows users to search for locations, view current weather data, and interact with a map to select locations. The app uses OpenWeatherMap for weather data and Leaflet for map functionality.

## Features

- Search for locations and view their weather
- Interactive map to select a location by clicking
- Weather details include temperature, wind speed, and description
- Toggle between Celsius/Fahrenheit and m/s/mph
- Responsive design for desktop and mobile
- Remembers last selected location

## Building Approach

### 1. Project Structure

The codebase is organized for clarity and scalability. Source files are placed in the `src/` directory, with subfolders for components, API logic, assets, and TypeScript interfaces.

### 2. Tech Stack

The app is built using React for the UI, TypeScript for type safety, and Vite for fast development and builds. Styling is managed with CSS.

### 3. Component Design

The UI is divided into reusable components:

- `SearchForm`: Handles user input for location queries.
- `WeatherDisplay`: Shows weather data fetched from the API.
- `WeatherMap`: Displays a map with weather information.

### 4. API Integration

Weather data is fetched from the OpenWeatherMap API using a dedicated module in `src/api/open-weather-map.tsx`. API responses are typed for reliability.

### 5. State Management

React hooks (`useState`, `useEffect`) are used to manage application state and side effects, ensuring a responsive UI.

TanStack Query is also used for efficient data management and caching, enabling automatic updates and minimizing unnecessary API calls.

### 6. Styling

Global styles are defined in CSS files, allowing for a clean and consistent look and tailwindcss has been used for component level styling.

### 7. Responsiveness

Usually I would start building an app with a mobile first approach. However in this case I was not sure if the app should be responsive as it was not a requirement for the assignment so it was initially just build for desktop. After finishing the desktop version though I felt it was incomplete without a mobile version, so it was added in the end.

### 8. Security & Best Practices

API keys are handled securely and not exposed in the frontend code. TypeScript enforces type safety, and ESLint is used for code quality.

### 9. Build & Deployment

Vite is used for building and serving the app. The project is ready for deployment to static hosting platforms.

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

   NOTE: The API key to use for the openweathermap will be provided separately in an email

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
