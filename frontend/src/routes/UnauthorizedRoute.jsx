import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { checkAuth } from "../utils/auth";

const UnauthorizedRoute = () => {
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const verifyAuth = async () => {
      const auth = await checkAuth();
      setIsAuth(auth);
      setLoading(false);
    };

    verifyAuth();
  }, []);

  if (loading) return <div>Loading...</div>;

  if (isAuth) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default UnauthorizedRoute;
