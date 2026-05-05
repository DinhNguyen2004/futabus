import Header from "../components/Header/Header";
import SearchTicketForm from "../components/SearchTicket/SearchTicketForm";
const SearchTicket = () => {
  return (
    <div className="layout flex flex-col items-center justify-center py-8">
      <div className="text-xl text-green mb-6 font-medium">
        TRA CỨU THÔNG TIN ĐẶT VÉ
      </div>

      <SearchTicketForm />

      <div className="relative w-full xl:h-auto min-h-[400px]">
        Thông tin vé
      </div>
    </div>
  );
};

export default SearchTicket;
