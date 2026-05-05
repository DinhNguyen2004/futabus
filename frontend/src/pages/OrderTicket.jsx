import Banner from "../components/Home/Banner/Banner";
import Ticket from "../components/Ticket/Ticket";

const OrderTicket = () => {
  return (
    <main className="w-full new-background-color">
      <div className="max-w-[1128px] mx-auto pb-2 md:pb-8 2lg:block">
        <div className="hidden 2lg:block">
          <Banner />
        </div>

        <Ticket />
      </div>
    </main>
  );
};

export default OrderTicket;
