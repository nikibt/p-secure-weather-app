import { useState, useRef } from 'react'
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

function App() {
  const [position] = useState<[number, number]>([51.505, -0.09])
  const [activeMarker, setActiveMarker] = useState<[number, number]>(position)
  const [isCelsius, setIsCelsius] = useState(true)
  const [isWindSpeedMps, setIsWindSpeedMps] = useState(true)
  const mapRef = useRef<L.Map>(null)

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
        position={position}
        activeMarker={activeMarker}
        onMarkerChange={setActiveMarker}
        mapRef={mapRef}
      />
    </>
  )
}

export default App
