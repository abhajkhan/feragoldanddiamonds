import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md flex flex-col sm:flex-row items-center sm:items-center justify-between px-2 py-2 sm:px-8 sm:py-2 gap-2 sm:gap-0 transition-all">
      <Link href="/" className="flex items-center justify-center space-x-2 sm:space-x-3 w-full sm:w-auto">
        <Image src="/logo-only-light.png" alt="FERA Logo" className="h-14 w-auto sm:h-14" width={56} height={56} priority />
        <Image src="/text-only-light.png" alt="FERA Gold & Diamonds" className="h-12 w-auto sm:block" width={120} height={48} priority />
      </Link>
      <Link href="/contact-us" className="w-full sm:w-auto text-center text-white font-semibold px-4 py-2 rounded shadow bg-primary transition-transform duration-200 hover:bg-primary/80 active:scale-95 focus:ring-2 focus:ring-primary/50">Contact Us</Link>
    </header>
  );
} 