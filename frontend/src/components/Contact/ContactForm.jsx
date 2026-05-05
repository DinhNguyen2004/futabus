import React from "react";
import { Button, Form } from "antd";
import FormSubmit from "./FormSubmit";

const ContactForm = () => {
  const [form] = Form.useForm();

  const onFinish = (values) => {
    console.log("Dữ liệu form:", values);
    // gọi API ở đây
    // ví dụ:
    // await axios.post("/api/contact", values);
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Validate thất bại:", errorInfo);
  };

  return (
    <div className="mt-30 relative w-full min-h-[300px] flex-col sm:mt-0 sm:flex">
      <div className="relative right-0 top-[-30px] z-40 min-h-[500px] w-full max-w-[825px] rounded-[10px] bg-[#F2F2F2] sm:absolute">
        <div className="flex h-20 items-center gap-4 rounded-t-[10px] bg-white p-8 text-xl font-semibold text-orange">
          <img
            src="https://futabus.vn/images/icons/mail_send.svg"
            alt="mail icon"
          />
          Gửi thông tin liên hệ đến chúng tôi
        </div>

        <FormSubmit
          form={form}
          onFinish={onFinish}
          onFinishFailed={onFinishFailed}
        />

        <div className="mt-auto w-full pb-6 text-center">
          <Button
            type="primary"
            onClick={() => form.submit()}
            className="ant-btn-default w-40 !rounded-[10px] !text-white !bg-[#F15A24]"
          >
            Gửi
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
