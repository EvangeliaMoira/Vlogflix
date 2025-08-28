import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './Home.jsx'
import Header from './components/Header.jsx';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SignUp from './components/SignUp.jsx';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <div className="min-h-screen bg-black py-5 px-16">
        {/* Header stays on top for all pages */}
        <Header />

        {/* Page content */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/about" element={<About/>} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
      </div>
    </Router>
  </StrictMode>
);