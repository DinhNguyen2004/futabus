const Footer = () => {
  const miniDirection = [
    {
      id: 1,
      label: "Về chúng tôi",
      url: "/ve-chung-toi",
    },
    {
      id: 2,
      label: "Lịch trình",
      url: "/lich-trinh",
    },
    {
      id: 3,
      label: "Tuyển dụng",
      url: "/vieclam.futabus.vn",
    },
    {
      id: 4,
      label: "Tin tức & sự kiện",
      url: "/tin-tuc",
    },
    {
      id: 5,
      label: "Mạng lưới văn phòng",
      url: "/danh-sach-chi-nhanh",
    },
  ];

  const supportFast = [
    {
      id: 1,
      label: "Tra cứu thông tin đặt vé",
      url: "/tra-cuu-ve",
    },
    {
      id: 2,
      label: "Điều khoản sử dụng",
      url: "/dieu-khoan-su-dung",
    },
    {
      id: 3,
      label: "Câu hỏi thường gặp",
      url: "/hoi-dap",
    },
    {
      id: 4,
      label: "Hướng dẫn đặt vé trên Web",
      url: "/huong-dan-dat-ve-tren-web",
    },
    {
      id: 5,
      label: "Hướng dẫn nạp tiền trên App",
      url: "/huong-dan-nap-tien-tren-app",
    },
  ];

  const footerBrand = [
    {
      id: 1,
      url: "futabus.vn",
      image:
        "https://cdn.futabus.vn/futa-busline-cms-dev/Bus_Lines_817c989817/Bus_Lines_817c989817.svg",
    },
    {
      id: 2,
      url: "https://futaexpress.vn/",
      image:
        "https://cdn.futabus.vn/futa-busline-cms-dev/logo_futa_express_0ad93b22d3/logo_futa_express_0ad93b22d3.svg",
    },
    {
      id: 3,
      url: "https://futaads.vn",
      image:
        "https://cdn.futabus.vn/futa-busline-cms-dev/FUTA_Advertising_d0b60b3a45/FUTA_Advertising_d0b60b3a45.svg",
    },
    {
      id: 4,
      url: "https://futabus.vn/tin-tuc/tram-dung-chan-5-sao",
      image:
        "https://cdn.futabus.vn/futa-busline-web-cms-prod/Tdcpl_1_5d2e395adc/Tdcpl_1_5d2e395adc.png",
    },
  ];
  return (
    <footer className="mx-auto w-full bg-[#FFF7F5] text-[15px] block">
      <div className="p-4 sm:pt-12">
        <div className="layout flex flex-wrap gap-4 font-normal text-black lg:gap-14">
          {/* left */}
          <div className="flex max-w-[34rem] flex-col">
            {/* cskh */}
            <div className="flex w-full max-w-md justify-between">
              <div>
                <p className="text-green font-medium uppercase">
                  TRUNG TÂM TỔNG ĐÀI & CSKH
                </p>

                <a
                  href="tel:19006067"
                  className="text-3xl font-medium text-orange"
                >
                  1900 6067
                </a>
              </div>
              <a
                target="_blank"
                href="http://online.gov.vn/Home/WebDetails/14029"
              >
                <div className="relative h-[60px] w-40">
                  <img
                    src="https://cdn.futabus.vn/futa-busline-cms-dev/logo_Sale_Noti_7dab1d54a1/logo_Sale_Noti_7dab1d54a1.png"
                    alt="ant-image-img transition-all duration-200 relative h-[60px] w-40"
                  />
                </div>
              </a>
            </div>
            <span className="text-green mt-5 font-medium uppercase">
              Công ty cổ phần xe khách Phương Trang - FUTA Bus Lines
            </span>
            <span className="text-gray mt-2 sm:mt-1">
              <span className="mr-1 min-w-fit">Địa chỉ:</span>
              <span className="text-black font-semibold">
                486-486A Lê Văn Lương, Phường Tân Hưng,TPHCM, Việt Nam.
              </span>
            </span>

            <span className="text-gray mt-2 sm:mt-1">
              <span className="mr-1 min-w-fit">Email:</span>
              <a href="mailto:hotro@futa.vn" className="text-orange">
                hotro@futa.vn
              </a>
            </span>

            <div className="mt-[10px] flex w-full max-w-md justify-between sm:mt-1">
              <span className="text-gray">
                Điện thoại{": "}
                <a href="tel:02838386852" className="text-black">
                  02838386852
                </a>
              </span>
              <span className="text-gray mr-px">
                Fax{": "}
                <a href="tel:02838386852" className="text-black">
                  02838386853
                </a>
              </span>
            </div>

            <div className="mb-4 mt-5 flex w-full max-w-md justify-between">
              <div className="font-medium uppercase text-green">
                Tải app FUTA
                <div className="mt-2 flex gap-4">
                  <a
                    target="_blank"
                    className="relative"
                    href="http://onelink.to/futa.android"
                  >
                    <div className="relative min-h-[24px] w-[86px] object-cover">
                      <img
                        src="https://cdn.futabus.vn/futa-busline-cms-dev/CH_Play_712783c88a/CH_Play_712783c88a.svg"
                        alt=""
                      />
                    </div>
                  </a>

                  <a
                    target="_blank"
                    className="relative"
                    href="http://onelink.to/futa.ios"
                  >
                    <div className="relative min-h-[24px] w-[86px] object-cover">
                      <img
                        src="https://cdn.futabus.vn/futa-busline-cms-dev/App_Store_60da92cb12/App_Store_60da92cb12.svg"
                        alt=""
                      />
                    </div>
                  </a>
                </div>
              </div>

              <div className="font-medium uppercase text-green">
                Kết nối chúng tôi
                <div className="mt-2 flex gap-4">
                  <a
                    href="https://www.facebook.com/xephuongtrang"
                    target="_blank"
                  >
                    <img
                      className="ant-image-img transition-all duration-200 undefined"
                      src="https://cdn.futabus.vn/futa-busline-cms-dev/facebook_1830e1b97c/facebook_1830e1b97c.svg"
                      alt=""
                      height={27}
                      width={27}
                    />
                  </a>

                  <a
                    href="https://www.youtube.com/channel/UCs32uT002InnxFnfXCRN48A?view_as=subscriber"
                    target="_blank"
                  >
                    <img
                      className="ant-image-img transition-all duration-200 undefined"
                      src="https://cdn.futabus.vn/futa-busline-cms-dev/youtube_d5ef476c0e/youtube_d5ef476c0e.svg"
                      alt=""
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* right */}
          <div className="hidden max-w-lg flex-col gap-4 sm:flex sm:flex-row">
            <div className="flex flex-col">
              <div className="text-green h4 font-medium">FUTA Bus Lines</div>
              <div className="mt-1 flex max-w-md flex-col">
                {miniDirection.map((item, index) => (
                  <div
                    key={index}
                    className="mt-3 flex min-w-[140px] max-w-[200px] items-center font-medium"
                  >
                    <div className="border-rad mr-3 h-2 w-2 rounded-full bg-gray-300"></div>
                    <a href={item.url} target="_self">
                      {item.label}
                    </a>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col">
              <div className="text-green h4 font-medium">Hỗ trợ</div>
              <div className="mt-1 flex max-w-md flex-col">
                {supportFast.map((item, index) => (
                  <div
                    key={index}
                    className="mt-3 flex min-w-[140px] max-w-[200px] items-center font-medium"
                  >
                    <div className="border-rad mr-3 h-2 w-2 rounded-full bg-gray-300"></div>
                    <a href={item.url} target="_self">
                      {item.label}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* brand */}
      <div className="layout mb-6 grid grid-cols-2 gap-6 sm:mb-10 sm:flex sm:flex-wrap sm:justify-center">
        {footerBrand.map((item) => (
          <a key={item.id} target="_blank" className="flex-1" href={item.url}>
            <div className="aspect-[6/1] relative w-full">
              <div>
                <img
                  src={item.image}
                  alt=""
                  className="ant-image-img transition-all duration-200 aspect-[6/1] relative w-full"
                />
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="flex min-h-[40px] flex-col items-center justify-center bg-[#00613D] py-2 text-center text-white sm:flex-row">
        <span>
          © 2025
          <span className="mx-2">|</span>
          Bản quyền thuộc về Công ty Cổ Phần Xe khách Phương Trang - FUTA Bus
          Lines
        </span>
        <span className="mx-2 hidden sm:block">|</span>
        Chịu trách nhiệm quản lý nội dung: Ông Võ Duy Thành
      </div>
      {/* mm */}
    </footer>
  );
};

export default Footer;
