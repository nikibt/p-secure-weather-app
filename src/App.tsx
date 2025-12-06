import { useState, useEffect, useRef } from 'react'
import { useQuery } from '@tanstack/react-query'
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import logo from './assets/p-secure-logo.svg'
import { getCoordsByCityName, getWeatherByCoordinates } from './api/open-weather-map'

// Fix default icon paths for Vite
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: new URL('leaflet/dist/images/marker-icon-2x.png', import.meta.url).href,
  iconUrl: new URL('leaflet/dist/images/marker-icon.png', import.meta.url).href,
  shadowUrl: new URL('leaflet/dist/images/marker-shadow.png', import.meta.url).href,
})

function App() {
  const [position] = useState<[number, number]>([51.505, -0.09])
  const [activeMarker, setActiveMarker] = useState<[number, number]>(position)
  const [isCelsius, setIsCelsius] = useState(true)
  const [isWindSpeedMps, setIsWindSpeedMps] = useState(true)
  const mapRef = useRef<L.Map>(null)

  const { data: weatherData, isLoading, error } = useQuery({
    queryKey: ['weather', activeMarker[0], activeMarker[1]],
    queryFn: () => getWeatherByCoordinates(activeMarker[0], activeMarker[1]),
  })

  function MapClickHandler({ onMapClick }: { onMapClick: (latlng: [number, number]) => void }) {
    const map = useMapEvents({
      click(e) {
        const lat = parseFloat(e.latlng.lat.toFixed(6))
        const lng = parseFloat(e.latlng.lng.toFixed(6))
        onMapClick([lat, lng])
      },
    })
    mapRef.current = map
    return null
  }

  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.setView(activeMarker, mapRef.current.getZoom())
    }
  }, [activeMarker])

  const handleSearchLocation = async (e: React.FormEvent) => {
    e.preventDefault()
    const form = e.target as HTMLFormElement
    const input = form.elements.namedItem('location-input') as HTMLInputElement
    const value = input.value.trim()

    if (!value) return

    const parts = value.split(',').map((part) => part.trim())
    if (parts.length === 2) {
      const lat = parseFloat(parts[0])
      const lon = parseFloat(parts[1])
      if (!isNaN(lat) && !isNaN(lon)) {
        setActiveMarker([lat, lon])
        input.value = ''
        return
      }
    }

    // Search by city name
    try {
      const results = await getCoordsByCityName(value)
      if (results.length > 0) {
        const { lat, lon } = results[0]
        setActiveMarker([lat, lon])
        input.value = ''
      }
    } catch (err) {
      console.error('Error fetching coordinates:', err)
    }
  }

  const convertTemperature = (celsius: number) => {
    return isCelsius ? Math.round(celsius) : Math.round((celsius * 9 / 5) + 32)
  }

  const convertWindSpeed = (mps: number) => {
    return isWindSpeedMps ? Math.round(mps) : Math.round(mps * 2.237)
  }

  const getTemperatureColor = (celsius: number) => {
    if (celsius < -10) return '#6b7a99'
    if (celsius < 0) return '#7b92b3'
    if (celsius < 10) return '#7fa8c4'
    if (celsius < 20) return '#8fb399'
    if (celsius < 30) return '#c9a876'
    if (celsius < 40) return '#b87a6e'
    return '#a96b6b'
  }

  return (
    <>
      <div className="w-[80vw]">
        <MapContainer center={position} zoom={13} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapClickHandler
            onMapClick={(latlng) => {
              setActiveMarker(latlng)
            }}
          />

          {activeMarker && (
            <Marker position={activeMarker}>
              <Popup>
                Active Location: {activeMarker[0]}, {activeMarker[1]}
              </Popup>
            </Marker>
          )}
        </MapContainer>
      </div>

      <div className="h-full overflow-y-auto flex flex-col grow p-20 space-y-8">
        <div className='flex flex-col justify-center items-center grow'>
          {isLoading && <p>Loading weather...</p>}
          {error && <p>Error: {(error as Error).message}</p>}
          {weatherData && (
            <>
              <div className='w-full p-8 border border-[#6f6f6f] rounded-lg'>
                <div className='flex flex-col items-center'>
                  <h2 className='text-4xl text-center font-bold'>{weatherData.name}, {weatherData.sys.country}</h2>
                  <p className='text-xs text-[#6f6f6f] mt-1'>({activeMarker[0].toFixed(6)}, {activeMarker[1].toFixed(6)})</p>
                  <div className='grid grid-cols-2 gap-x-12 mt-4 items-center justify-items-center text-center'>
                    <p
                      className='text-5xl font-bold cursor-pointer hover:opacity-70 transition-opacity'
                      style={{ color: getTemperatureColor(weatherData.main.temp) }}
                      onClick={() => setIsCelsius(!isCelsius)}
                      title="Click to toggle between Celsius and Fahrenheit"
                    >
                      {convertTemperature(weatherData.main.temp)}°{isCelsius ? 'C' : 'F'}
                    </p>
                    <img src={`http://openweathermap.org/img/w/${weatherData.weather[0].icon}.png`} alt="current weather icon" className='h-24 w-auto' />
                    <p
                      className='flex cursor-pointer hover:opacity-70 transition-opacity'
                      onClick={() => setIsWindSpeedMps(!isWindSpeedMps)}
                      title="Click to toggle between m/s and mph"
                    >
                      Windspeed:<span className='font-bold mx-2'>{convertWindSpeed(weatherData.wind.speed)}</span>{isWindSpeedMps ? 'm/s' : 'mph'}
                    </p>
                    <p className='flex capitalize'>{weatherData.weather[0].description}</p>
                  </div>
                </div>
              </div>
              <p className='text-xs text-[#6f6f6f] mt-1 self-start'>Click on units to change metrics</p>
            </>
          )}
        </div>
        <div>
          <img src={logo} alt="P-secure logo" className='text-center' />
          <h1>Weather app</h1>
          <h2 className='mb-4'>Click on the map or search for a specific location to get the current weather.</h2>
          <form className='flex flex-col' onSubmit={handleSearchLocation}>
            <input className='border px-4 py-2 rounded-md' type="text" id='locationInput' placeholder='Search by city or langitude, longitude' name='location-input' />
            <button className='mt-4' type="submit">Search</button>

          </form>
        </div>
      </div>
    </>
  )
}

export default App
