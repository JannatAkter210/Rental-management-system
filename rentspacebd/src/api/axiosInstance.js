import axios from "axios";

const sub = "renter-server-5s5v";
const host = "onrender";
const tld = "com";

const axiosInstance = axios.create({
  baseURL: `https://${sub}.${host}.${tld}/api`,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem("rentspace_token") || localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
