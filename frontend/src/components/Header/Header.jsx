import TopBar from "./TopBar.jsx";
import NavBar from "./NavBar.jsx";
import "./Header.css";
import { useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const isLogin = location.pathname === "/dang-nhap";

  return (
    <header
      className={`header-home-page relative mx-auto w-full bg-white text-[13px] transition-all duration-300 ease-in-out block ${isHome || isLogin ? " h-[220px]" : "max-h-[70px] 2lg:!min-h-[150px] 2lg:max-h-[150px] "}`}
    >
      {/* header-home-page relative mx-auto w-full bg-white text-[13px] transition-all duration-300 ease-in-out block max-h-[70px] 2lg:min-h-[150px] 2lg:max-h-[150px] */}
      <TopBar />
      {!isLogin && <NavBar />}
    </header>
  );
};

export default Header;
