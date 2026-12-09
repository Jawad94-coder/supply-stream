import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Stats from './components/Stats';
import About from './components/About';
import IndustryVerticals from './components/IndustryVerticals';
import LoadTracking from './components/LoadTracking';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import OTR from './components/OTR';
import Drayage from './components/Drayage';
import FTL from './components/FTL';
import Hazmat from './components/Hazmat';
import Warehousing from './components/Warehousing';
import WarehousingStorage from './components/WarehousingStorage';
import TransportationPage from './components/Transportation';
import SupplyChainPage from './components/SupplyChain';
import EndToEnd from './components/EndToEnd';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsConditions from './components/TermsConditions';
import Sitemap from './components/Sitemap';
import Footer from './components/Footer';
import './App.css';

function HomePage() {
  useEffect(() => {
    const scrollBtn = document.getElementById('scroll-top-btn');

    const onScroll = () => {
      const scrollY = window.scrollY;
      if (scrollBtn) {
        scrollBtn.classList.toggle('visible', scrollY > 400);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const header = document.getElementById('site-header');

    const onResize = () => {
      if (header) header.style.height = '';
    };

    const handleAnchorClick = (e) => {
      const anchor = e.currentTarget;
      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('#') || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        const headerHeight = header ? header.offsetHeight : 80;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    };

    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', handleAnchorClick);
    });

    window.addEventListener('resize', onResize);

    return () => {
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.removeEventListener('click', handleAnchorClick);
      });
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <main>
      <Hero />
      <Services />
      <Stats />
      <About />
      <IndustryVerticals />
    </main>
  );
}

const PAGE_TITLES = {
  '/': 'Supply Stream Corp – Freight Brokerage in Brooklyn, NY',
  '/load-tracking': 'Load Tracking',
  '/about-us': 'About Us',
  '/contact-us': 'Contact Us',
  '/otr': 'OTR Trucking Services',
  '/services/drayage': 'Drayage Services',
  '/services/ftl': 'FTL Freight Services',
  '/services/hazmat': 'Hazmat Freight Services',
  '/services/warehousing': 'Warehousing Services',
  '/services/warehousing-storage': 'Warehousing & Storage',
  '/services/transportation': 'Transportation Services',
  '/services/supply-chain': 'Supply Chain Services',
  '/services/end-to-end': 'End-to-End Freight Services',
  '/privacy-policy': 'Privacy Policy',
  '/terms-and-conditions': 'Terms & Conditions',
  '/sitemap': 'Sitemap',
};

const SITE = 'https://supplystreamcorp.com';
const DEFAULT_DESC = 'Freight brokerage and logistics across the U.S., Canada and Mexico. Supply Stream Corp, Brooklyn, NY: FTL, LTL, drayage, hazmat coordination and more, keeping your business and products moving forward.';
const PAGE_DESCRIPTIONS = {
  '/load-tracking': 'Track your shipment with Supply Stream Corp. Get load status updates and proof of delivery from our Brooklyn, NY freight brokerage team.',
  '/about-us': 'Learn about Supply Stream Corp, a Brooklyn, NY freight brokerage connecting shippers with vetted carriers across the U.S., Canada and Mexico.',
  '/contact-us': 'Contact Supply Stream Corp for a freight quote. Call +1 (347) 205-8368 or send us a message about FTL, LTL, drayage or hazmat shipments.',
  '/otr': 'OTR trucking with Supply Stream Corp: reliable over-the-road capacity and nationwide coverage with dry van, flatbed, conestoga and power only.',
  '/services/drayage': 'Port and rail drayage services from Supply Stream Corp. Container moves coordinated with vetted carriers and load updates.',
  '/services/ftl': 'Full truckload (FTL) freight services from Supply Stream Corp: dedicated trucks, vetted carriers and competitive rates across North America.',
  '/services/hazmat': 'Hazardous materials (HAZMAT) transportation coordinated by Supply Stream Corp with certified, compliant carriers.',
  '/services/warehousing': 'Warehousing services through vetted partner facilities: storage, inventory management, distribution and fulfillment.',
  '/services/warehousing-storage': 'Warehousing and storage solutions from Supply Stream Corp, including cross-docking and inventory management through partner facilities.',
  '/services/transportation': 'Transportation services from Supply Stream Corp: FTL, LTL, drayage and cross-border freight across the U.S., Canada and Mexico.',
  '/services/supply-chain': 'Supply chain freight coordination: shipment planning, carrier sourcing and visibility from Supply Stream Corp.',
  '/services/end-to-end': 'End-to-end freight transportation from first mile to final mile, coordinated by Supply Stream Corp in Brooklyn, NY.',
  '/privacy-policy': 'Read the Supply Stream Corp privacy policy.',
  '/terms-and-conditions': 'Read the Supply Stream Corp terms and conditions.',
  '/sitemap': 'Sitemap of all pages on the Supply Stream Corp website.',
};

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const t = PAGE_TITLES[pathname];
    const title = !t || pathname === '/' ? PAGE_TITLES['/'] : `${t} | Supply Stream Corp – Brooklyn, NY`;
    const desc = PAGE_DESCRIPTIONS[pathname] || DEFAULT_DESC;
    const url = SITE + pathname;
    document.title = title;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', desc);
    let canon = document.head.querySelector('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement('link');
      canon.setAttribute('rel', 'canonical');
      document.head.appendChild(canon);
    }
    canon.setAttribute('href', url);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div id="page-wrapper">
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/load-tracking" element={
            <main><LoadTracking /></main>
          } />
          <Route path="/about-us" element={
            <main><AboutUs /></main>
          } />
          <Route path="/contact-us" element={
            <main><ContactUs /></main>
          } />
          <Route path="/otr" element={
            <main><OTR /></main>
          } />
          <Route path="/services/drayage" element={
            <main><Drayage /></main>
          } />
          <Route path="/services/ftl" element={
            <main><FTL /></main>
          } />
          <Route path="/services/hazmat" element={
            <main><Hazmat /></main>
          } />
          <Route path="/services/warehousing" element={
            <main><Warehousing /></main>
          } />
          <Route path="/services/warehousing-storage" element={
            <main><WarehousingStorage /></main>
          } />
          <Route path="/services/transportation" element={
            <main><TransportationPage /></main>
          } />
          <Route path="/services/supply-chain" element={
            <main><SupplyChainPage /></main>
          } />
          <Route path="/services/end-to-end" element={
            <main><EndToEnd /></main>
          } />
          <Route path="/privacy-policy" element={
            <main><PrivacyPolicy /></main>
          } />
          <Route path="/terms-and-conditions" element={
            <main><TermsConditions /></main>
          } />
          <Route path="/sitemap" element={
            <main><Sitemap /></main>
          } />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
