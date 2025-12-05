import { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './App.css'

// Fix default icon paths for Vite
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: new URL('leaflet/dist/images/marker-icon-2x.png', import.meta.url).href,
  iconUrl: new URL('leaflet/dist/images/marker-icon.png', import.meta.url).href,
  shadowUrl: new URL('leaflet/dist/images/marker-shadow.png', import.meta.url).href,
})

function App() {
  const [position] = useState<[number, number]>([51.505, -0.09])

  const [markers, setMarkers] = useState<[number, number][]>([position])

  function MapClickHandler({ onMapClick }: { onMapClick: (latlng: [number, number]) => void }) {
    useMapEvents({
      click(e) {
        const lat = parseFloat(e.latlng.lat.toFixed(6))
        const lng = parseFloat(e.latlng.lng.toFixed(6))
        onMapClick([lat, lng])
      },
    })
    return null
  }

  return (
    <>
      <div className="map">
        <MapContainer center={position} zoom={13} scrollWheelZoom={true} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapClickHandler
            onMapClick={(latlng) => {
              setMarkers((prev) => [...prev, latlng])
              console.log('Map clicked at', latlng)
            }}
          />

          {markers.map((pos, i) => (
            <Marker key={i} position={pos}>
              <Popup>
                Marker {i + 1}: {pos[0]}, {pos[1]}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="sidebar">
        <h1>P-secure weather app</h1>
        <h3>Clicked coordinates</h3>
        {markers.length === 0 ? (
          <p>No markers yet. Click the map to add one.</p>
        ) : (
          <ul>
            {markers.map((m, i) => (
              <li key={i}>
                #{i + 1}: {m[0].toFixed(6)}, {m[1].toFixed(6)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export default App
