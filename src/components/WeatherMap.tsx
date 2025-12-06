import { useEffect } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
} from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

interface WeatherMapProps {
  position: [number, number]
  activeMarker: [number, number]
  onMarkerChange: (marker: [number, number]) => void
  mapRef: React.MutableRefObject<L.Map | null>
}

function MapClickHandler({
  onMapClick,
}: {
  onMapClick: (latlng: [number, number]) => void
}) {
  const map = useMapEvents({
    click(e) {
      const lat = parseFloat(e.latlng.lat.toFixed(6))
      const lng = parseFloat(e.latlng.lng.toFixed(6))
      onMapClick([lat, lng])
    },
  })
  return null
}

export function WeatherMap({
  position,
  activeMarker,
  onMarkerChange,
  mapRef,
}: WeatherMapProps) {
  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.setView(activeMarker, mapRef.current.getZoom())
    }
  }, [activeMarker, mapRef])

  return (
    <div className="w-[80vw]">
      <MapContainer
        center={position}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler onMapClick={onMarkerChange} />
        {activeMarker && (
          <Marker position={activeMarker}>
            <Popup>
              Active Location: {activeMarker[0]}, {activeMarker[1]}
            </Popup>
          </Marker>
        )}
      </MapContainer>
    </div>
  )
}
