import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-green-50">

      {/* Hero Section */}
      <section className="bg-green-700 text-white py-20 px-8">
        <div className="max-w-6xl mx-auto">

          <Link
            href="/"
            className="inline-block bg-white text-green-700 px-5 py-2 rounded-lg font-semibold mb-10"
          >
            ← Back to Home
          </Link>

          <h1 className="text-6xl font-bold">
            About FarmConnect
          </h1>

          <p className="mt-6 text-xl max-w-3xl leading-9">
            FarmConnect is a modern digital agricultural marketplace designed to
            bridge the gap between hardworking farmers and buyers across
            Nigeria. We believe every farmer deserves access to a wider market,
            fair pricing, and modern technology while every buyer deserves
            fresh, affordable, and quality agricultural products delivered
            directly from trusted farms.
          </p>

        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold text-green-700 mb-8">
            🌱 Our Story
          </h2>

          <p className="text-gray-700 text-lg leading-9">
            FarmConnect was created with one simple vision: to transform the
            agricultural supply chain through technology. Many farmers struggle
            to sell their produce because they rely on middlemen who often pay
            unfair prices. Buyers, on the other hand, frequently pay more than
            necessary for products that are not always fresh.
          </p>

          <p className="text-gray-700 text-lg leading-9 mt-6">
            By connecting farmers directly with consumers, wholesalers,
            restaurants, supermarkets, and food businesses, FarmConnect creates
            a transparent marketplace where everyone benefits.
          </p>

        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="bg-white py-20 px-8">

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

          <div className="shadow-lg rounded-xl p-8">
            <h2 className="text-3xl font-bold text-green-700 mb-5">
              🎯 Our Mission
            </h2>

            <p className="text-gray-600 leading-8">
              To empower farmers with digital tools that help them sell directly
              to customers while ensuring buyers receive fresh agricultural
              products at affordable prices.
            </p>
          </div>

          <div className="shadow-lg rounded-xl p-8">
            <h2 className="text-3xl font-bold text-green-700 mb-5">
              👁 Our Vision
            </h2>

            <p className="text-gray-600 leading-8">
              To become Africa's leading agricultural marketplace by connecting
              millions of farmers and buyers through innovative technology.
            </p>
          </div>

          <div className="shadow-lg rounded-xl p-8">
            <h2 className="text-3xl font-bold text-green-700 mb-5">
              💚 Our Values
            </h2>

            <ul className="space-y-3 text-gray-600">
              <li>✔ Transparency</li>
              <li>✔ Integrity</li>
              <li>✔ Innovation</li>
              <li>✔ Sustainability</li>
              <li>✔ Customer Satisfaction</li>
            </ul>
          </div>

        </div>

      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-8">

        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold text-green-700 text-center mb-12">
            Why Choose FarmConnect?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-4">🌾 Fresh Products</h3>
              <p className="text-gray-600">
                Products are sourced directly from verified farms to guarantee
                freshness and quality.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-4">🚚 Fast Delivery</h3>
              <p className="text-gray-600">
                Reliable logistics ensure products reach customers quickly and
                safely.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-4">🔒 Secure Payments</h3>
              <p className="text-gray-600">
                Buyers enjoy secure online transactions and transparent pricing.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-4">👨‍🌾 Verified Farmers</h3>
              <p className="text-gray-600">
                Every farmer is verified before listing products on the
                marketplace.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-4">📱 Easy Ordering</h3>
              <p className="text-gray-600">
                Browse products, compare prices, and place orders in just a few
                clicks.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold mb-4">🤝 Trusted Marketplace</h3>
              <p className="text-gray-600">
                Building trust between farmers and buyers through transparency
                and quality service.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* Statistics */}
      <section className="bg-green-700 text-white py-20">

        <div className="max-w-6xl mx-auto grid md:grid-cols-4 text-center gap-8">

          <div>
            <h2 className="text-5xl font-bold">5,000+</h2>
            <p className="mt-3">Registered Farmers</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">20,000+</h2>
            <p className="mt-3">Happy Customers</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">150+</h2>
            <p className="mt-3">Products Available</p>
          </div>

          <div>
            <h2 className="text-5xl font-bold">36 States</h2>
            <p className="mt-3">Nationwide Coverage</p>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-8">
        <h2 className="text-2xl font-bold">FarmConnect</h2>

        <p className="mt-4">
          Connecting Farmers • Empowering Agriculture • Feeding the Nation
        </p>

        <p className="mt-6 text-gray-400">
          © 2026 FarmConnect. All Rights Reserved.
        </p>
      </footer>

    </main>
  );
}   
