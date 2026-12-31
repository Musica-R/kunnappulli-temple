import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from '../components/common/Header';
import ScrollProgress from '../components/common/ScrollProgress';
import BackToTop from '../components/common/BackToTop';
import PageTransition from '../components/common/PageTransition';
import CustomCursor from '../components/common/CustomCursor';
import FloatingActions from '../components/common/FloatingActions';
import SloganBand from '../components/common/SloganBand';
import Footer from '../components/common/Footer';
import ScrollReveal from '../components/animations/ScrollReveal';
export default function MainLayout() {
  const { pathname } = useLocation();
  const lenisRef = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis();
    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); lenisRef.current = null; };
  }, []);
  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual';
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return (<><a className="skip" href="#main">{document.documentElement.lang === 'ml' ? 'ഉള്ളടക്കത്തിലേക്ക് പോകുക' : 'Skip to content'}</a><ScrollProgress /><Header /><main id="main"><PageTransition key={pathname}><Outlet /></PageTransition></main><SloganBand /><Footer /><BackToTop /><FloatingActions /><CustomCursor /><ScrollReveal /></>);
}