// src/utils/api.js
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://119.45.149.168:8000',
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json'
  }
})

export default api
