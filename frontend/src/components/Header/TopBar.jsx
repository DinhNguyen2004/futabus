import React from "react";
import { Dropdown, Space } from "antd";

const TopBar = () => {
  // Later chua hoan thien
  const items = [
    {
      key: "1",
      label: (
        <>
          <img
            src="https://futabus.vn/images/icons/vietnam.svg"
            alt="language icon"
            width={26}
            height={26}
          />
          <span className="mx-[1/2rem] text-white uppercase">vi</span>
        </>
      ),
      extra: "⌘S",
    },
    {
      key: "2",
      label: "VI",
      extra: "⌘S",
    },
  ];

  return (
    <div className="2lg:content  2lg:max-w-[1128px] 2lg:mx-auto h-20 2lg:flex">
      {/* Left Button */}
      <div className="mt-4 flex flex-1 items-start">
        <Dropdown menu={{ items }}>
          <a onClick={(e) => e.preventDefault()}>
            <Space className="cursor-pointer">
              <img
                src="https://futabus.vn/images/icons/vietnam.svg"
                alt="language icon"
                width={26}
                height={26}
              />
              <span className="mx-[1/2rem] text-white uppercase">vi</span>
              <img
                src="https://futabus.vn/images/icons/icon_form_droplist.svg"
                alt="icon_form_droplist"
              />
            </Space>
          </a>
        </Dropdown>

        <div className="ml-4 border-l pl-4">
          <Dropdown menu={{ items }}>
            <a onClick={(e) => e.preventDefault()}>
              <Space className="cursor-pointer">
                <img
                  src="https://futabus.vn/images/icons/download_app.svg"
                  alt="download app icon"
                  width={26}
                  height={26}
                />
                <span className="mx-[1/2rem] text-white">Tải ứng dụng</span>
                <img
                  src="https://futabus.vn/images/icons/icon_form_droplist.svg"
                  alt="icon_form_droplist"
                />
              </Space>
            </a>
          </Dropdown>
        </div>
      </div>

      {/* Logo */}
      <div className="logo-banner z-10 mx-20">
        <a href="/">
          <img
            src="https://futabus.vn/_next/static/media/logo_new.8a0251b8.svg"
            alt="logo_banner"
            width={295}
            height={60}
            loading="lazy"
          />
        </a>
      </div>

      {/* Right Button */}
      <div className="mt-4 flex flex-1 justify-end">
        <div className="flex items-start gap-4 text-center text-sm font-medium">
          <a
            className="flex h-8 w-44 cursor-pointer items-center gap-3 rounded-2xl bg-white p-2 text-black"
            href="/dang-nhap"
          >
            <img
              src="https://futabus.vn/images/icons/person.svg"
              alt="person"
              width={20}
              height={20}
            />
            Đăng nhập/Đăng ký
          </a>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
