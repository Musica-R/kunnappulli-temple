import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
const Home = lazy(() => import('./pages/Home'));
const History = lazy(() => import('./pages/History'));
const Festivals = lazy(() => import('./pages/Festivals'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Offerings = lazy(() => import('./pages/Offerings'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
export default function App() {
  return (
    <Suspense fallback={null}>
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
    </Suspense>
  );
}
