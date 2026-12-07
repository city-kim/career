import axios from 'axios'

const $axios = axios.create({
  baseURL: import.meta.env.VITE_AXIOS_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

$axios.interceptors.response.use(
  (response) => {
    // console.log(response)
    return response
  },
  (error) => {
    console.log(error, error.response, error.status, error.response?.message)
    if (error.response.status === 403) {
      const event = new Event('unauthorized')
      window.dispatchEvent(event)
    } else {
      if (error.response.status === 401) {
        const event = new Event('missing_token')
        window.dispatchEvent(event)
      }
      return Promise.reject(error)
    }
  },
)

export default $axios
