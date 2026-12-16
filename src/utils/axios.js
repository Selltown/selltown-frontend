import axios from 'axios'

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
});

const PUBLIC_ENDPOINTS = [
  '/users/login/',
  '/users/register/',
  '/users/verify-otp/',
  '/users/resend-otp/',
  '/users/password-reset/',   // also covers /verify/ and /confirm/ if they share this prefix
  '/users/password-reset/request/',
  '/users/password-reset/verify/',
  '/users/password-reset/confirm/',
  '/users/token-refresh/',
];

const isPublicEndpoint = (url = '') =>
  PUBLIC_ENDPOINTS.some((path) => url.includes(path));

// REQUEST INTERCEPTOR
api.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem('access_token');
        if(accessToken && !isPublicEndpoint(config.url)) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
)

    let isRefreshing = false;
    let failedQueue = [];

    const processQueue = (error, token = null) => {
        failedQueue.forEach((prom) => {
            if (error) {
                prom.reject(error);
            } else {
                prom.resolve(token);
            }
        });
        failedQueue = [];
    };
    

//  RESPONSE INTERCEPTOR    
api.interceptors.response.use(
    (response) => response.data,

    async(error) => {
        const originalRequest = error.config;        

        if(error.response?.status === 401 && !originalRequest._retry && !isPublicEndpoint(originalRequest.url)) {

            // A refresh is already running: wait for it instead of starting another
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                }).then((token) => {
                    originalRequest._retry = true;
                    originalRequest.headers.Authorization = `Bearer ${token}`;
                    return api(originalRequest);
                });
            }
            originalRequest._retry = true; //prevent infinite retry loops            
            
            const refreshToken = localStorage.getItem('refresh_token');
            if(!refreshToken) {
                console.log('LOGOUT reason: no refresh_token in localStorage');
                handleLogout();
                return Promise.reject(error)
            }

            isRefreshing = true;

            try {
                
                const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/users/token-refresh/`, {
                    refresh: refreshToken,
                });


                localStorage.setItem('access_token', data.access);
                localStorage.setItem('refresh_token', data.refresh);

                processQueue(null, data.access); // release the waiting requests


                originalRequest.headers.Authorization = `Bearer ${data.access}`;
                return api(originalRequest);
                
            } catch (refreshError) {
                processQueue(refreshError, null); // fail the waiting requests too
                handleLogout();
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error)
    }
);


function handleLogout() {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
    window.location.href = '/login';
}

export default api;