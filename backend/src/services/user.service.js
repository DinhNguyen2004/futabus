import userModel from "../models/user.model.js";

export const createUserService = async (body) => {
  try {
    const { phone, password } = body;
    return await userModel.create({
      phone: phone,
      password: password,
    });
  } catch (error) {
    throw error;
  }
};

export const getAllUserService = async () => {
  try {
    return await userModel.find();
  } catch (error) {
    throw error;
  }
};
