import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import Booking from './pages/Booking';
import BookingConfirm from './pages/BookingConfirm';
import StyleAdvisor from './pages/StyleAdvisor';
import LoyaltyCard from './pages/LoyaltyCard';
import WaitEstimate from './pages/WaitEstimate';
import More from './pages/More';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/booking/confirm" element={<BookingConfirm />} />
        <Route path="/style-advisor" element={<StyleAdvisor />} />
        <Route path="/loyalty" element={<LoyaltyCard />} />
        <Route path="/wait-estimate" element={<WaitEstimate />} />
        <Route path="/more" element={<More />} />
      </Routes>
    </Layout>
  );
}
