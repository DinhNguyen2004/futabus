import React from "react";
import Brand from "../components/About/Brand";
import ContentAbout from "../components/About/ContentAbout";
import AboutMore from "../components/About/AboutMore";
const About = () => {
  return (
    <div className="max-w-[1128px] mx-auto unselectext px-4 py-10 xl:px-0">
      <div className="flex flex-col text-base">
        <Brand />
        {/* phan khac */}
        <AboutMore />

        <ContentAbout />
        <div className="mt-12 border-b"></div>
      </div>
    </div>
  );
};

export default About;
