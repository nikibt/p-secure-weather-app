import { type WeatherResponse, type GeoCodingResponse } from '../interfaces/index.tsx'

const API_KEY = import.meta.env.VITE_OPEN_WEATHER_MAP_API_KEY

export const getWeatherByCoordinates = async (
  lat: number,
  lon: number
): Promise<WeatherResponse> => {
  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
  )

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.statusText}`)
  }

  return response.json()
}

export interface GeoCodingResult {

}

export const getCoordsByCityName = async (
  city: string,
): Promise<GeoCodingResponse[]> => {
  const response = await fetch(
    `http://api.openweathermap.org/geo/1.0/direct?q=${city}&appid=${API_KEY}`
  )

  if (!response.ok) {
    throw new Error(`Geocoding API error: ${response.statusText}`)
  }

  return response.json()
}