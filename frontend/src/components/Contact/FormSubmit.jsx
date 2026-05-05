import React from "react";
import { Form, Input, Select } from "antd";

const OFE = ({ form, onFinish, onFinishFailed }) => {
  return (
    <Form
      form={form}
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      className="!font-[15px] !p-2 sm:!p-6"
    >
      <div className="grid grid-cols-2 gap-x-6 font-medium">
        <Form.Item>
          <Select
            defaultValue="FUTA BUS LINES"
            disabled
            className="!h-[40px] !py-[7px] !px-[11px]"
          />
        </Form.Item>

        <Form.Item
          name="fullName"
          rules={[{ required: true, message: "Vui lòng nhập Họ và tên" }]}
        >
          <Input placeholder="Họ và tên" size="large" />
        </Form.Item>

        <Form.Item
          name="email"
          rules={[{ required: true, message: "Vui lòng nhập Email" }]}
        >
          <Input placeholder="Email" size="large" />
        </Form.Item>

        <Form.Item
          name="phone"
          rules={[{ required: true, message: "Vui lòng nhập Điện thoại" }]}
        >
          <Input placeholder="Điện thoại" size="large" />
        </Form.Item>
      </div>

      <Form.Item className="font-medium">
        <Input placeholder="Nhập Tiêu đề" size="large" />
      </Form.Item>

      <Form.Item
        className="font-medium"
        name="note"
        rules={[{ required: true, message: "Vui lòng nhập Ghi chú" }]}
      >
        <Input.TextArea rows={4} placeholder="Nhập ghi chú" />
      </Form.Item>
    </Form>
  );
};

export default OFE;
