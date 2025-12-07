import { useEffect } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap,
} from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { type WeatherMapProps } from '../interfaces/index.tsx'

function MapClickHandler({
  onMapClick,
}: {
  onMapClick: (latlng: [number, number]) => void
}) {
  useMapEvents({
    click(e) {
      const lat = parseFloat(e.latlng.lat.toFixed(6))
      const lng = parseFloat(e.latlng.lng.toFixed(6))
      onMapClick([lat, lng])
    },
  })
  return null
}

function MapUpdater({ activeMarker }: { activeMarker: [number, number] }) {
  const map = useMap()

  useEffect(() => {
    map.setView(activeMarker, map.getZoom())
  }, [activeMarker, map])

  return null
}

export function WeatherMap({
  position,
  activeMarker,
  onMarkerChange,
  className,
}: WeatherMapProps) {
  return (
    <section className={className}>
      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler onMapClick={onMarkerChange} />
        <MapUpdater activeMarker={activeMarker} />
        {activeMarker && (
          <Marker position={activeMarker}>
            <Popup>
              Active Location: {activeMarker[0]}, {activeMarker[1]}
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </section>
  )
}
