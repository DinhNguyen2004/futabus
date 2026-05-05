// slick styles (required for layout)
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./FeaturedPromotion.css";
import Slick from "react-slick";

const Slider = Slick.default || Slick;

function FeaturedPromotion() {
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
    <section className="flex flex-col py-7 text-center sm:p-10">
      <span className="home-title text-[#00613D] uppercase">
        Khuyến mãi nổi bật
      </span>
      <span className="home-title-content"></span>
      <div className="boxs-slider mt-8 w-full xl:layout ">
        {/* FeaturedPromotion content goes here */}
        <Slider {...settings}>
          <div className="w-[98%] max-w-[369px] overflow-hidden sm:ml-0">
            <div className="card-box-shadown mx-auto mb-2 flex h-48 w-[96%] cursor-pointer flex-col overflow-hidden rounded-xl border border-x-slate-300 md:mb-2">
              <div className="relative h-full w-full object-fill">
                <img
                  className="transition-all duration-200 relative h-full w-full object-cover"
                  src="https://cdn.futabus.vn/futa-busline-web-cms-prod/599_x_337_px_3ee9f7d171/599_x_337_px_3ee9f7d171.jpg"
                  alt="e"
                />
              </div>
            </div>
          </div>

          {/* duplicated slides - add more by copying this block */}
          <div className="w-[98%] max-w-[369px] overflow-hidden sm:ml-0">
            <div className="card-box-shadown mx-auto mb-2 flex h-48 w-[96%] cursor-pointer flex-col overflow-hidden rounded-xl border border-x-slate-300 md:mb-2">
              <div className="relative h-full w-full object-fill">
                <img
                  className="transition-all duration-200 relative h-full w-full object-cover"
                  src="https://storage.googleapis.com/futa-busline-web-cms-prod/599_Dat_ve_Online_10b0c4557f/599_Dat_ve_Online_10b0c4557f.jpg"
                  alt="e2"
                />
              </div>
            </div>
          </div>

          <div className="w-[98%] max-w-[369px] overflow-hidden sm:ml-0">
            <div className="card-box-shadown mx-auto mb-2 flex h-48 w-[96%] cursor-pointer flex-col overflow-hidden rounded-xl border border-x-slate-300 md:mb-2">
              <div className="relative h-full w-full object-fill">
                <img
                  className="transition-all duration-200 relative h-full w-full object-cover"
                  src="https://storage.googleapis.com/futa-busline-web-cms-prod/599_4x_8_a11d2fd200/599_4x_8_a11d2fd200.png"
                  alt="e3"
                />
              </div>
            </div>
          </div>

          <div className="w-[98%] max-w-[369px] overflow-hidden sm:ml-0">
            <div className="card-box-shadown mx-auto mb-2 flex h-48 w-[96%] cursor-pointer flex-col overflow-hidden rounded-xl border border-x-slate-300 md:mb-2">
              <div className="relative h-full w-full object-fill">
                <img
                  className="transition-all duration-200 relative h-full w-full object-cover"
                  src="https://cdn.futabus.vn/futa-busline-web-cms-prod/2_343_x_184_px_f365e0f9c8/2_343_x_184_px_f365e0f9c8.png"
                  alt="e3"
                />
              </div>
            </div>
          </div>

          <div className="w-[98%] max-w-[369px] overflow-hidden sm:ml-0">
            <div className="card-box-shadown mx-auto mb-2 flex h-48 w-[96%] cursor-pointer flex-col overflow-hidden rounded-xl border border-x-slate-300 md:mb-2">
              <div className="relative h-full w-full object-fill">
                <img
                  className="transition-all duration-200 relative h-full w-full object-cover"
                  src="https://cdn.futabus.vn/futa-busline-web-cms-prod/2_343_x_184_px_f365e0f9c8/2_343_x_184_px_f365e0f9c8.png"
                  alt="e3"
                />
              </div>
            </div>
          </div>
          {/*  */}
        </Slider>
      </div>
    </section>
  );
}

export default FeaturedPromotion;
