import { useState } from "react";
import { Tabs, Form, Input, Button } from "antd";
import authorizedAxiosInstance from "../../utils/authorizedAxios";
import { useNavigate } from "react-router-dom";

const FormLogin = () => {
  const [activeKey, setActiveKey] = useState("1");
  const navigate = useNavigate();

  const submitLogin = async (data) => {
    console.log("submit login", data);
    // console.log("Duong dan", authorizedAxiosInstance.defaults.baseURL);
    const res = await authorizedAxiosInstance.post("/users/login", data);
    console.log("response", res.data);

    // Điều hướng home
    navigate("/");
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Failed:", errorInfo);
  };

  const items = [
    {
      key: "1",
      children: (
        <Form
          className="mx-auto flex w-[330px] flex-col sm:w-[408px]"
          name="formLogin"
          onFinish={submitLogin}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            name="phone"
            rules={[{ required: true, message: "Vui lòng nhập số điện thoại" }]}
          >
            <Input
              className="input-login-form mt-6"
              size="large"
              prefix={
                <img src="https://futabus.vn/images/login/phone.svg" alt="" />
              }
              placeholder="Nhập số điện thoại"
            />
          </Form.Item>

          <Form.Item
            className="mb-4"
            name="password"
            rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
          >
            <Input.Password
              className="input-login-form mt-2"
              size="large"
              prefix={
                <img
                  src="https://futabus.vn/images/login/password.svg"
                  alt=""
                />
              }
              placeholder="Nhập mật khẩu"
            />
          </Form.Item>
          <span className="h-8 text-sm text-red-500"></span>
          <Button
            style={{ height: "2.75rem" }}
            className="ant-btn-round ant-btn-primary button-default active"
            htmlType="submit"
          >
            <span className="font-normal">Đăng nhập</span>
          </Button>
        </Form>
      ),
      icon: (
        <div className="flex w-[160px] justify-center gap-3 text-[13px] font-medium uppercase sm:w-[180px] sm:text-[15px] ">
          <img
            className="hidden sm:flex"
            src="https://futabus.vn/images/login/phone.svg"
            alt=""
          />
          <span>Đăng nhập</span>
        </div>
      ),
    },
    {
      key: "2",
      children: (
        <Form
          className="mx-auto flex w-[330px] flex-col sm:w-[408px]"
          name="formLogin"
          onFinish={submitLogin}
          onFinishFailed={onFinishFailed}
          autoComplete="off"
        >
          <Form.Item
            name="phone"
            rules={[{ required: true, message: "Vui lòng nhập số điện thoại" }]}
          >
            <Input
              type="number"
              className="input-login-form mt-6"
              size="large"
              prefix={
                <img src="https://futabus.vn/images/login/phone.svg" alt="" />
              }
              placeholder="Nhập số điện thoại"
            />
          </Form.Item>

          <span className="h-8 text-sm text-red-500"></span>
          <Button
            style={{ height: "2.75rem" }}
            className="ant-btn-round ant-btn-primary button-default active"
            htmlType="submit"
          >
            <span className="font-normal">Tiếp tục</span>
          </Button>
        </Form>
      ),
      icon: (
        <div className="flex w-[160px] justify-center gap-3 text-[13px] font-medium uppercase sm:w-[180px] sm:text-[15px]">
          <span>Đăng ký</span>
        </div>
      ),
    },
  ];

  return (
    <div className="mt-8 flex w-full flex-col items-center sm:w-[480px]">
      <div className="form-login flex flex-col items-center justify-center sm:w-[408px]">
        <div className="text-2xl font-medium">
          {activeKey === "1" ? "Đăng nhập tài khoản" : "Tạo tài khoản"}
        </div>
        <Tabs
          className="!mt-8 w-full items-center"
          activeKey={activeKey}
          onChange={setActiveKey}
          items={items}
        />
        {activeKey === "1" && (
          <div className="ml-8 mt-6 w-full cursor-pointer text-sm font-medium text-[#EF5222] sm:ml-0 sm:pl-0">
            Quên mật khẩu?
          </div>
        )}
      </div>
    </div>
  );
};

export default FormLogin;
