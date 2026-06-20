import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const auth = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  refresh: (token) => api.post('/auth/refresh', { token }),
}

export const catalog = {
  getAll: (params) => api.get('/catalog', { params }),
  getMen: () => api.get('/catalog/men'),
  getWomen: () => api.get('/catalog/women'),
  getCategories: () => api.get('/catalog/categories'),
  getItem: (id) => api.get(`/catalog/${id}`),
  getPalette: (skin, undertone) => api.get(`/catalog/palette/${skin}/${undertone}`),
}

export const ai = {
  rateOutfit: (data) => api.post('/ai/rate-outfit', data),
  suggestOutfit: (data) => api.post('/ai/suggest-outfit', data),
  colorPalette: (skin, undertone) => api.post('/ai/color-palette', { skin_tone: skin, undertone }),
}

export const outfits = {
  save: (data) => api.post('/outfits', data),
  list: () => api.get('/outfits'),
  get: (id) => api.get(`/outfits/${id}`),
  delete: (id) => api.delete(`/outfits/${id}`),
  share: (id) => api.post(`/outfits/${id}/share`),
}

export const user = {
  profile: () => api.get('/user/profile'),
  update: (data) => api.put('/user/profile', data),
}

export default api
