import axios from 'axios';

const api = axios.create({
  baseURL: 'https://sccnlp.dirtrab.cl/api/',
  headers: {
    'Content-Type': 'application/json'
  }
});

export default api;