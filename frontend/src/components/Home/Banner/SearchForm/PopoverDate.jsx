import dayjs from "dayjs";
import "dayjs/locale/vi";
import { Popover } from "antd";
import CustomCalendar from "../../../ui/Calendar.jsx";

dayjs.locale("vi");

const PopoverDate = ({ label, open, setOpen, value, setValue, onSelected }) => {
  // const [selectedDate, setSelectedDate] = useState(dayjs());
  const date = value ? value.format("DD/MM/YYYY") : "";
  const day = value ? value.locale("vi").format("dddd") : "";

  const handleSelect = (value) => {
    setValue(value);

    if (onSelected) {
      onSelected();
    } else {
      setTimeout(() => {
        setOpen((prev) => prev + 1);
      }, 500);
    }
  };

  const elementDate = (
    <div className="flex w-screen flex-col 2lg:w-[400px]">
      <div className="flex w-screen flex-col 2lg:w-[400px] 2lg:px-4">
        <div className="mb-1 hidden w-full gap-4 2lg:flex">
          <div className="flex-1">
            <label>{label}</label>
            <div className="input-search mt-2 flex cursor-pointer items-center input-focus-custom">
              {value ? value.format("DD/MM/YYYY") : "Thêm ngày về"}
            </div>
          </div>
        </div>

        <CustomCalendar
          value={value}
          setValue={(date) => setValue(date)}
          handleSelect={handleSelect}
        />
      </div>
    </div>
  );

  return (
    <div className="mr-4 flex-1 flex-col">
      <label className="ml-5 text-[14px] text-[#111]">{label}</label>

      <Popover
        open={open}
        onOpenChange={(next) => setOpen(next)}
        content={elementDate}
        trigger="click"
        arrow={false}
      >
        <div
          className={`input-search item-start mt-1 flex w-full cursor-pointer font-medium 2lg:items-center
          ${open ? "input-focus-custom" : ""}
          ${
            !date ? "justify-center text-[#A2ABB3]" : "justify-start text-base"
          }`}
        >
          <span>
            {date || "Thêm ngày về"}
            <div className="text-[13px] font-normal leading-[15px] text-[#4A4A4A]">
              <span className="max-w-[140px] truncate 2lg:max-w-[220px] ">
                {day}
              </span>
            </div>
          </span>
        </div>
      </Popover>
    </div>
  );
};

export default PopoverDate;
