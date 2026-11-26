import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import GeneralCheckup from "./pages/GeneralCheckup";
import LaboratoryAndDiagnostics from "./pages/LaboratoryAndDiagnostics";
import EmergencyCare from "./pages/EmergencyCare";
import Doctors from "./pages/Doctors";
import ContactUs from "./pages/ContactUs";

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const App = () => {
  return (
    <BrowserRouter>

  <ScrollToTop />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />

        {/* Services */}
        <Route path="/services" element={<Services />} />
        <Route path="/services/general-checkup" element={<GeneralCheckup />} />
        <Route
          path="/services/laboratory-diagnostics"
          element={<LaboratoryAndDiagnostics />}
        />
        <Route path="/services/emergency-care" element={<EmergencyCare />} />

        <Route path="/doctors" element={<Doctors />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;