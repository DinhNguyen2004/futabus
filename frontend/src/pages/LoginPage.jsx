import React from "react";
import Login from "../components/Login/Login";
import "../components/Login/Login.css";
import ConnectUs from "../components/Home/ConnectUs/ConnectUs";
const LoginPage = () => {
  return (
    <div className="max-w-[1128px] mx-auto login-page flex flex-col">
      <Login />
      <ConnectUs />
    </div>
  );
};

export default LoginPage;
