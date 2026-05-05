import { useState } from "react";
import { dataAboutMore } from "../../lib/dataAboutMore";
const AboutMore = () => {
  const [open, setOpen] = useState(false);
  console.log(dataAboutMore);
  const handleOpen = () => {
    setOpen((prev) => !prev);
  };
  return (
    <>
      {open &&
        dataAboutMore.map((v) => (
          <div
            key={v.id}
            className={`${v.id === 1 ? "mt-8" : "mt-16"} flex w-full flex-col items-start gap-6 ${v.id % 2 === 0 ? "sm:flex-row-reverse" : "sm:flex-row"}`}
          >
            <div className="aspect-[3/2] w-full sm:flex-1">
              <div className="relative rounded-[10px]">
                <div>
                  <img
                    src={v.image}
                    alt="alt"
                    loading="lazy"
                    className="ant-image-img transition-all duration-200 relative rounded-[10px]"
                  />
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="text-orange mb-6 text-[22px] font-semibold sm:text-[42px] sm:leading-[50px]">
                {v.title}
              </div>

              <div className="content-editor ck-content">
                <p style={{ columnCount: 1 }}>{v.subscription}</p>
              </div>
            </div>
          </div>
        ))}
      <div
        className="mx-auto mt-8 flex w-28 cursor-pointer items-center justify-center gap-2 text-[18px] text-[#A2ABB3]"
        onClick={handleOpen}
      >
        {open ? "Rút gọn" : "Xem thêm"}
        <img
          src="https://futabus.vn/images/icons/arrow_right.svg"
          alt="arrow icon"
          width={9}
          className="rotate-90"
        />
      </div>
    </>
  );
};

export default AboutMore;
