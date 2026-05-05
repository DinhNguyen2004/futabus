import { Calendar } from "antd";
import dayjs from "dayjs";
import updateLocale from "dayjs/plugin/updateLocale";
import "dayjs/locale/vi";
import "./test.css";

dayjs.extend(updateLocale);

dayjs.updateLocale("vi", {
  weekStart: 1,
  // weekdaysMin: ["CN", "T2", "T3", "T4", "T5", "T6", "T7"],
});

const App = ({ value, setValue, handleSelect }) => {
  const today = dayjs().startOf("day");
  const nextMonth = today.add(1, "month");

  const endNextMonth = today.add(1, "month").endOf("month");

  const isCurrentMonth = value ? value.isSame(today, "month") : "";
  const isNextMonth = value ? value.isSame(nextMonth, "month") : "";

  // disable ngày không hợp lệ
  const disabledDate = (current) => {
    return current.isBefore(today) || current.isAfter(endNextMonth);
  };

  // header custom
  const customHeader = () => (
    <div className="flex items-center py-6 text-sm font-medium uppercase">
      <div
        className={`icon-gray flex flex-1 rotate-180 cursor-pointer justify-center ${
          isCurrentMonth ? "invisible pointer-events-none" : ""
        }`}
        onClick={() => setValue(value.subtract(1, "month"))}
      >
        <img src="https://futabus.vn/images/icons/arrow.svg" alt="arrow" />
      </div>

      <div className="flex flex-1 justify-center">
        Tháng {value ? value.format("M/YYYY") : ""}
      </div>

      <div
        className={`icon-gray flex flex-1 cursor-pointer justify-center ${
          isNextMonth ? "invisible pointer-events-none" : ""
        }`}
        onClick={() => setValue(value.add(1, "month"))}
      >
        <img src="https://futabus.vn/images/icons/arrow.svg" alt="arrow" />
      </div>
    </div>
  );

  return (
    <Calendar
      value={value}
      onChange={(val) => setValue(val)}
      headerRender={customHeader}
      disabledDate={disabledDate}
      fullCellRender={(date) => {
        // không render ngày ngoài tháng
        if (!date.isSame(value, "month")) return null;

        // không render ngày bị disable
        if (disabledDate(date)) return null;

        return (
          <div
            className="h-16 flex items-center justify-center border cursor-pointer"
            onClick={() => handleSelect()}
          >
            {date.date()}
          </div>
        );
      }}
      locale={{
        lang: { locale: "vi" },
      }}
    />
  );
};

export default App;
