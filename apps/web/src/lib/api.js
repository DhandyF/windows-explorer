import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || '',
    timeout: 10000,
    withCredentials: false
})

api.interceptors.response.use(
    (response) => response,
    (err) => {
        return Promise.reject(err)
    }
)

export default api