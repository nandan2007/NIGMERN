import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import your pages (you will create these)
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Contact from "./pages/Contact";
import AdminLogin from "./pages/AdminLogin";
import CustomerLogin from "./pages/CustomerLogin";
import AdminRegister from "./pages/AdminRegister";
import CustomerRegister from "./pages/CustomerRegister";
import Navbar from "./components/Navebar";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div style={{ marginTop: "90px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/customer-login" element={<CustomerLogin />} />
          <Route path="/admin-register" element={<AdminRegister />} />
          <Route path="/customer-register" element={<CustomerRegister />} />
        </Routes>
        <Footer/>
      </div>

    </BrowserRouter>
  );
}

export default App;
