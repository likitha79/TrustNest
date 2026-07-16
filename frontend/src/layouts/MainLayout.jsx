import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';

/**
 * Public marketing layout: fixed navbar, page content, and footer. Reused by
 * every unauthenticated page.
 */
export default function MainLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
