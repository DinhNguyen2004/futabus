import "./ConnectUs.css";
const ConnectUs = () => {
  return (
    <section className="flex flex-col items-center px-4 py-6 text-center sm:p-10">
      <span className="home-title text-green">KẾT NỐI FUTA GROUP</span>
      <span className="home-title-content max-w-2xl">
        Kết nối đa dạng hệ sinh thái FUTA Group qua App FUTA: mua vé Xe Phương
        Trang, Xe Buýt, Xe Hợp Đồng, Giao Hàng,...
      </span>

      <div className="mb-4 mt-10">
        {/* desktop */}
        <div className="w-[100vw] relative hidden max-w-4xl sm:block sm:h-28 2lg:h-36">
          <img
            className="ant-image-img transition-all duration-200 w-[100vw] relative hidden max-w-4xl sm:block sm:h-28 2lg:h-36"
            src="https://cdn.futabus.vn/futa-busline-cms-dev/1_ketnoi_3c401512ac/1_ketnoi_3c401512ac.svg"
            alt="futa connect"
          />
        </div>
        {/* mobile */}
        <div className="aspect-[13/7] w-[96vw] relative sm:hidden">
          <img
            className="ant-image-img transition-all duration-200 aspect-[13/7] w-[96vw] relative sm:hidden"
            src="https://cdn.futabus.vn/futa-busline-web-cms-prod/Mobile_8c827bf843/Mobile_8c827bf843.png"
            alt="futa connect"
          />
        </div>
      </div>
    </section>
  );
};

export default ConnectUs;
