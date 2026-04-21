import axios from 'axios';

const API = axios.create({
  baseURL: 'https://coinbase-backend-is49.onrender.com',
  withCredentials: true,
});

export default API;