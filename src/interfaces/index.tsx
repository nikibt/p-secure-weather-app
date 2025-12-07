// api responses
export interface WeatherResponse {
  coord: { lon: number; lat: number }
  weather: Array<{
    id: number
    main: string
    description: string
    icon: string
  }>
  main: {
    temp: number
    feels_like: number
    temp_min: number
    temp_max: number
    pressure: number
    humidity: number
  }
  visibility: number
  wind: { speed: number; deg: number; gust?: number }
  clouds: { all: number }
  dt: number
  sys: { country: string; sunrise: number; sunset: number }
  timezone: number
  id: number
  name: string
  cod: number
}

export interface GeoCodingResponse {
  name: string
  lat: number
  lon: number
  country: string
}

// components
export interface WeatherMapProps {
  position: [number, number]
  activeMarker: [number, number]
  onMarkerChange: (marker: [number, number]) => void
  className?: string
}

export interface WeatherDisplayProps {
  weatherData: any
  activeMarker: [number, number]
  isCelsius: boolean
  isWindSpeedMps: boolean
  onTemperatureToggle: () => void
  onWindSpeedToggle: () => void
  isLoading: boolean
  error: Error | null
}

export interface SearchFormProps {
  onLocationFound: (marker: [number, number]) => void
}
