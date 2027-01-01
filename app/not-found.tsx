import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 min-h-screen flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-6xl font-bold gradient-text mb-4">404</h1>
          <p className="text-xl font-semibold mb-2">Page not found</p>
          <p className="text-text2 mb-8">The movie or page you are looking for does not exist.</p>
          <Link href="/"><Button>Back to Home</Button></Link>
        </div>
      </main>
      <Footer />
    </>
  );
}