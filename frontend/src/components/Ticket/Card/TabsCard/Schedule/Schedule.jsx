const Schedule = () => {
  return (
    <div className="mt-2 flex h-96 justify-center overflow-y-auto rounded-b-xl bg-[#FBFBFB] px-1 pb-4">
      <div className="flex w-full flex-col overflow-auto pb-20 ">
        {/* list */}
        <div className="relative flex items-start px-4 text-[15px] text-black">
          <div className="absolute left-[78px] top-2 h-full border-r-2 border-dotted"></div>
          <span>08:30</span>
          <img
            className="z-10 mx-4 mt-1"
            src="https://futabus.vn/images/icons/pickup.svg"
            alt="start"
          />
          <div className="mb-4">
            <div>Quy Nhơn</div>
            <div className="text-gray text-[13px] leading-4">
              Bến xe Quy Nhơn, 71 đường Tây Sơn, KV 5, Phường Ghềnh Ráng, TP.
              Quy Nhơn
            </div>
          </div>
        </div>
        {/* x10 */}
        {Array.from({ length: 10 }).map(() => (
          <div className="relative flex items-start px-4 text-[15px] text-black">
            <div className="absolute left-[78px] top-2 h-full border-r-2 border-dotted"></div>
            <span>08:30</span>
            <img
              className="z-10 mx-4 mt-1"
              src="https://futabus.vn/images/icons/pickup_gray.svg"
              alt="start"
            />
            <div className="mb-4">
              <div>Quy Nhơn</div>
              <div className="text-gray text-[13px] leading-4">
                Bến xe Quy Nhơn, 71 đường Tây Sơn, KV 5, Phường Ghềnh Ráng, TP.
                Quy Nhơn
              </div>
            </div>
          </div>
        ))}
        {/* Note */}
        <div className="absolute bottom-0 z-20 rounded-b-lg bg-[#F7F7F7] px-4 py-2 text-[13px]">
          <span className="text-[15px] font-medium">Lưu ý</span>
          <br />
          <span>
            Thời gian các mốc lịch trình là thời gian dự kiến. Lịch trình này có
            thể thay đổi tuỳ vào tình hình thực tế xuất bến sớm hay trễ.
          </span>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
