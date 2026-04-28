import { useState } from 'react'

export function useCountries() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  return { countries, loading, error, setCountries, setLoading, setError }
}
