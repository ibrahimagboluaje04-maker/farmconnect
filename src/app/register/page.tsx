"use client";

import Link from "next/link";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-100 via-white to-green-200 flex items-center justify-center px-6 py-10">

      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="bg-green-700 text-white text-center py-10 px-6">
          <div className="text-6xl">🌾</div>
          <h1 className="text-4xl font-bold mt-3">Create Your Account</h1>
          <p className="mt-2 text-green-100">
            Join FarmConnect and start buying or selling fresh farm products.
          </p>
        </div>

        {/* Form */}
        <div className="p-8">

          <form className="space-y-6">

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="block font-semibold mb-2">
                  First Name
                </label>

                <input
                  type="text"
                  placeholder="John"
                  className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-green-600 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Last Name
                </label>

                <input
                  type="text"
                  placeholder="Doe"
                  className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-green-600 outline-none"
                />
              </div>

            </div>

            <div>
              <label className="block font-semibold mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="example@email.com"
                className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-green-600 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                placeholder="+234..."
                className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-green-600 outline-none"
              />
            </div>

            <div>
              <label className="block font-semibold mb-2">
                Account Type
              </label>

              <select className="w-full border rounded-xl p-4">
                <option>Select Account Type</option>
                <option>Buyer</option>
                <option>Farmer</option>
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-5">

              <div>
                <label className="block font-semibold mb-2">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="********"
                  className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-green-600 outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Confirm Password
                </label>

                <input
                  type="password"
                  placeholder="********"
                  className="w-full border rounded-xl p-4 focus:ring-2 focus:ring-green-600 outline-none"
                />
              </div>

            </div>

            <label className="flex items-center gap-3">
              <input type="checkbox" />
              I agree to the Terms & Conditions and Privacy Policy.
            </label>

            <button
              className="w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-xl font-bold transition"
            >
              Create Account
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
              Already have an account?
            </p>

            <Link
              href="/login"
              className="text-green-700 font-bold hover:underline"
            >
              Login Here
            </Link>

          </div>

          <div className="text-center mt-8">

            <Link
              href="/"
              className="bg-gray-200 px-6 py-3 rounded-xl hover:bg-gray-300"
            >
              ← Back to Home
            </Link>

          </div>

        </div>

      </div>

    </main>
  );
}