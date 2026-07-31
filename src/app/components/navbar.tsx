import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-green-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-wide">
          🌾 FarmConnect
        </h1>

        <div className="flex items-center gap-8 text-lg font-medium">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/farmers">Farmers</Link>
          
          
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/cart" className="relative">
            🛒
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              3
            </span>
          </Link>
        </div>

        <div className="flex gap-4">
          <Link
            href="/login"
            className="border border-white px-4 py-2 rounded-lg hover:bg-white hover:text-green-800 transition"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="bg-white text-green-800 px-4 py-2 rounded-lg font-semibold hover:bg-green-100 transition"
          >
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
}