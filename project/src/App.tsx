import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { scrollToAnchor } from '@/lib/PageMeta';
import Home from '@/pages/Home';
import Tjenester from '@/pages/Tjenester';
import Portefolje from '@/pages/Portefolje';
import OmOss from '@/pages/OmOss';
import Kontakt from '@/pages/Kontakt';
import Personvern from '@/pages/Personvern';
import NotFound from '@/pages/NotFound';

function ScrollManager() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      // Wait a frame so the target section exists after route render
      requestAnimationFrame(() => scrollToAnchor(location.hash));
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname, location.hash]);

  return null;
}

function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/tjenester" element={<Tjenester />} />
          <Route path="/portefolje" element={<Portefolje />} />
          <Route path="/om-oss" element={<OmOss />} />
          <Route path="/kontakt" element={<Kontakt />} />
          <Route path="/personvern" element={<Personvern />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
