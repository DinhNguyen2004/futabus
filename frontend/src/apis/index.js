import authorizedAxiosInstance from "../utils/authorizedAxios";
import axios from "axios";

export const handleLogoutAPI = async () => {
  // TH localStorage:
  //   localStorage.removeItem("accessToken");
  //   localStorage.removeItem("refreshToken");
  //   localStorage.removeItem("userInfo");
  // TH cookie:
  console.log("LOGOUT API CALLED");
  return await authorizedAxiosInstance.delete("/users/logout");
};

// Đối với Localstorage
// export const refreshTokenAPI = async (refreshToken) => {
//   return await authorizedAxiosInstance.put("/users/refresh_token", {
//     refreshToken,
//   });
// };

// Đôi với Cookie. Vì nó đã tự động gửi
export const refreshTokenAPI = async () => {
  return await authorizedAxiosInstance.put(
    "users/refresh_token",
    {},
    { withCredentials: true },
  );
};
