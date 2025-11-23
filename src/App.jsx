// import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";  
import Home from './pages/Home';
import About from './pages/About';
// import Services from './pages/Services';
import Appointment from './pages/Appointment';
import Contact from './pages/Contact';
import Departments from './pages/Departments';
import Login from './pages/Login';
import Doctors from './pages/Doctors';
import SingleDoctor from './pages/SingleDoctor';
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import SingleDept from "./components/Dept/Single-Dept";
import ScrollToTop from "./components/utils/ScrollToTop";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import Confirmation from "./pages/Confirmation";

function App() {

  return (
    <Router>
      <ScrollToTop />
      <Header/>
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route exact path="/about" element={<About />} />
        <Route exact path="/contact" element={<Contact />} />
        {/* <Route exact path="/services" element={<Services />} /> */}
        <Route exact path="/depts" element={<Departments />} />
        <Route exact path="/doctors" element={<Doctors />} />
        <Route exact path="/doctors/:id" element={<SingleDoctor />} />
        <Route exact path="/depts/:id" element={<SingleDept />} />
        <Route exact path="/appointment" element={<Appointment />} />
        <Route exact path="/appointment/:id/success" element={<Confirmation />} />
        <Route exact path="/login" element={<Login />} />
        <Route exact path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route exact path="/terms-conditions" element={<TermsConditions />} />
      </Routes>
      <Footer/>
    </Router>

  )
}

export default App
