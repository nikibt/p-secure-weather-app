import { useState } from 'react'
import { type WeatherDisplayProps } from '../interfaces/index'

export function WeatherDisplay({
  weatherData,
  activeMarker,
  isCelsius,
  isWindSpeedMps,
  onTemperatureToggle,
  onWindSpeedToggle,
  isLoading,
  error,
}: WeatherDisplayProps) {
  const [showCoordinates, setShowCoordinates] = useState(false)

  const convertTemperature = (celsius: number) => {
    return isCelsius ? Math.round(celsius) : Math.round((celsius * 9) / 5 + 32)
  }

  const convertWindSpeed = (mps: number) => {
    return isWindSpeedMps ? Math.round(mps) : Math.round(mps * 2.237)
  }

  const getTemperatureColor = (celsius: number) => {
    const roundedCelsius = Math.round(celsius)
    if (roundedCelsius < -10) return '#6b7a99'
    if (roundedCelsius < 0) return '#7b92b3'
    if (roundedCelsius < 10) return '#7fa8c4'
    if (roundedCelsius < 20) return '#8fb399'
    if (roundedCelsius < 30) return '#c9a876'
    if (roundedCelsius < 40) return '#b87a6e'
    return '#a96b6b'
  }

  if (isLoading) return <p className="text-center mt-8">Loading weather...</p>
  if (error)
    return (
      <>
        <p className="text-red-500 mt-8 text-center">
          An error occurred while fetching weather data:
          <br /> {error.message}
          <p>Try reloading the page or enter a new location.</p>
        </p>
      </>
    )
  if (!weatherData) return null

  return (
    <section className="flex flex-col mt-8 md:mt-0 md:justify-center items-center grow">
      <div
        className="w-full p-8 border-2 rounded-lg"
        style={{ borderColor: getTemperatureColor(weatherData.main.temp) }}
      >
        <div className="flex flex-col items-center">
          <h2
            className="text-lg md:text-4xl text-center font-bold cursor-pointer hover:opacity-70 transition-opacity"
            onClick={() => setShowCoordinates(!showCoordinates)}
            title="Click to toggle coordinates"
          >
            {weatherData.name}, {weatherData.sys.country}
          </h2>
          <div className="h-4">
            {showCoordinates && (
              <p className="text-xs text-gray-500 mt-2">
                {activeMarker[0].toFixed(6)}, {activeMarker[1].toFixed(6)}
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-x-12 items-center justify-items-center text-center">
            <p
              className="text-5xl font-bold cursor-pointer hover:opacity-70 transition-opacity"
              style={{ color: getTemperatureColor(weatherData.main.temp) }}
              onClick={onTemperatureToggle}
              title="Click to toggle between Celsius and Fahrenheit"
            >
              {convertTemperature(weatherData.main.temp)}°
              {isCelsius ? 'C' : 'F'}
            </p>
            <img
              src={`http://openweathermap.org/img/w/${weatherData.weather[0].icon}.png`}
              alt="current weather icon"
              className="h-24 w-auto"
            />
            <p
              className="flex cursor-pointer hover:opacity-70 transition-opacity"
              onClick={onWindSpeedToggle}
              title="Click to toggle between m/s and mph"
            >
              Windspeed:
              <span className="font-bold mx-2">
                {convertWindSpeed(weatherData.wind.speed)}
              </span>
              {isWindSpeedMps ? 'm/s' : 'mph'}
            </p>
            <p className="flex capitalize">
              {weatherData.weather[0].description}
            </p>
          </div>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-2 self-start">
        Click on units to change metrics
      </p>
    </section>
  )
}
