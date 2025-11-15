// import { type Movies } from './types'; 

import axios, { type AxiosInstance, type InternalAxiosRequestConfig } from 'axios';
import { type Movie } from './types';

const API_KEY = import.meta.env.VITE_RADARR_API_KEY;
const BASE_URL = import.meta.env.VITE_RADARR_BASE_URL;

const onRequest = async (config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> => {
    config.headers.Authorization = `Bearer ${API_KEY}`;
    return config;
}

function setupRadarrInterceptor(axiosInstance: AxiosInstance): AxiosInstance {
    axiosInstance.interceptors.request.use(onRequest);
    return axiosInstance;
}

const radarrClient = setupRadarrInterceptor(axios);

const GetMovies = async () => {
    const response = await radarrClient.get(
        `${BASE_URL}/movie`
    );
    const data = response.data as Movie[];
    return data;
}

const GetMovieDetails = async (id: string) => {
    const response = await radarrClient.get(
        `${BASE_URL}/movie/${id}`
    );
    const data = response.data as Movie;
    return data;
}

export {
    GetMovies,
    GetMovieDetails,
}