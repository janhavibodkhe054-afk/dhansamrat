import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Franchise from './pages/Franchise';
import Products from './pages/Products';
import Founders from './pages/Founders';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-body">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1 pt-16 md:pt-20">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/franchise" element={<Franchise />} />
          <Route path="/products" element={<Products />} />
          <Route path="/founders" element={<Founders />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
