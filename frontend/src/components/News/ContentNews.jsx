import React from "react";
import { Image } from "antd";
import { newsDetail } from "../../lib/dataNews";
import FocusNews from "./FocusNews";
import NewsPagination from "./NewsPagination";
const ContentNews = () => {
  return (
    <div className="max-w-[1128px] mx-auto px-4 py-10 sm:px-0">
      <div className="flex w-full items-center gap-6 pb-6">
        <div className="text-[28px] text-green font-semibold">
          Tin tức nổi bật
        </div>
        <div className="mt-1 h-[2px] flex-auto bg-[#00613D]"></div>
      </div>

      {/* 3 grid col */}
      <div className="grid grid-cols-4 gap-4">
        {newsDetail.map((item) => (
          <div
            key={item.id}
            className={`flex cursor-pointer flex-col ${item.id === 1 ? "col-span-4 row-span-2  sm:col-span-2" : "col-span-2 row-span-1 sm:col-span-1"} `}
          >
            <div
              className={`relative rounded-lg ${item.id === 1 ? "aspect-[3/1.7]" : "aspect-[7/4]"} `}
            >
              <Image
                className={`transition-all duration-200 relative rounded-lg ${item.id === 1 ? "aspect-[3/1.7]" : "aspect-[7/4]"}`}
                src={item.image}
              />
            </div>
            <div
              className={`line_clamp font-medium text-[#111111] hover:opacity-90 ${item.id === 1 ? "mt-5 text-xl leading-6" : "mt-2 text-[15px] leading-[18px]"} `}
            >
              {item.title}
            </div>
            {item.id === 1 && (
              <div className="line_clamp text-gray mt-2 text-[15px] font-medium">
                {item.subTitle}
              </div>
            )}

            <span className="text-gray mt-1 text-[13px] font-medium">
              {item.createdAt}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div
          className="col-span-4 mt-6 flex h-56 flex-col justify-center rounded-lg p-3 text-center text-white sm:col-span-1"
          style={{
            background:
              "linear-gradient(113.67deg, rgb(255,208, 76) -6.18%, rgb(255, 67, 0) 106.23%)",
            boxShadow: " rgba(0, 0, 0, 0.1) 0px 4px 32px)",
          }}
        >
          <div className="text-2xl font-bold mb-3 leading-tight tracking-wide">
            Tiêu điểm
          </div>
          <div className="text-[15px] font-medium">FUTA City Bus</div>
        </div>

        <div className="col-span-4 mt-6 sm:col-span-3">
          <FocusNews />
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <div className="col-span-4 mt-10 flex items-center gap-6 pb-6">
          <div className="text-green text-[28px] font-semibold">
            Tất cả tin tức
          </div>
          <div className="h-[2px] mt-1 flex-auto bg-[#00613D]"></div>
        </div>

        {newsDetail.map((item) => (
          <div className="col-span-4 sm:col-span-2 flex cursor-pointer fkex-col gap-4 sm:flex-row">
            <div className="relative aspect-[7/4] min-h-[150px] rounded-lg">
              <Image
                className=" transition-all duration-200 relative aspect-[7/4] min-h-[150px] rounded-lg"
                src={item.image}
                alt=""
              />
            </div>

            <div className="min-w-[50%]">
              <div className="line_clamp text-[15px] font-medium leading-[22px] text-[#111111] hover:opacity-90">
                {item.title}
              </div>
              <div className="line_clamp clamp_3 text-gray my-1 text-[15px] font-medium">
                {item.subTitle}
              </div>
              <div className="text-gray mt-1 text-[13px] flex-1 font-medium ">
                {item.createdAt}
              </div>
            </div>
          </div>
        ))}
      </div>

      <NewsPagination />
    </div>
  );
};

export default ContentNews;
