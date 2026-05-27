import axios, { AxiosError } from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
      return Promise.reject({
        status: error.response.status,
        data: error.response.data,
        message: error.message,
      });
    }

    if (error.request) {
      return Promise.reject({
        status: 0,
        message: 'No response from server',
      });
    }

    return Promise.reject({
      status: 0,
      message: error.message,
    });
  },
);

export default api;
