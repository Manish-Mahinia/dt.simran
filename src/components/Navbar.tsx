import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 glass border-b border-brand-sage/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="font-serif text-2xl font-bold text-brand-sage">
              Dt.Simran
            </Link>
          </div>
          <div className="hidden md:flex space-x-8">
            <Link href="#services" className="text-foreground/80 hover:text-brand-coral transition-colors">
              Programs
            </Link>
            <Link href="#transformations" className="text-foreground/80 hover:text-brand-coral transition-colors">
              Transformations
            </Link>
            <Link href="#assessment" className="text-foreground/80 hover:text-brand-coral transition-colors">
              Assessment
            </Link>
          </div>
          <div className="flex items-center">
            <a
              href="https://wa.me/917814037135?text=Hello%20Dt.%20Simran,%20I%20visited%20your%20website%20and%20would%20like%20to%20know%20more%20about%20your%20diet%20programs"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-sage text-white px-6 py-2 rounded-full font-medium hover:bg-brand-sage/90 transition-all shadow-md hover:shadow-lg"
            >
              Book Consult
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
