import { useState, useEffect } from 'react'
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
  const [showMapOnMobile, setShowMapOnMobile] = useState(false)

  // Save coordinates to localStorage whenever activeMarker changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(activeMarker))
  }, [activeMarker])

  // Close the map when the active marker changes
  useEffect(() => {
    setShowMapOnMobile(false)
  }, [activeMarker])

  // Reset map visibility on window resize
  useEffect(() => {
    const handleResize = () => setShowMapOnMobile(false)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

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
      <section className="fixed md:relative top-0 left-0 h-full w-full md:w-auto overflow-y-auto flex flex-col grow p-8 md:p-20 md:space-y-8 z-0">
        <SearchForm onLocationFound={setActiveMarker} />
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
        <button
          className="w-full mt-8 md:hidden"
          onClick={() => setShowMapOnMobile(true)}
        >
          Find location on map
        </button>
      </section>

      {showMapOnMobile && (
        <div
          className="fixed inset-0 bg-opacity-30 z-10 md:hidden"
          onClick={() => setShowMapOnMobile(false)}
        />
      )}

      <WeatherMap
        position={activeMarker}
        activeMarker={activeMarker}
        onMarkerChange={setActiveMarker}
        className={`fixed md:relative top-0 -right-full md:right-0 w-screen md:w-[80vw] h-screen transition-transform duration-300 ease-in-out ${
          showMapOnMobile ? '-translate-x-[90%]' : 'translate-x-0'
        } z-20`}
      />
    </>
  )
}

export default App
