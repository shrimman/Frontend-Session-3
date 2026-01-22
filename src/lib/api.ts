import axios from "axios";

export const AxiosInstance = axios.create({
    baseURL: 'https://dummyjson.com/',
    timeout: 1000,
    headers: {
        "Content-Type": "application/json",
    }
});


AxiosInstance.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem("access_token");
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);