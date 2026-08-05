import authorizedAxiosInstance from "./authorizedAxios";

export const checkAuth = async () => {
  try {
    await authorizedAxiosInstance.get("/access");
    return true;
  } catch (error) {
    return error;
  }
};
