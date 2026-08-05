import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";

import HomePage from "./pages/HomePage";
import SchedulePage from "./pages/SchedulePage";
import SearchTicket from "./pages/SearchTicket";
import NewsPage from "./pages/NewsPage";
import Contact from "./pages/Contact";
import LoginPage from "./pages/LoginPage";
import About from "./pages/About";
import OrderTicket from "./pages/OrderTicket";
import { ConfigProvider } from "antd";
import { antTheme } from "./lib/themeAnt";
function App() {
  return (
    <ConfigProvider theme={antTheme}>
      <BrowserRouter>
        <Header />
        <Routes>
          {/* Chưa login mới vào được */}
          <Route path="/dang-nhap" element={<LoginPage />} />

          {/* Phải login mới vào được */}
          <Route path="/" element={<HomePage />} />
          <Route path="/lich-trinh" element={<SchedulePage />} />
          <Route path="/tra-cuu-ve" element={<SearchTicket />} />
          <Route path="/tin-tuc" element={<NewsPage />} />
          <Route path="/lien-he" element={<Contact />} />
          <Route path="/ve-chung-toi" element={<About />} />
          <Route path="/dat-ve" element={<OrderTicket />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
