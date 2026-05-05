import React from "react";

const Slogan = () => {
  return (
    <div className="relative hidden flex-auto flex-col items-start lg:flex">
      <div className="absolute left-10 top-8">
        <div className="relative min-h-[77px] min-w-[366px] object-cover">
          <img
            src="https://cdn.futabus.vn/futa-busline-cms-dev/logo_Text_fd1a850bb9/logo_Text_fd1a850bb9.svg"
            alt=""
            className="ant-image-img transition-all duration-200 relative min-h-[77px] min-w-[366px] object-cover"
          />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 top-14">
        <div className="relative aspect-[3/2] w-full max-w-[600px] object-cover">
          <img
            className="ant-image-img transition-all duration-200 relative aspect-[3/2] w-full max-w-[600px] object-cover"
            src="https://cdn.futabus.vn/futa-busline-cms-dev/TVC_00aa29ba5b/TVC_00aa29ba5b.svg"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default Slogan;
