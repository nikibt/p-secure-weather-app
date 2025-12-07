import React, { useState } from 'react'
import logo from '../assets/p-secure-logo.svg'
import { getCoordsByCityName } from '../api/open-weather-map'
import { type SearchFormProps } from '../interfaces/index.tsx'

export function SearchForm({ onLocationFound }: SearchFormProps) {
  const [error, setError] = useState<string | null>(null)

  const handleSearchLocation = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    const form = e.target as HTMLFormElement
    const input = form.elements.namedItem('location-input') as HTMLInputElement
    const value = input.value.trim()

    if (!value) {
      setError('Please enter a city name or latitude, longitude.')
      return
    }

    const parts = value.split(',').map((part) => part.trim())
    if (parts.length === 2) {
      const lat = parseFloat(parts[0])
      const lon = parseFloat(parts[1])
      if (!isNaN(lat) && !isNaN(lon)) {
        onLocationFound([lat, lon])
        input.value = ''
        return
      } else {
        setError(
          'Invalid coordinates. Please enter valid latitude and longitude values.'
        )
        return
      }
    } else if (parts.length === 1) {
      try {
        const results = await getCoordsByCityName(value)
        if (results.length > 0) {
          const { lat, lon } = results[0]
          onLocationFound([lat, lon])
          input.value = ''
        } else {
          setError('City not found. Please enter a valid city name.')
        }
      } catch (err) {
        setError('Error fetching coordinates. Please try again.')
      }
    } else {
      setError(
        'Invalid input. Enter either a city name or latitude, longitude.'
      )
    }
  }

  return (
    <div>
      <img src={logo} alt="P-secure logo" className="text-center" />
      <h1>Weather app</h1>
      <h2 className="mb-4">
        Enter a specific location or click on the map to get the current
        weather.
      </h2>
      <form className="flex flex-col" onSubmit={handleSearchLocation}>
        <input
          className="border px-4 py-2 rounded-md"
          type="text"
          placeholder="Enter city name or latitude, longitude"
          name="location-input"
        />
        <span className="text-xs text-gray-500 mt-2">
          Format: <b>City name</b> (e.g. London) or <b>Latitude, Longitude</b>{' '}
          (e.g. 51.5074, -0.1278)
        </span>
        {error && <span className="text-red-500 mt-2">{error}</span>}
      </form>
    </div>
  )
}
