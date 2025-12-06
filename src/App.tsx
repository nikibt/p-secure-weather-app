import { useState, useRef, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { getWeatherByCoordinates } from './api/open-weather-map'
import { WeatherMap } from './components/WeatherMap'
import { WeatherDisplay } from './components/WeatherDisplay'
import { SearchForm } from './components/SearchForm'

// Fix default icon paths for Vite
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: new URL(
    'leaflet/dist/images/marker-icon-2x.png',
    import.meta.url
  ).href,
  iconUrl: new URL('leaflet/dist/images/marker-icon.png', import.meta.url).href,
  shadowUrl: new URL('leaflet/dist/images/marker-shadow.png', import.meta.url)
    .href,
})

const DEFAULT_POSITION: [number, number] = [55.732587, 12.576023]
const STORAGE_KEY = 'weatherAppCoordinates'

function App() {
  const [activeMarker, setActiveMarker] = useState<[number, number]>(() => {
    const savedCoordinates = localStorage.getItem(STORAGE_KEY)
    if (savedCoordinates) {
      try {
        return JSON.parse(savedCoordinates) as [number, number]
      } catch (error) {
        console.error('Failed to parse saved coordinates:', error)
        return DEFAULT_POSITION
      }
    }
    return DEFAULT_POSITION
  })
  const [isCelsius, setIsCelsius] = useState(true)
  const [isWindSpeedMps, setIsWindSpeedMps] = useState(true)
  const mapRef = useRef<L.Map>(null)

  // Save coordinates to localStorage whenever activeMarker changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activeMarker))
  }, [activeMarker])

  const {
    data: weatherData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['weather', activeMarker[0], activeMarker[1]],
    queryFn: () => getWeatherByCoordinates(activeMarker[0], activeMarker[1]),
    staleTime: 5 * 60 * 1000,
  })

  return (
    <>
      <div className="h-full overflow-y-auto flex flex-col grow p-20 space-y-8">
        <SearchForm onLocationFound={setActiveMarker} />
        <div className="flex flex-col justify-center items-center grow">
          <WeatherDisplay
            weatherData={weatherData}
            activeMarker={activeMarker}
            isCelsius={isCelsius}
            isWindSpeedMps={isWindSpeedMps}
            onTemperatureToggle={() => setIsCelsius(!isCelsius)}
            onWindSpeedToggle={() => setIsWindSpeedMps(!isWindSpeedMps)}
            isLoading={isLoading}
            error={error as Error | null}
          />
          {weatherData && (
            <p className="text-xs text-[#6f6f6f] mt-1 self-start">
              Click on units to change metrics
            </p>
          )}
        </div>
      </div>

      <WeatherMap
        position={activeMarker}
        activeMarker={activeMarker}
        onMarkerChange={setActiveMarker}
        mapRef={mapRef}
      />
    </>
  )
}

export default App
