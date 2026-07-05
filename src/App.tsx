import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Topbar from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Dashboard";
import Students from "./pages/Student";
import AddStudent from "./pages/AddStudent";
import About from "./pages/About";

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMenuToggle = () => {
    if (window.innerWidth <= 768) {
      setMobileMenuOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  };

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-background">
        <Topbar onMenuToggle={handleMenuToggle} />

        <div className="flex flex-1">
          {mobileMenuOpen && (
            <button
              type="button"
              className="fixed inset-0 top-16 z-40 bg-gray-900/50 backdrop-blur-sm md:hidden"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close menu"
            />
          )}

          <Sidebar
            collapsed={sidebarCollapsed}
            mobileOpen={mobileMenuOpen}
            onCollapse={() => setSidebarCollapsed((prev) => !prev)}
            onCloseMobile={() => setMobileMenuOpen(false)}
          />

          <main className="flex-1 overflow-x-hidden p-4 md:p-6 lg:p-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/add" element={<AddStudent />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </main>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
