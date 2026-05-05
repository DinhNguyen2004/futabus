import { Button, Form, Input } from "antd";
import "./styles.css";
const onFinish = (values) => {
  console.log("Success:", values);
};
const onFinishFailed = (errorInfo) => {
  console.log("Failed:", errorInfo);
};
const SearchTicketForm = () => (
  <Form
    name="basic"
    style={{ maxWidth: 600, width: "90vw", textAlign: "center" }}
    onFinish={onFinish}
    onFinishFailed={onFinishFailed}
    autoComplete="off"
  >
    <Form.Item name="phone" rules={[{ required: true, message: "" }]}>
      <Input size="large" placeholder="Vui lòng nhập số điện thoại" />
    </Form.Item>

    <Form.Item name="ticket" rules={[{ required: true, message: "" }]}>
      <Input size="large" placeholder="Vui lòng nhập mã vé" label="helll" />
    </Form.Item>

    <Form.Item label={null}>
      <Button
        className="ant-btn atn-btn-round atn-btn-default button-default active-opacity mb-12 w-56"
        // ant-btn ant-btn-round ant-btn-default button-default active-opacity mb-12 w-56
        type="primary"
        htmlType="submit"
      >
        Submit
      </Button>
    </Form.Item>
  </Form>
);
export default SearchTicketForm;
