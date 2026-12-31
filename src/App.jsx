import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import History from './pages/History';
import Festivals from './pages/Festivals';
import Gallery from './pages/Gallery';
import Offerings from './pages/Offerings';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
export default function App() {
  return (
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="history" element={<History />} />
          <Route path="festivals" element={<Festivals />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="offerings" element={<Offerings />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
  );
}
