import logo from '../assets/p-secure-logo.svg'
import { getCoordsByCityName } from '../api/open-weather-map'

interface SearchFormProps {
  onLocationFound: (marker: [number, number]) => void
}

export function SearchForm({ onLocationFound }: SearchFormProps) {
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
        onLocationFound([lat, lon])
        input.value = ''
        return
      }
    }

    try {
      const results = await getCoordsByCityName(value)
      if (results.length > 0) {
        const { lat, lon } = results[0]
        onLocationFound([lat, lon])
        input.value = ''
      }
    } catch (err) {
      console.error('Error fetching coordinates:', err)
    }
  }

  return (
    <div>
      <img src={logo} alt="P-secure logo" className="text-center" />
      <h1>Weather app</h1>
      <h2 className="mb-4">
        Click on the map or search for a specific location to get the current
        weather.
      </h2>
      <form className="flex flex-col" onSubmit={handleSearchLocation}>
        <input
          className="border px-4 py-2 rounded-md"
          type="text"
          placeholder="Search by city or langitude, longitude"
          name="location-input"
        />
        <button className="mt-4" type="submit">
          Search
        </button>
      </form>
    </div>
  )
}
