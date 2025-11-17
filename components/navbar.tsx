import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            4BrandsDigital
          </Link>
          <div className="flex gap-6">
            <Link href="/" className="hover:text-gray-600 dark:hover:text-gray-400">
              Home
            </Link>
            <Link href="/about" className="hover:text-gray-600 dark:hover:text-gray-400">
              About
            </Link>
            <Link href="/projects" className="hover:text-gray-600 dark:hover:text-gray-400">
              Projects
            </Link>
            <Link href="/contact" className="hover:text-gray-600 dark:hover:text-gray-400">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

