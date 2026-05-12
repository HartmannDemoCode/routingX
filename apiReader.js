const BASE_URL = 'http://localhost:3001/images'
// const BACKEND_URL = 'http://localhost:7070/api/auth'
const BACKEND_URL = 'https://security.hartmanndemo.dk/api/auth'

export async function login(credentials) {
  const response = await fetch(`${BACKEND_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })

  if (!response.ok) {
    throw new Error(`Login failed: ${response.status}`)
  }

  const data = await response.json()
  const jwt = data.token;

  if (!jwt) {
    throw new Error('Login response did not contain a JWT token')
  }

  localStorage.setItem('jwtToken',jwt);
  return data
}

export function logout(){
  localStorage.removeItem('jwtToken');
}

export async function fetchFromServer(url, options = {}) {
  const {
    includeAuth: includeAuthOption,
    method: optionMethod,
    headers: optionHeaders,
    body: optionBody,
    ...restOptions
  } = options

  const method = (optionMethod ?? 'GET').toUpperCase()
  const headers = optionHeaders ?? {}
  const shouldIncludeAuth = includeAuthOption ?? true


  if (shouldIncludeAuth) {
    const token = localStorage.getItem('jwtToken');
    if (!token) {
      throw new Error('No JWT token available. Login first or provide a token.')
    }
    headers.Authorization = `Bearer ${token}`
  }

  let body = optionBody
  const hasBody = body !== undefined && body !== null && method !== 'GET' && method !== 'HEAD'

  
  if (hasBody && typeof body !== 'string') {
    headers['Content-Type'] = headers['Content-Type'] ?? 'application/json'
    body = JSON.stringify(body)
  }

  const requestOptions = {
    ...restOptions,
    method,
    headers,
  }

  if (hasBody) {
    requestOptions.body = body
  } 

  const finalUrl = /^https?:\/\//.test(url) // If url starts with http:// or https://, treat as absolute URL
    ? url
    : `${BACKEND_URL}${url.startsWith('/') ? '' : '/'}${url}`

  const response = await fetch(finalUrl, requestOptions)

  if (!response.ok) {
    const errorText = await response.text().catch(() => '')
    throw new Error(`Request failed (${method} ${finalUrl}): ${response.status} ${errorText}`.trim())
  }

  const contentType = response.headers.get('content-type') ?? ''
  if (contentType.includes('application/json')) {
    return response.json()
  }
  return response.text()
}


/** ################################################################################ */



/**
 * GET /images — fetch all images
 */
export async function getImages() {
  const response = await fetch(BASE_URL)
  if (!response.ok) throw new Error(`Failed to fetch images: ${response.status}`)
  return response.json()
}

/**
 * GET /images/:id — fetch a single image by id
 */
export async function getImage(id) {
  const response = await fetch(`${BASE_URL}/${id}`)
  if (!response.ok) throw new Error(`Failed to fetch image ${id}: ${response.status}`)
  return response.json()
}

/**
 * POST /images — create a new image
 * @param {{ title: string, description: string, url: string }} image
 */
export async function createImage(image) {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(image),
  })
  if (!response.ok) throw new Error(`Failed to create image: ${response.status}`)
  return response.json()
}

/**
 * PUT /images/:id — replace an existing image entirely
 * @param {number|string} id
 * @param {{ title: string, description: string, url: string }} image
 */
export async function updateImage(id, image) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(image),
  })
  if (!response.ok) throw new Error(`Failed to update image ${id}: ${response.status}`)
  return response.json()
}

/**
 * DELETE /images/:id — delete an image by id
 */
export async function deleteImage(id) {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) throw new Error(`Failed to delete image ${id}: ${response.status}`)
  return response.json()
}
