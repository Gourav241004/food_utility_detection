const apiBaseUrl = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')

export function apiUrl(path) {
  return `${apiBaseUrl}${path}`
}

export async function fetchApiJson(path, options) {
  const response = await fetch(apiUrl(path), options)
  const body = await response.text()
  let data

  if (body) {
    try {
      data = JSON.parse(body)
    } catch {
      if (response.status === 404) {
        throw new Error(
          'Backend endpoint not found (404). Set VITE_API_URL to your backend service URL.'
        )
      }
      if (!response.ok) {
        throw new Error(`Backend returned HTTP ${response.status} with a non-JSON response.`)
      }
      throw new Error('Backend returned an invalid response.')
    }
  }

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(
        'Backend endpoint not found (404). Set VITE_API_URL to your backend service URL.'
      )
    }
    throw new Error(
      data?.detail || `Backend request failed with HTTP ${response.status}.`
    )
  }

  if (!body) {
    throw new Error(
      `Backend returned an empty response (HTTP ${response.status}). Verify the backend service and VITE_API_URL.`
    )
  }

  return data
}
