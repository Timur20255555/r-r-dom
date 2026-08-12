import React from "react";
import { BrowserRouter, Routes, Route, Outlet } from "react-router-dom";

// Импорт страниц
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

// Импорт компонентов
import Header from "./components/Header";
import Footer from "./components/Footer";

// Компонент-обёртка (Layout) для основных страниц
const MainLayout = () => {
  return (
    <div className="bg-[#0b0c10] min-h-screen flex flex-col justify-between text-white">
      <Header />
      <main className="flex-grow">
        <Outlet /> {/* Сюда будут подставляться Home, About, Contact, Settings */}
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Главная группа путей с Header и Footer */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* Роут 404 вне MainLayout — Хедер и Футер здесь не появятся! */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;