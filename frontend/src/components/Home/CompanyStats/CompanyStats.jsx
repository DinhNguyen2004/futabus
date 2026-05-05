import { companyStats } from "../../../lib/dataTrip";

const CompanyStats = () => {
  return (
    <section className="flex flex-col items-center bg-white px-4 py-6 text-center sm:p-10">
      <span className="home-title text-green w-80 sm:w-full">
        FUTA BUS LINES - CHẤT LƯỢNG LÀ DANH DỰ
      </span>
      <span className="home-title-content">
        Được khách hàng tin tưởng và lựa chọn
      </span>
      <div className="layout mt-8 sm:grid sm:grid-cols-2 sm:gap-16">
        <div>
          {companyStats.map((items, index) => (
            <div key={index} className="mb-6 flex items-center">
              <div>
                <img src={items.icon} alt="" />
              </div>
              <div className="ml-4 flex flex-col text-left">
                <span className="text-2xl font-semibold text-black lg:text-3xl">
                  {items.value}
                  <span className="ml-3 text-base">{items.label}</span>
                </span>
                <span className="text-[#637280]">{items.description}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="relative hidden object-contain sm:block">
          <img
            src="https://cdn.futabus.vn/futa-busline-cms-dev/image_f922bef1bb/image_f922bef1bb.svg"
            alt=""
            style={{
              position: "absolute",
              height: "100%",
              width: "100%",
              inset: "0px",
              color: "transparent",
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default CompanyStats;
