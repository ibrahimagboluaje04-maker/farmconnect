"use client";

import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10">

        <div className="text-center mb-8">
          <div className="text-6xl mb-3">🌾</div>

          <h1 className="text-4xl font-bold text-green-700">
            FarmConnect
          </h1>

          <p className="text-gray-500 mt-2">
            Login to your account
          </p>
        </div>

        <form className="space-y-5">

          <div>
            <label className="block mb-2 font-semibold">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-green-600"
            />
          </div>

          <div className="flex justify-between text-sm">

            <label className="flex items-center gap-2">
              <input type="checkbox" />
              Remember me
            </label>

            <a
              href="#"
              className="text-green-700 hover:underline"
            >
              Forgot Password?
            </a>

          </div>

          <button
            className="w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-xl font-bold transition"
          >
            Login
          </button>

          <button
            type="button"
            className="w-full border py-4 rounded-xl hover:bg-gray-100 transition"
          >
            Continue with Google
          </button>

        </form>

        <div className="text-center mt-8">

          <p className="text-gray-600">
            Don't have an account?
          </p>

          <Link
            href="/register"
            className="text-green-700 font-bold hover:underline"
          >
            Create Account
          </Link>

        </div>

        <div className="text-center mt-8">

          <Link
            href="/"
            className="inline-block bg-gray-200 hover:bg-gray-300 px-6 py-3 rounded-xl font-semibold"
          >
            ← Back to Home
          </Link>

        </div>

      </div>

    </main>
  );
}