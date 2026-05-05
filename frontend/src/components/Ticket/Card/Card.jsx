import TabsCard from "./TabsCard/TabsCard";
import { Button } from "antd";

const Card = () => {
  return (
    <div className="w-full overflow-y-auto overflow-x-hidden">
      <div className="card-box-shadown mb-2 flex w-full flex-col border border-[#DDE2E8] bg-white pt-3 md:pt-6 2lg:mb-6 2lg:rounded-xl box-style-90">
        {/* 1 */}
        <div className="px-3 md:px-6">
          {/* 1.1 */}
          <div className="flex items-start gap-10">
            {/* 1.1.1 */}
            <div className="flex w-full flex-col">
              {/* 1.1.1.1 */}
              <div className="flex items-center justify-between gap-4">
                <span className="text-2xl font-medium">08:30</span>
                <div className="flex w-full items-center">
                  <img
                    src="https://futabus.vn/images/icons/pickup.svg"
                    alt="pickup"
                  />
                  <span className="flex-1 border-b-2 border-dotted"></span>
                  <span className="text-gray text-center leading-4">
                    10 giờ - 650Km
                    <br />
                    <span className="text-[13px]">(Asian/Ho Chi Minh)</span>
                  </span>
                  <span className="flex-1 border-b-2 border-dotted"></span>
                  <img
                    src="https://futabus.vn/images/icons/station.svg"
                    alt="station"
                  />
                </div>
                <span className="text-2xl font-medium">18:30</span>
              </div>
              {/* 1.1.1.2 */}
              <div className="mt-3 flex justify-between text-[13px] font-normal">
                <div className="flex-1">
                  <span className="text-[15px] font-medium">
                    Bến xe Quy Nhơn
                  </span>
                  <br />
                  <span className="text-gray mt-2"></span>
                </div>

                <div className="flex-1 text-right">
                  <span className="text-[15px] font-medium">
                    Bến xe Quy Nhơn
                  </span>
                  <br />
                  <span className="text-gray mt-2"></span>
                </div>
              </div>
            </div>
            {/* 1.1.2 */}
            <div className="text-gray hidden min-w-[200px] flex-wrap items-center gap-2 2lg:flex">
              <div className="h-[6px] w-[6px] rounded-full bg-[#C8CCD3]"></div>
              <span>Limousine</span>
              <div className="h-[6px] w-[6px] rounded-full bg-[#C8CCD3]"></div>
              <span className="text-green">8 chỗ trống</span>
              <span className="mt-2 w-full text-end text-lg font-semibold text-orange">
                360.000 đ
              </span>
            </div>
          </div>
          {/* 1.2 */}
          <div className="text-yellow flex text-[13px]">
            <span className="mr-4 underline">Lưu ý:</span>
            <div className="flex [&_*]:!text-[13px]">
              Quý Khách đang chọn tuyến xe có lộ trình đi Cao tốc Phan Thiết Dầu
              Giây. Lưu ý không nhận
            </div>
            <div className="ml-1 cursor-pointer lowercase">
              <span className="text-orange">...Xem thêm</span>
            </div>
          </div>
          {/* 1.3 */}
          <div className="divide my-3 2lg:my-4"></div>
        </div>
        {/* 2 OptionCard*/}
        <div className="relative hidden w-full 2lg:flex">
          <TabsCard />

          <button
            type="button"
            className="bg-orange ant-btn ant-btn-round ant-btn-default button-default absolute right-5 z-10 hidden sm:block"
          >
            Chọn chuyến
          </button>
        </div>
        {/* 3 */}
      </div>
    </div>
  );
};

export default Card;
