import React, { useState } from "react";
import { Select, Radio } from "antd";
import { NavLink } from "react-router-dom";
import PopoverTrip from "./PopoverTrip.jsx";
import { optionTicket } from "../../../../lib/data";
import PopoverDate from "./PopoverDate.jsx";
import dayjs from "dayjs";
import SearchHistory from "../../SearchHistory.jsx";

const SearchForm = () => {
  const [typeTicket, setTypeTicket] = useState("one");

  const [step, setStep] = useState(0);
  const [open, setOpen] = useState(false);

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const [fromDate, setFromDate] = useState(dayjs());
  const [toDate, setToDate] = useState(dayjs());

  const handleChangeTypeTicket = (e) => {
    setTypeTicket(e.target.value);
  };

  const handleNextStep = () => {
    setTimeout(() => {
      setStep((prev) => prev + 1);
      setOpen(true);
    }, 300);
  };
  const handleSubmit = () => {
    const dataFetch = {
      from,
      to,
      typeTicket,
      fromDate: fromDate.format("YYYY-MM-DD"),
      toDate: typeTicket === "two" ? toDate.format("YYYY-MM-DD") : null,
    };

    console.log("Tìm chuyến xe:", dataFetch);
  };
  return (
    <div className="search-form m-2 font-medium 2lg:m-auto xl:w-[1128px]">
      {/* Radio */}
      <div className="flex items-center justify-between text-[15px]">
        <Radio.Group
          onChange={handleChangeTypeTicket}
          value={typeTicket}
          options={optionTicket}
        />

        <span className="hidden cursor-pointer font-medium text-orange 2lg:contents">
          <NavLink to="/huong-dan-dat-ve-tren-web" className="text-orange">
            Hướng dẫn mua vé
          </NavLink>
        </span>
      </div>

      {/* Form */}
      <div className="grid grid-cols-1 pb-4 pt-4 2lg:grid-cols-2 2lg:gap-4">
        <div className="relative flex justify-center 2lg:gap-4">
          <PopoverTrip
            label="Điểm đi"
            placeholder="Chọn điểm đi"
            open={step === 0 && open}
            setOpen={(v) => {
              setStep(0);
              setOpen(v);
            }}
            province={from}
            setProvince={setFrom}
            onSelected={handleNextStep}
          />

          <PopoverTrip
            label="Điểm đến"
            placeholder="Chọn điểm đến"
            open={step === 1 && open}
            setOpen={(v) => {
              setStep(1);
              setOpen(v);
            }}
            province={to}
            setProvince={setTo}
            onSelected={handleNextStep}
          />
        </div>

        <div className="flex">
          <PopoverDate
            open={step === 2 && open}
            setOpen={(v) => {
              setStep(2);
              setOpen(v);
            }}
            label="Ngày đi"
            value={fromDate}
            setValue={setFromDate}
            onSelected={handleNextStep}
          />

          {typeTicket === "two" && (
            <PopoverDate
              open={step === 3 && open}
              setOpen={(v) => {
                setStep(3);
                setOpen(v);
              }}
              label="Ngày về"
              value={toDate}
              setValue={setToDate}
              onSelected={handleNextStep}
            />
          )}

          <div
            className={`flex flex-1 flex-col ${
              typeTicket === "two" ? "max-w-[60px] 2lg:max-w-[90px]" : ""
            }`}
          >
            <label className="ml-5 text-[14px] text-[#111]">Số vé</label>

            <Select
              suffixIcon={
                <img
                  src="https://futabus.vn/images/icons/arrow_down_select.svg"
                  alt=""
                  style={{ width: 32, height: 32 }}
                />
              }
              defaultValue="1"
              options={[
                { value: "1", label: "1" },
                { value: "2", label: "2" },
                { value: "3", label: "3" },
                { value: "4", label: "4" },
              ]}
              style={{ marginTop: "6px", paddingRight: "10px" }}
            />
          </div>
        </div>
      </div>

      {/* SearchHistory */}
      {/* <SearchHistory /> */}
      {/* Button */}
      <div className="relative flex w-full justify-center">
        <button
          onClick={handleSubmit}
          className="absolute z-10 h-12 rounded-full bg-orange px-20 text-base text-white transition duration-200 cursor-pointer"
        >
          Tìm chuyến xe
        </button>
      </div>
    </div>
  );
};

export default SearchForm;
