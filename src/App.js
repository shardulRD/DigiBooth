import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Landing from './pages/Landing';
import Shoot from './pages/Shoot';
import Layouts from './pages/Layouts';
import FAQ from './pages/FAQ';
import About from './pages/About';
import Privacy from './pages/Privacy';
import Contact from './pages/Contact';
import './styles/globals.css';

export default function App() {
  const [curLayout, setCurLayout] = useState(0);
  // shared camera starter ref passed via context if needed
  const handleEnterBooth = () => {
    // camera is started inside Shoot via useEffect
  };

  return (
    <BrowserRouter>
      <Navbar onEnterBooth={handleEnterBooth} />
      <Routes>
        <Route path="/" element={<Landing onEnterBooth={handleEnterBooth} />} />
        <Route path="/shoot" element={
          <Shoot
            initialLayout={curLayout}
            onLayoutChange={setCurLayout}
          />
        } />
        <Route path="/layouts" element={
          <Layouts
            curLayout={curLayout}
            onSelect={setCurLayout}
          />
        } />
        <Route path="/faq"     element={<FAQ />} />
        <Route path="/about"   element={<About />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*"        element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
