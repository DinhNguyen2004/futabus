import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://madlifexylentis:Dinhqn123@cluster0-sdc.uhystvp.mongodb.net/?appName=Cluster0-SDC",
    );
    console.log("Liên kết thành công");
  } catch (error) {
    console.error(error);
    console.log("Lỗi khi kết nối CSDL");
    process.exit(1); // exit with eror
  }
};
