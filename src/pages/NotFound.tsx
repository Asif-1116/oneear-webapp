import { Link } from 'react-router-dom';
import { Logo } from '../components/icons/Logo';
import { Button } from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center px-5 text-center">
      <Logo className="h-12 w-12" showWordmark={false} />
      <h1 className="mt-6 font-display text-6xl font-bold text-ink">404</h1>
      <p className="mt-2 text-slate">This page took a wrong turn between devices.</p>
      <Link to="/" className="mt-6">
        <Button>Back to Home</Button>
      </Link>
    </div>
  );
}
