import Banner from "../components/Home/Banner/Banner.jsx";
import SearchHistory from "../components/Home/SearchHistory";
import FeaturedPromotion from "../components/Home/FeaturedPromotion/FeaturedPromotion.jsx";
import PopularTrip from "../components/Home/PopularTrip/PopularTrip.jsx";
import CompanyStats from "../components/Home/CompanyStats/CompanyStats.jsx";
import News from "../components/Home/News/News.jsx";
import ConnectUs from "../components/Home/ConnectUs/ConnectUs.jsx";
const HomePage = () => {
  return (
    <main className="w-full">
      <Banner />
      <FeaturedPromotion />
      <PopularTrip />
      <CompanyStats />
      <News />
      <ConnectUs />
    </main>
  );
};

export default HomePage;
