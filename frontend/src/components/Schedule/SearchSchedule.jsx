import { Input } from "antd";
import "./Schedule.css";

const SearchIcon = (
  <img src="https://futabus.vn/images/icons/search.svg" alt="search icon" />
);

const SearchSchedule = ({
  fromLocation,
  setFromLocation,
  toLocation,
  setToLocation,
}) => {
  const handleSwapLocation = () => {
    setFromLocation(toLocation);
    setToLocation(fromLocation);
  };

  return (
    <div className="schedule-input-form relative flex w-full justify-center gap-4">
      <Input
        value={fromLocation}
        prefix={SearchIcon}
        placeholder="Nhập điểm đi"
        onChange={(e) => setFromLocation(e.target.value)}
      />
      <img
        src="https://futabus.vn/images/icons/switch_location.svg"
        alt="switch location icon"
        className="switch-location"
        onClick={handleSwapLocation}
      />
      <Input
        value={toLocation}
        prefix={SearchIcon}
        placeholder="Nhập điểm đến"
        onChange={(e) => setToLocation(e.target.value)}
      />
    </div>
  );
};

export default SearchSchedule;
