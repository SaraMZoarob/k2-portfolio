import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  Navigate,
} from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import ServicesPage from './pages/ServicesPage';
import CaseStudy from './pages/CaseStudy';
import Work from './pages/Work';
import WorkDetail from './pages/WorkDetail';
import AdminLogin from './admin/AdminLogin';
import AdminAuthGuard from './admin/AdminAuthGuard';
import AdminLayout from './admin/AdminLayout';
import AdminOverview from './admin/pages/AdminOverview';
import AdminHome from './admin/pages/AdminHome';
import AdminAbout from './admin/pages/AdminAbout';
import AdminServices from './admin/pages/AdminServices';
import AdminWork from './admin/pages/AdminWork';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const id = hash.replace(/^#/, '');

    // No hash: new page → start at the top
    if (!id) {
      window.scrollTo(0, 0);
      return;
    }

    // Hash present: scroll to the target section (it may need a frame
    // to render after a route change), offset handled by scroll-margin-top
    let attempts = 0;
    let frame = 0;

    const tryScroll = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (attempts++ < 30) {
        frame = requestAnimationFrame(tryScroll);
      } else {
        window.scrollTo(0, 0);
      }
    };

    frame = requestAnimationFrame(tryScroll);
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

/* ── Public site routes — wrapped by the site Navbar + Footer ── */
function SiteRoutes() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/case-study/:id" element={<CaseStudy />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:id" element={<WorkDetail />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

/* ── Admin routes — protected layout, no site chrome ──
   /admin        → login redirect
   /admin/login  → Google sign-in page
   /admin/dashboard → authenticated dashboard sections             */
function AdminRoutes() {
  return (
    <Routes>
      <Route path="/admin" element={<Navigate to="/admin/login" replace />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminAuthGuard />}>
        <Route element={<AdminLayout />}>
          <Route index element={<AdminOverview />} />
          <Route path="home" element={<AdminHome />} />
          <Route path="about" element={<AdminAbout />} />
          <Route path="services" element={<AdminServices />} />
          <Route path="work" element={<AdminWork />} />
        </Route>
      </Route>
      {/* Unknown /admin/* paths fall back to the login redirect */}
      <Route path="/admin/*" element={<Navigate to="/admin/login" replace />} />
    </Routes>
  );
}

function AppContent() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-white dark:bg-dark-950 transition-colors duration-500">
      {isAdmin ? <AdminRoutes /> : <SiteRoutes />}
    </div>
  );
}

export default function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}
