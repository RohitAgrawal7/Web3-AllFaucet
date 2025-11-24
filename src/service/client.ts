// import axios from 'axios';
// import type { AxiosInstance } from 'axios';

// const apiClient: AxiosInstance = axios.create({
//   baseURL: 'http://localhost:3001/api', // Base URL for the backend
//   timeout: 10000, // Optional: Set a timeout
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // Add response interceptor for error handling
// apiClient.interceptors.response.use(
//   response => response,
//   error => {
//     if (error.response) {
//       // Server responded with a status outside 2xx range
//       return Promise.reject({
//         message: error.response.data?.message || 'Server error occurred',
//         status: error.response.status
//       });
//     } else if (error.request) {
//       // No response received
//       return Promise.reject({ message: 'Network error. Please check your connection.' });
//     }
//     // Request setup error
//     return Promise.reject({ message: 'Request configuration error' });
//   }
// );

// export default apiClient;
import axios from 'axios';
import type { AxiosInstance } from 'axios'; // Use 'type' import for TypeScript interfaces

interface ApiError {
  message: string;
  status?: number;
  url?: string;
}

const apiClient: AxiosInstance = axios.create({
  baseURL: 'http://localhost:3001/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      return Promise.reject({
        message: error.response.data?.message || 'Server error occurred',
        status: error.response.status,
        url: error.response.config?.url,
      } as ApiError);
    } else if (error.request) {
      return Promise.reject({ message: 'Network error. Please check your connection.' } as ApiError);
    }
    return Promise.reject({ message: 'Request configuration error' } as ApiError);
  }
);

export default apiClient;