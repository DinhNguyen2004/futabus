import React, { useState, useEffect } from "react";
import authorizedAxiosInstance from "../../utils/authorizedAxios";
import { Dropdown, message, Space } from "antd";
import { handleLogoutAPI } from "../../apis";
import { useNavigate } from "react-router-dom";
const onClick = ({ key }) => {
  message.info(`Click on item ${key}`);
};

const TopBar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await authorizedAxiosInstance.get("/access");
        setUser(res.data);
      } catch (error) {
        // Chưa đăng nhập thì không làm gì cả
        setUser(null);
        throw error;
      }
    };

    fetchData();
  }, []);

  const handleLogout = async () => {
    await handleLogoutAPI();
    setUser(null);
    navigate("/dang-nhap");
  };
  const items = [
    {
      key: "1",
      icon: (
        <img
          src="https://futabus.vn/images/header/profile/futaPay.svg"
          alt=""
          width={26}
          height={26}
        />
      ),
      label: "FutaPay",
    },
    {
      key: "2",
      icon: (
        <img
          src="https://futabus.vn/images/header/profile/Profile.svg"
          alt=""
          width={26}
          height={26}
        />
      ),
      label: "Thông tin tài khoản",
    },
    {
      key: "3",
      icon: (
        <img
          src="https://futabus.vn/images/header/profile/History.svg"
          alt=""
          width={26}
          height={26}
        />
      ),
      label: "Lịch sử mua vé",
    },
    {
      key: "4",
      icon: (
        <img
          src="https://futabus.vn/images/header/profile/Password.svg"
          alt="reset password"
          width={26}
          height={26}
        />
      ),
      label: "Đặt lại mật khẩu",
    },
    {
      key: "5",
      icon: (
        <img
          src="https://futabus.vn/images/header/profile/Logout.svg"
          alt="exit login"
          width={26}
          height={26}
        />
      ),
      label: (
        <button onClick={handleLogout} className="w-full text-left">
          Đăng xuất
        </button>
      ),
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
        {/* K có user */}
        {!user ? (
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
        ) : (
          <div className="flex h-8 2lg:mr-1">
            <Dropdown
              menu={{ items, onClick }}
              styles={{
                root: {
                  width: 240,
                },
              }}
              popupRender={(menu) => (
                <div
                  style={{
                    borderRadius: 16,
                    padding: 8,
                    background: "white",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
                  }}
                >
                  {menu}
                </div>
              )}
            >
              <div
                className="flex cursor-pointer items-center gap-4"
                onClick={(e) => e.preventDefault()}
              >
                <div className="h-8 rounded-full">
                  <img
                    src="https://futabus.vn/_next/static/media/person.abc5e83c.svg"
                    alt=""
                    width={32}
                    height={32}
                  />
                </div>
                <span className="font-medium text-white">{user?.name}</span>
                <img
                  src="https://futabus.vn/images/icons/icon_form_droplist.svg"
                  alt="icon_drop_list"
                />
              </div>
            </Dropdown>
          </div>
        )}

        {/* có user */}
      </div>
    </div>
  );
};

export default TopBar;
