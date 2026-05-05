import "./PopularTrip.css";
import { popularTrip } from "../../../lib/dataTrip";
function PopularTrip() {
  return (
    <section className="flex flex-col bg-[#FFF7F5] py-6 text-center sm:px-10">
      <span className="home-title text-[#00613D] uppercase">
        Tuyến phổ biến
      </span>
      <span className="home-title-content">
        Được khách hàng tin tưởng và lựa chọn
      </span>
      <div className="no-scrollbar layout mt-8 flex w-full gap-4 overflow-x-auto overflow-y-hidden pl-4 sm:justify-between sm:px-0">
        {/* x3 */}
        {popularTrip.map((card) => (
          <div
            key={card.id}
            className="popular-route-card card-box-shadown relative mx-auto mb-2 cursor-pointer text-left"
          >
            <div>
              <img
                className="transition-all duration-200 undefined"
                src={card.image}
                alt=""
                width={360}
                height={140}
              />
            </div>

            <div className="absolute left-4 top-16 z-10 text-white">
              <span className="text-[15px]">Tuyến xe từ</span>
              <br />
              <span className="text-xl font-semibold">{card.title}</span>
            </div>

            <div className="max-h-64 overflow-y-auto">
              {card.trips.map((v, i) => (
                <div
                  key={i}
                  className="flex flex-col border-b p-4 last-of-type:border-0"
                >
                  <div className="flex justify-between">
                    <span className="text-green text-lg font-medium">
                      {v.destination}
                    </span>

                    <span className="text-[15px] font-medium text-black">
                      {v.price.toLocaleString("vi-VN")}đ
                    </span>
                  </div>
                  <span className="text-gray text-[15px]">
                    {v.distance} - {v.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularTrip;
