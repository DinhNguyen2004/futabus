import { Tabs } from "antd";
import "./TabsCard.css";
import ChoiceSeat from "./ChoiceSeat/ChoiceSeat";
import Transform from "./Transform/Transform";
import Policy from "./Policy/Policy";
import Schedule from "./Schedule/Schedule";

const items = [
  {
    key: "1",
    label: (
      <div className="flex justify-center gap-3 text-[15px] font-medium">
        <span>Chọn ghế</span>
      </div>
    ),
    children: <ChoiceSeat />,
  },
  {
    key: "2",
    label: (
      <div className="flex justify-center gap-3 text-[15px] font-medium">
        <span>Lịch trình</span>
      </div>
    ),
    children: <Schedule />,
  },
  {
    key: "3",
    label: (
      <div className="flex justify-center gap-3 text-[15px] font-medium">
        <span>Trung chuyển</span>
      </div>
    ),
    children: <Transform />,
  },
  {
    key: "4",
    label: (
      <div className="flex justify-center gap-3 text-[15px] font-medium">
        <span>Chính sách</span>
      </div>
    ),
    children: <Policy />,
  },
];
const TabsCard = () => (
  <Tabs className="tab-action-btns w-full" defaultActiveKey="1" items={items} />
);
export default TabsCard;
