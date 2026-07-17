import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-8xl font-extrabold text-purple-500">
        404
      </h1>

      <p className="mt-6 text-2xl font-semibold">
        Page Not Found
      </p>

      <p className="mt-3 text-gray-400 max-w-xl">
        The page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        href="/"
        className="mt-8 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl transition"
      >
        ← Back to Home
      </Link>
    </div>
  );
}