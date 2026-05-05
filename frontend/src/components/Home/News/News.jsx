import "./News.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Slick from "react-slick";
import { news } from "../../../lib/dataNews";
const Slider = Slick.default || Slick;

function News() {
  const settings = {
    dots: true,
    customPaging: (i) => (
      <div className="dots" key={i}>
        {i + 1}
      </div>
    ),
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
          infinite: true,
          dots: true,
        },
      },
    ],
  };

  return (
    <section className="flex flex-col bg-[#FFF7F5] pb-12 pt-6 text-center sm:pb-20 sm:pt-10">
      <span className="home-title text-[#00613D] uppercase">Tin tức mới</span>
      <span className="home-title-content">
        Được khách hàng tin tưởng và lựa chọn
      </span>

      <div className="boxs-slider xl:max-w-[1128px] xl:mx-auto relative mt-8">
        <span className="absolute right-5 top-[-50px] z-10 hidden cursor-pointer text-[15px] font-medium text-orange sm:block">
          Xem tất cả
        </span>

        <Slider {...settings}>
          {news.map((v, i) => (
            <div key={i} className="w-[98%] overflow-hidden sm:ml-0">
              <div className="mx-auto h-48 w-[96%] cursor-pointer overflow-hidden rounded-xl border border-x-slate-300 md:mb-0">
                <div className="relative h-full rounded-xl object-fill">
                  <div className="ant-image">
                    <img
                      src={v.image}
                      alt=""
                      className="ant-image-img transition-all duration-200 relative h-full rounded-xl object-fill"
                    />
                  </div>
                </div>
              </div>

              <div className="w-full">
                <p className="line_clamp clamp_2 mx-4 my-3 h-[38px] cursor-pointer text-left font-medium leading-5 text-black sm:mx-2">
                  {v.subcription}
                </p>
                <div className="mx-4 flex justify-between sm:mx-2">
                  <span className="text-gray text-sm">{v.createdAt}</span>
                  <span className="flex cursor-pointer text-sm font-medium text-orange">
                    Chi tiết
                    <img
                      className="ml-1"
                      src="https://futabus.vn/images/icons/arrow.svg"
                      alt="arrow"
                    />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}

export default News;
