import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import HomePage from "./pages/HomePage";
import SchedulePage from "./pages/SchedulePage";
import SearchTicket from "./pages/SearchTicket";
import NewsPage from "./pages/NewsPage";
import Contact from "./pages/Contact";
import LoginPage from "./pages/LoginPage";
import About from "./pages/About";
import { ConfigProvider } from "antd";
import { antTheme } from "./lib/themeAnt";
import OrderTicket from "./pages/OrderTicket";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <ConfigProvider theme={antTheme}>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/lich-trinh" element={<SchedulePage />} />

          <Route path="/tra-cuu-ve" element={<SearchTicket />} />

          <Route path="/tin-tuc" element={<NewsPage />} />

          <Route path="/lien-he" element={<Contact />} />

          <Route path="/ve-chung-toi" element={<About />} />

          <Route path="/dang-nhap" element={<LoginPage />} />

          <Route path="/dat-ve" element={<OrderTicket />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </ConfigProvider>
  );
}

export default App;
