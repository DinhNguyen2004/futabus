import { TripFilters } from "../../lib/data";
import Card from "./Card/Card";
const Dashboard = () => {
  return (
    <div className="flex w-full flex-col overflow-x-hidden">
      <div className="header-sticky new-background-color">
        <div className="hidden text-xl font-medium 2lg:block">
          Bình Định - TP. Hồ Chí Minh
        </div>

        {/* Mobile later */}
        <div className="header-popover-custom 2lg:hidden"></div>
        <div className="block 2lg:hidden"></div>

        <div className="flex w-full gap-3 overflow-x-auto overflow-y-hidden p-3 lg:px-0">
          {TripFilters.map((v) => (
            <div
              key={v.value}
              className="text-2lg flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md border px-4 py-1 transition-colors border-[#DDE2E8] bg-white"
            >
              <img
                src={v.url}
                alt="icon"
                width={20}
                height={20}
                loading="lazy"
              />
              {v.label}
            </div>
          ))}
        </div>

        {/* Card */}
        <Card />
      </div>
    </div>
  );
};

export default Dashboard;
