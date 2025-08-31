import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="text-center py-12">
      <h2 className="text-4xl font-bold text-gray-800 mb-4">404</h2>
      <h3 className="text-2xl text-gray-600 mb-4">Page Not Found</h3>
      <p className="text-gray-500 mb-8">
        The page you're looking for doesn't exist.
      </p>
      <Link
        href="/"
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors"
      >
        Go Home
      </Link>
    </div>
  );
}
