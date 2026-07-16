import { Link } from 'react-router-dom';
import Button from '../components/ui/Button.jsx';
import Logo from '../components/ui/Logo.jsx';

/**
 * Friendly 404 for unknown client routes.
 */
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-hero-radial px-6 text-center">
      <Logo />
      <p className="mt-10 text-6xl font-extrabold text-primary">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-2 max-w-md text-slate-600">
        The page you are looking for doesn’t exist or has moved.
      </p>
      <Button as={Link} to="/" variant="primary" className="mt-8">
        Back to home
      </Button>
    </div>
  );
}
