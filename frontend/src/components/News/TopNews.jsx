import { useState } from "react";
import "./News.css";
import { Input } from "antd";
import { navNews } from "../../lib/dataNews";

const TopNews = () => {
  const [idActive, setIdActive] = useState(1);
  const handleChangeActive = (id) => {
    setIdActive(id);
  };
  return (
    <div className="news-page w-full bg-[#F7F7F7] px-4 sm:px-0">
      <div className="max-w-[1128px] mx-auto flex items-center justify-between py-2">
        {/* head */}
        <div className="flex w-[60%] items-center gap-8 overflow-x-auto sm:w-auto">
          {navNews.map((item) => (
            <div
              key={item.id}
              className={`cursor-pointer whitespace-nowrap text-[15px] font-bold ${idActive === item.id ? "text-orange" : "text-[#4A4A4A]"}`}
              onClick={() => handleChangeActive(item.id)}
            >
              <div className="flex items-center">
                {item.icon && <img className="mr-2" src={item.icon} alt="" />}
                {item.name}
              </div>
            </div>
          ))}
        </div>

        {/* search */}
        <Input
          className="ml-4 !w-auto max-w-[360px] !rounded-3xl sm:ml-0 sm:!w-[30%]"
          id="inputSearchNews"
          prefix={
            <img
              src="https://futabus.vn/images/icons/search.svg"
              alt="search icon"
            />
          }
          size="large"
          placeholder="Tìm kiếm tin tức"
        />
      </div>
    </div>
  );
};

export default TopNews;
