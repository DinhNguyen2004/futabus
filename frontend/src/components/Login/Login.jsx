import React from "react";
import Slogan from "./Slogan.jsx";
import FormLogin from "./FormLogin.jsx";

const Login = () => {
  return (
    <div className="max-w-[1128px] mx-auto card-login flex justify-center">
      <Slogan />
      <FormLogin />
    </div>
  );
};

export default Login;
