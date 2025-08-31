import Link from 'next/link';

export default function Navigation() {
  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-xl font-bold">
            Product Manager
          </Link>
          <div className="space-x-4">
            <Link 
              href="/" 
              className="hover:text-blue-200 transition-colors"
            >
              Home
            </Link>
            <Link 
              href="/add" 
              className="bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded transition-colors"
            >
              Add Product
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
