import React from "react";
import TopNews from "../components/News/TopNews";
import ContentNews from "../components/News/ContentNews";
const NewsPage = () => {
  return (
    <div className="w-full">
      <div className="mx-2 2lg:mx-0">
        <TopNews />
        <ContentNews />
      </div>
    </div>
  );
};

export default NewsPage;
