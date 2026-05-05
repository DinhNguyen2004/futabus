import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import Slick from "react-slick";
import { focusNews } from "../../lib/dataNews";
import { Image } from "antd";
const Slider = Slick.default || Slick;

function FocusNews() {
  const settings = {
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3000,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    arrows: false,
    responsive: [
      //   {
      //     breakpoint: 1024,
      //     settings: {
      //       slidesToShow: 2,
      //       slidesToScroll: 2,
      //       infinite: true,
      //     },
      //   },
      {
        breakpoint: 540,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1,
          infinite: true,
        },
      },
    ],
  };

  return (
    <Slider {...settings}>
      {focusNews.map((v, i) => (
        <div
          key={i}
          className="!ml-auto !flex w-[96%]! cursor-pointer flex-col"
        >
          <div className="relative aspect-[7/4] rounded-lg">
            <Image
              className="transition-all duration-200 relative rounded-lg"
              src={v.image}
              alt
            />
          </div>

          <div className="line_clamp mt-3 text-[15px] font-medium leading-[18px] hover:opacity-90">
            {v.title}
          </div>
          <span className="text-gray mt-[10px] text-[13px]">{v.createdAt}</span>
        </div>
      ))}
    </Slider>
  );
}

export default FocusNews;
