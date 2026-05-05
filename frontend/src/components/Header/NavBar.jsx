// import ReNavLinkct, {useStNavLinkte} from 'reNavLinkct'
import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <div className="2lg:content z-20 hidden items-center justify-center 2lg:flex">
      <NavLink
        to="/"
        className="mx-2 w-32 pb-3 text-center text-sm uppercase text-white
      hover:font-bold hover:text-white font-medium"
      >
        Trang chủ
      </NavLink>
      <NavLink
        to="/lich-trinh"
        className="mx-2 w-32 pb-3 text-center text-sm uppercase text-white
      hover:font-bold hover:text-white font-medium"
      >
        Lịch trình
      </NavLink>
      <NavLink
        to="/tra-cuu-ve"
        className="mx-2 w-32 pb-3 text-center text-sm uppercase text-white
      hover:font-bold hover:text-white font-medium"
      >
        Tra cứu vé
      </NavLink>
      <NavLink
        to="/tin-tuc"
        className="mx-2 w-32 pb-3 text-center text-sm uppercase text-white
      hover:font-bold hover:text-white font-medium"
      >
        Tin tức
      </NavLink>
      <NavLink
        to="/hoa-don"
        className="mx-2 w-32 pb-3 text-center text-sm uppercase text-white
      hover:font-bold hover:text-white font-medium"
      >
        Hóa đơn
      </NavLink>
      <NavLink
        to="/lien-he"
        className="mx-2 w-32 pb-3 text-center text-sm uppercase text-white
      hover:font-bold hover:text-white font-medium"
      >
        Liên hệ
      </NavLink>
      <NavLink
        to="/ve-chung-toi"
        className="mx-2 w-32 pb-3 text-center text-sm uppercase text-white
      hover:font-bold hover:text-white font-medium"
      >
        Về chúng tôi
      </NavLink>
    </div>
  );
};

export default NavBar;
