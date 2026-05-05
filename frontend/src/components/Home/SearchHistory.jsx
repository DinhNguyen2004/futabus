import "./Home.css";
const SearchHistory = () => {
  return (
    <div className="mb-6 flex flex-col">
      <div className="mb-4 text-[20px] font-semibold text-[#00613d] 2lg:mb-3 2lg:ml-4 2lg:text-sm 2lg:font-medium 2lg:text-black">
        Tìm kiếm gần đây
      </div>

      <div className="no-scrollbar flex w-full gap-6 overflow-y-auto pb-1 pl-4 2lg:pl-0">
        <div className="recent-search-card flex cursor-pointer flex-col items-start justify-start px-5 pt-2">
          <span className="text-[15px] font-medium">
            Bình Định - TP.Hồ Chí Minh
          </span>
          <span className="text-gray text-[13px]">09/03/2026</span>
        </div>
      </div>
    </div>
  );
};

export default SearchHistory;
