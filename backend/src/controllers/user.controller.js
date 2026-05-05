import {
  createUserService,
  getAllUserService,
} from "../services/user.service.js";
import { StatusCodes } from "http-status-codes";
import ms from "ms";
import { JwtProvider } from "../providers/JwtProvider.js";

export const createUser = async (req, res) => {
  try {
    const user = await createUserService(req.body);
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await getAllUserService();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { phone, password } = req.body;
    const users = await getAllUserService();
    const user = users.find(
      (user) => user.phone === phone && user.password === password,
    );
    if (!user) {
      res.status(StatusCodes.FORBIDDEN).json({
        message: "Số điện thoại không đúng hoặc mật khẩu không chính xác!",
      });
      return;
    }

    // Tạo thông tin payload để đính kèm trong JWT Token: bao gồm _id và email của user
    const userInfo = {
      id: user.id,
      phone: phone,
    };

    // Tạo ra 2 loại Token để trả về cho phía FE
    const accessToken = await JwtProvider.generateToken(
      userInfo,
      process.env.ACCESS_TOKEN_SECRET_KEY,
      "1h",
    );
    const refreshToken = await JwtProvider.generateToken(
      userInfo,
      process.env.REFRESH_TOKEN_SECRET_KEY,
      "14d",
    );

    /**
     * Xử lý trường hợp trả về http only cookie cho phía trình duyệt
     * Về cái maxAge và thư viện ms:
     * Đối với cái maxAge - thời gian sống của Cookie thì chúng ta sẽ để tối đa 14 ngày, tùy dự án. Lưu ý thời gian sống của cookie khác với
     * cái thời gian sống của Token nhé.
     */
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: ms("14 days"), // 14 ngày
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: ms("14 days"), // 14 ngày
    });

    // Trả về thông tin user cũng như sẽ trả về Tokens cho trường hợp phía FE cần lưu vào LocalStorage

    res.status(StatusCodes.OK).json({
      ...userInfo,
    });
  } catch (error) {
    res
      .status(StatusCodes.INTERNAL_SERVER_ERROR)
      .json({ error: error.message });
  }
};
