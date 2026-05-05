import "./Ticket.css";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";

const Ticket = () => {
  return (
    <div className="flex min-h-[400px] flex-col 2lg:flex-row 2lg:gap-6 2lg:pt-36">
      {/* 2 cái */}
      <Sidebar />
      <Dashboard />
    </div>
  );
};

export default Ticket;
