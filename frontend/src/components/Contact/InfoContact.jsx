import React from "react";
import { Collapse } from "antd";
const InfoContact = () => {
  const infoContent = [
    {
      id: 1,
      label: "Địa chỉ",
      value: "486-486A Lê Văn Lương, Phường Tân Hưng,TPHCM, Việt Nam.",
      url: "",
    },
    {
      id: 2,
      label: "Website",
      value: "https://futabus.vn/",
      url: "https://futabus.vn/",
    },
    {
      id: 3,
      label: "Điện thoại",
      value: "02838386852",
      url: "tel:02838386852",
    },
    {
      id: 4,
      label: "Fax",
      value: "02838386853",
      url: "tel:02838386853",
    },
    {
      id: 5,
      label: "Email",
      value: "hotro@futa.vn",
      url: "mailto:hotro@futa.vn",
    },
    {
      id: 6,
      label: "Hotline",
      value: "19006067",
      url: "tel:19006067",
    },
  ];
  const contentBox = (
    <div className="flex flex-col gap-2 pl-2 text-base leading-6">
      <div className="text-lg font-medium text-orange mb-2">
        CÔNG TY CỔ PHẦN XE KHÁCH PHƯƠNG TRANG - FUTA BUS LINES
      </div>

      {infoContent.map((v) => (
        <span key={v.id} className="text-gray">
          {v.label}:{" "}
          {v.id === 1 ? (
            <span className="text-[#111] font-medium">{v.value}</span>
          ) : (
            <a
              className="!text-[#111] font-medium"
              target="_blank"
              href={v.url}
            >
              {v.value}
            </a>
          )}
        </span>
      ))}
    </div>
  );
  const items = [
    {
      key: "1",
      label: (
        <span className="flex gap-2">
          <img
            className="rotate-[270deg]"
            src="https://futabus.vn/images/icons/icon_form_droplist.svg"
            alt="arrow"
            style={{
              filter:
                "invert(0%) sepia(0%) saturate(0%) hue-rotate(30deg) brightness(0%) contrast(0%)",
            }}
          />
          FUTA BUS LINES
        </span>
      ),
      children: contentBox,
      showArrow: false,
      styles: {
        header: { background: "#fff" },
        body: { background: "#fff" },
      },
    },
  ];
  return (
    <div className="flex flex-col sm:min-h-[450px] sm:min-w-[300px] sm:max-w-[413px]">
      <div className="text-xl pl-4  font-bold uppercase sm:pl-0">
        Liên hệ chúng tôi
      </div>
      <Collapse bordered={false} items={items} defaultActiveKey={["1"]} />
    </div>
  );
};

export default InfoContact;
