import axios from 'axios';

// Base para a Infra, fácil de trocar por fetch/ky etc.
const api = axios.create({ baseURL: '/api' });

export default api;