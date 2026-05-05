import { StatusCodes } from "http-status-codes";
import { JwtProvider } from "../providers/JwtProvider.js";
// Xác thực JWT Access Token nhận được từ phía FE có hợp lệ hay không
const isAuthrized = (req, res, next) => {
  const accessTokenFrmCookie = req.cookies?.accessToken;
  if (!accessTokenFrmCookie) {
    res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ message: "Unauthorized (Token not found)" });
  }
  try {
    // B1: Xem có hợp lệ hay k
    const accessTokenDecoded = JwtProvider.verifyToken(
      accessTokenFrmCookie,
      process.env.JWT_ACCESS_TOKEN_SECRET_KEY,
    );

    // B2: Nếu hợp lệ thì lưu vào req.jwtDecoded để sử dụng cho các tầng xử lý phía sau
    req.jwtDedoded = accessTokenDecoded;

    // B3: Cho phép tiếp tục đi đến các tầng xử lý phía sau
    next();
  } catch (error) {
    console.log("Error in authMiddleware.isAuthrized:", error);
    // Trường hợp lỗi 1: access token hết hạn. Thì mình cần trả về lỗi 410 Gone để FE biết là cần phải refresh token
    if (error.message?.include("jwt expired")) {
      res.status(StatusCodes.GONE).json({ message: "Need to refresh token" });
      return;
    }
    // Trường hợp lỗi 2: Access token không hợp lệ trả về mã 401 Unauthorized
    res
      .status(StatusCodes.UNAUTHORIZED)
      .json({ message: "Unauthorized! Please login again." });
  }
};

export const authMiddleware = {
  isAuthrized,
};
