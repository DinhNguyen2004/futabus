import axios from "axios";

// AxiosInstance mục đích để cấu hình và custom chung cho dự án

let authorizedAxiosInstance = axios.create({
  baseURL: "http://localhost:5001/api",
});
// Thời gian chờ tối đa của 1 request: để 10 phút
authorizedAxiosInstance.defaults.timeout = 10 * 60 * 1000;

// withCredentials: true để cho phép gửi cookie trong các request, nếu backend có sử dụng cookie để lưu trữ token thì cần phải có dòng này
authorizedAxiosInstance.defaults.withCredentials = true;

/**
 * Cấu hình interceptor
 */

// Add a request interceptor
authorizedAxiosInstance.interceptors.request.use(
  (config) => {
    // Do something before request is sent
    return config;
  },
  (error) => {
    // Do something with request error
    return Promise.reject(error);
  },
);

// Add a response interceptor
authorizedAxiosInstance.interceptors.response.use(
  function (response) {
    // Any status code that lie within the range of 2xx cause this function to trigger
    // Do something with response data
    return response;
  },
  function (error) {
    // Any status codes that falls outside the range of 2xx cause this function to trigger
    // Do something with response error

    if (error.response?.status !== 410) {
      // Logic for 401 Unauthorized, e.g., redirect to login
      console.log(error.response?.data?.message || error.message);
    }

    return Promise.reject(error);
  },
);

export default authorizedAxiosInstance;
