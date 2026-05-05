import React, { useState } from "react";
import { Pagination } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { newsDetail } from "../../lib/dataNews";

const NewsPagination = () => {
  const lengthNews = newsDetail.length;

  console.log(lengthNews);
  const [page, setPage] = useState(86);

  return (
    <div className="mt-4 flex justify-center">
      <Pagination
        current={page}
        total={910}
        pageSize={10}
        onChange={(p) => setPage(p)}
        showSizeChanger={false}
        itemRender={(page, type, originalElement) => {
          if (type === "prev") {
            return (
              <a>
                <LeftOutlined />
              </a>
            );
          }

          if (type === "next") {
            return (
              <a>
                <RightOutlined />
              </a>
            );
          }

          return originalElement;
        }}
      />
    </div>
  );
};

export default NewsPagination;
