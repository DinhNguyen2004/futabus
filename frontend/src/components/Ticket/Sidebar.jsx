import { typeCar } from "../../lib/data";
import { rowSeat } from "../../lib/data";
import { Checkbox } from "antd";

const Sidebar = () => {
  return (
    <div className="header-sticky hidden 2lg:inline-block">
      <div className="card-box-shadown flex w-[360px] min-w-[360px] flex-col bg-white text-[15px] font-medium sm:rounded-xl">
        <div className="flex justify-between p-4">
          <span className="text-base uppercase">Bộ lọc tìm kiếm</span>
          <div className="flex cursor-pointer gap-2 text-[#E12424]">
            Bỏ lọc
            <img
              src="https://futabus.vn/images/icons/delete.svg"
              alt="delete"
              width={22}
              height={22}
            />
          </div>
        </div>
        <div className="p-4">
          <span>Giờ đi</span>
          <Checkbox.Group
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              width: "100%",
            }}
            className="checkbox-group-custom"
          >
            <Checkbox value="1">Sáng sớm 00:00 - 06:00</Checkbox>

            <Checkbox value="2">Buổi sáng 06:00 - 12:00</Checkbox>

            <Checkbox value="3">Buổi chiều 12:00 - 18:00</Checkbox>

            <Checkbox value="4">Buổi tối 18:00 - 24:00</Checkbox>
          </Checkbox.Group>
        </div>
        <div className="divide"></div>
        <div className="p-4">
          <span>Loại xe</span>
          <div className="mt-4 flex flex-wrap gap-2">
            {typeCar.map((v) => (
              <div
                key={v.value}
                className="cursor-pointer rounded-md border bg-white px-3 py-1 text-[14px] font-normal border-[#DDE2E8]"
              >
                {v.label}
              </div>
            ))}
          </div>
        </div>
        <div className="divide"></div>
        <div className="p-4">
          <span>Hàng ghế</span>
          <div className="mt-4 flex flex-wrap gap-2">
            {rowSeat.map((v) => (
              <div
                key={v.value}
                className="cursor-pointer rounded-md border bg-white px-3 py-1 text-[14px] font-normal border-[#DDE2E8]"
              >
                {v.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
