import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import ScholarshipDetails from './pages/ScholarshipDetails';
import Favourites from './pages/Favourites';

// Main App Component — sets up routing for all pages
function App() {
  return (
    <BrowserRouter>
      {/* Header shown on all pages */}
      <Header />

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/scholarship/:id" element={<ScholarshipDetails />} />
        <Route path="/favourites" element={<Favourites />} />
      </Routes>

      {/* Footer shown on all pages */}
      <Footer />

      {/* Scroll to top floating button */}
      <ScrollToTop />
    </BrowserRouter>
  );
}

export default App;
