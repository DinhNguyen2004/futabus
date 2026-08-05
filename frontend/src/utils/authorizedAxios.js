import axios from "axios";
import { handleLogoutAPI, refreshTokenAPI } from "../apis";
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
    // Khu xử lý lỗi 410 refresh tự động token.
    // Nếu như nhận 401 thì logout luon
    if (error.response?.status === 401 && error.config.url !== "/access") {
      handleLogoutAPI();
      // Nếu có userInfo ở localStorage thì xóa
      // localStorage.removeItem('userInfo')
      // Dùng thuần
      // location.href = "/dang-nhap";
      // location.href = "/dang-nhap";// test sau

      return Promise.reject(error);
    } //test later

    // Xử lý mã 410, gọi refreshToken làm mới lại accessToken
    const originalRequest = error.config;
    console.log("Config error", error.config);
    // console.log("Original Request: ", originalRequest);
    if (error.response?.status === 410 && !originalRequest._retry) {
      // Gán thêm một giá trị _retry luôn = true trong thời gian chờ, để việc refresh token này chỉ luôn gọi 1 lần tại 1 thời điểm
      originalRequest._retry = true;

      // Lấy refreshToken từ localStorage (cho trường hợp localStorage)
      // const refreshToken = localStorage.getItem("refreshToken");
      // Lấy refreshToken từ cookie phía BE

      // Gọi api refresh token
      return refreshTokenAPI() //
        .then(() => {
          // Nếu dùng cách 1 thì para: res
          // // Lấy và gán lại AccessToken từ localstorage (cho th localstorage)
          // const { accessToken } = res.data
          // localStorage.setItem('accessToken', accessToken)
          // authorizedAxiosInstance.defaults.headers.Authorization = `Bearer ${accessToken}`

          // Đồng thời lưu ý là accessToken cũng đã được update lại ở Cookie rồi nhé (cho TH cookie) // Vì lệnh đã đc thực thi

          // Bước cuối cùng quan trọng: return lại axios instance của chúng ta kết hợp với original request Để gọi lại những api ban đầu bị lỗi.
          return authorizedAxiosInstance(originalRequest);
        })
        .catch((_error) => {
          // Nếu nhận bất kì lôi từ api refresh thì cho logout luôn
          handleLogoutAPI().then(() => {
            // Nếu có userInfo ở localStorage thì xóa
            // localStorage.removeItem('userInfo')
            // Dùng thuần
            // location.href = "/dang-nhap"; tess sau
          });
          return Promise.reject(_error);
        });
    }
    if (error.response?.status !== 410) {
      // Logic for 401 Unauthorized, e.g., redirect to login
      console.log(error.response?.data?.message || error.message);
    }

    return Promise.reject(error);
  },
);

export default authorizedAxiosInstance;
