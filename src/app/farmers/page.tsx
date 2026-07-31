import Link from "next/link";

const farmers = [
  {
    name: "Adebayo Farms",
    location: "Oyo State",
    specialty: "Maize & Cassava",
    experience: "12 Years",
    rating: "⭐ 4.9",
  },
  {
    name: "Green Harvest Ltd",
    location: "Osun State",
    specialty: "Vegetables",
    experience: "8 Years",
    rating: "⭐ 4.8",
  },
  {
    name: "Fresh Roots Farm",
    location: "Kaduna State",
    specialty: "Tomatoes",
    experience: "10 Years",
    rating: "⭐ 4.7",
  },
  {
    name: "Golden Palm Farms",
    location: "Edo State",
    specialty: "Palm Oil",
    experience: "15 Years",
    rating: "⭐ 5.0",
  },
  {
    name: "Nature Choice",
    location: "Benue State",
    specialty: "Yam",
    experience: "9 Years",
    rating: "⭐ 4.8",
  },
  {
    name: "Royal Rice Farms",
    location: "Kebbi State",
    specialty: "Rice",
    experience: "14 Years",
    rating: "⭐ 4.9",
  },
  {
    name: "Happy Poultry",
    location: "Lagos State",
    specialty: "Chicken & Eggs",
    experience: "11 Years",
    rating: "⭐ 4.7",
  },
  {
    name: "Organic Green Farm",
    location: "Plateau State",
    specialty: "Fruits",
    experience: "7 Years",
    rating: "⭐ 4.6",
  },
];

export default function FarmersPage() {
  return (
    <main className="min-h-screen bg-green-50">
      {/* Header */}
      <section className="bg-green-700 text-white py-16 text-center">
        <h1 className="text-5xl font-bold">Meet Our Farmers 👨🏾‍🌾</h1>

        <p className="mt-5 text-lg max-w-3xl mx-auto">
          FarmConnect partners with trusted farmers across Nigeria to
          deliver fresh, healthy and affordable agricultural products.
        </p>

        <Link
          href="/"
          className="inline-block mt-8 bg-white text-green-700 px-6 py-3 rounded-lg font-bold hover:bg-green-100"
        >
          ← Back to Home
        </Link>
      </section>

      {/* Farmers Grid */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {farmers.map((farmer, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition"
            >
              <div className="text-6xl text-center">👨🏾‍🌾</div>

              <h2 className="text-2xl font-bold text-center mt-4">
                {farmer.name}
              </h2>

              <p className="text-center text-gray-600 mt-2">
                📍 {farmer.location}
              </p>

              <p className="text-center mt-2">
                🌱 {farmer.specialty}
              </p>

              <p className="text-center mt-2">
                ⏳ {farmer.experience}
              </p>

              <p className="text-center text-yellow-500 mt-2 font-semibold">
                {farmer.rating}
              </p>

              <button className="w-full mt-6 bg-green-700 text-white py-3 rounded-xl font-semibold hover:bg-green-800 transition">
                View Profile
              </button>
            </div>
          ))}

        </div>
      </section>

      {/* Statistics */}
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">

          <div>
            <h2 className="text-4xl font-bold text-green-700">500+</h2>
            <p>Verified Farmers</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-green-700">20K+</h2>
            <p>Products Sold</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-green-700">15K+</h2>
            <p>Happy Customers</p>
          </div>

          <div>
            <h2 className="text-4xl font-bold text-green-700">36 States</h2>
            <p>Nationwide Delivery</p>
          </div>

        </div>
      </section>
    </main>
  );
}