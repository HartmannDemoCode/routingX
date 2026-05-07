const BASE_URL = 'http://localhost:3001/images'
const BACKEND_URL = 'http://localhost:7070/api/'


export async function login(credentials){
  // const {username, password} = credentials;
  const response = await fetch(BACKEND_URL+'auth/login', {method: "POST", body: JSON.stringify(credentials)});
  if(!response.ok){
    throw Error("could not login")
  }
  const {token, username} = await response.json();
  localStorage.setItem("jwt",token);
  console.log(token, username);
  return {username};
}

export async function getData(url){
  const options = {headers:{}};
  options.headers["Authorization"] = "Bearer "+localStorage.getItem("jwt");

  const response = await fetch(BACKEND_URL+url, options);
  if(!response.ok){
    throw Error("could not get data")
  }
  const data = await response.json();
  console.log(data);
}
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
