import React, { Fragment } from "react";

const ChoiceSeat = () => {
  return (
    <div className="mt-2 flex h-96 justify-center overflow-y-auto rounded-b-xl bg-[#FBFBFB] px-1 pb-4">
      <div className="flex w-full flex-col items-center">
        <div className="max-w-md">
          <div className="min-w-sm mx-auto flex w-[100%] max-w-2xl flex-col px-3 py-1 2lg:mx-0 2lg:w-auto">
            <div className="flex justify-between font-normal text-[15px]">
              <span className="mr-8 flex items-center">
                <div className="mr-2 h-4 w-4 rounded bg-[#D5D9DD] border-[#C0C6CC]"></div>
                Đã bán
              </span>

              <span className="mr-8 flex items-center">
                <div className="mr-2 h-4 w-4 rounded bg-[#DEF3FF] border-[#96C5E7]"></div>
                Còn trống
              </span>

              <span className=" flex items-center">
                <div className="mr-2 h-4 w-4 rounded bg-[#FDEDE8] border-[#F8BEAB]"></div>
                Đang chọn
              </span>
            </div>
            <div className="my-4 flex flex-row text-center font-medium gap-4 sm:gap-6 justify-center">
              <div className="flex min-w-[50%] flex-col md:min-w-[153px]">
                <div className="icon-gray flex w-full justify-center p-2 text-sm ">
                  <span>Tầng dưới</span>
                </div>
                <div className="divide mb-4 2lg:hidden"></div>
                {/* Ghế */}
                <table>
                  <tbody>
                    <tr className="flex items-center gap-1 justify-between">
                      <td className="relative mt-1 flex justify-center text-center cursor-not-allowed">
                        <img
                          src="https://futabus.vn/images/icons/seat_disabled.svg"
                          alt="seat icon"
                          width={34}
                        />
                        <span className="absolute text-sm font-semibold lg:text-[10px] text-[#A2ABB3] top-1">
                          A01
                        </span>
                      </td>
                      <td style={{ position: "relative", width: "24px" }}></td>
                      <td style={{ position: "relative", width: "34px" }}></td>
                      <td style={{ position: "relative", width: "24px" }}></td>
                      <td className="relative mt-1 flex justify-center text-center cursor-not-allowed">
                        <img
                          src="https://futabus.vn/images/icons/seat_disabled.svg"
                          alt="seat icon"
                          width={34}
                        />
                        <span className="absolute text-sm font-semibold lg:text-[10px] text-[#A2ABB3] top-1">
                          A02
                        </span>
                      </td>
                    </tr>

                    {Array.from({ length: 5 }).map((_, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className="flex items-center gap-1 justify-between"
                      >
                        {Array.from({ length: 3 }).map((_, seatIndex) => {
                          const seatNumber = rowIndex * 3 + seatIndex + 3;
                          const seatLabel = `A${String(seatNumber).padStart(2, "0")}`;

                          return (
                            <Fragment key={seatLabel}>
                              <td className="relative  mt-1 flex justify-center text-center cursor-not-allowed">
                                <img
                                  src="https://futabus.vn/images/icons/seat_disabled.svg"
                                  alt="seat icon"
                                  width={34}
                                />
                                <span className="absolute text-sm font-semibold lg:text-[10px] text-[#A2ABB3] top-1">
                                  {seatLabel}
                                </span>
                              </td>

                              {seatIndex < 2 && (
                                <td
                                  style={{
                                    position: "relative",
                                    width: "24px",
                                  }}
                                ></td>
                              )}
                            </Fragment>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="flex min-w-[50%] flex-col md:min-w-[153px]">
                <div className="icon-gray flex w-full justify-center p-2 text-sm">
                  <span>Tầng trên</span>
                </div>
                <div className="divide mb-4 2lg:hidden"></div>
                <table>
                  <tbody>
                    <tr className="flex items-center gap-1 justify-between">
                      <td className="relative mt-1 flex justify-center text-center cursor-not-allowed">
                        <img
                          src="https://futabus.vn/images/icons/seat_disabled.svg"
                          alt="seat icon"
                          width={34}
                        />
                        <span className="absolute text-sm font-semibold lg:text-[10px] text-[#A2ABB3] top-1">
                          B01
                        </span>
                      </td>
                      <td style={{ position: "relative", width: "24px" }}></td>
                      <td style={{ position: "relative", width: "34px" }}></td>
                      <td style={{ position: "relative", width: "24px" }}></td>
                      <td className="relative mt-1 flex justify-center text-center cursor-not-allowed">
                        <img
                          src="https://futabus.vn/images/icons/seat_disabled.svg"
                          alt="seat icon"
                          width={34}
                        />
                        <span className="absolute text-sm font-semibold lg:text-[10px] text-[#A2ABB3] top-1">
                          B02
                        </span>
                      </td>
                    </tr>
                    {Array.from({ length: 5 }).map((_, rowIndex) => (
                      <tr
                        key={rowIndex}
                        className="flex items-center gap-1 jusify-between"
                      >
                        {Array.from({ length: 3 }).map((_, seatIndex) => {
                          const seatNumber = rowIndex * 3 + seatIndex + 3;
                          const seatLabel = `B${String(seatNumber).padStart(2, "0")}`;

                          return (
                            <Fragment key={seatLabel}>
                              <td className="relative mt-1 flex justify-center text-center cursor-not-allowed">
                                <img
                                  src="https://futabus.vn/images/icons/seat_disabled.svg"
                                  alt="seat icon"
                                  width={34}
                                />
                                <span className="absolute text-sm font-semibold lg:text-[10px] text-[#A2ABB3] top-1">
                                  {seatLabel}
                                </span>
                              </td>

                              {seatIndex < 2 && (
                                <td
                                  style={{
                                    position: "relative",
                                    width: "24px",
                                  }}
                                ></td>
                              )}
                            </Fragment>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="divide mb-3"></div>
      </div>
    </div>
  );
};

export default ChoiceSeat;
