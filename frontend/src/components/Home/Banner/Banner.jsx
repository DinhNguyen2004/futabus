import { Flex, Radio, Button } from "antd";
import { NavLink } from "react-router-dom";
import "../../Home/Home.css";

import CardBanner from "./CardBanner";
import SearchFrom from "./SearchForm/SearchForm.jsx";
const Banner = () => {
  return (
    <section className="max-w-[1128px] mx-auto relative flex flex-col pt-40 2lg:pt-[28rem]">
      <div className="home-search absolute">
        <CardBanner />
        {/* Search Form */}
        <SearchFrom />
      </div>
    </section>
  );
};

export default Banner;
