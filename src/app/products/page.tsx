import Link from "next/link";
export default function ProductsPage() {
  const products = [
    { name: "Maize", price: "₦12,000", unit: "50kg Bag" },
    { name: "Rice", price: "₦85,000", unit: "50kg Bag" },
    { name: "Tomatoes", price: "₦6,000", unit: "Basket" },
    { name: "Carrots", price: "₦4,500", unit: "Bag" },
    { name: "Yam", price: "₦3,000", unit: "Per Tuber" },
    { name: "Cassava", price: "₦2,500", unit: "Bundle" },
    { name: "Pepper", price: "₦5,000", unit: "Basket" },
    { name: "Onions", price: "₦7,000", unit: "Bag" },
    { name: "Beans", price: "₦95,000", unit: "100kg Bag" },
    { name: "Plantain", price: "₦2,000", unit: "Per Bunch" },
    { name: "Cucumber", price: "₦500", unit: "Each" },
    { name: "Watermelon", price: "₦2,500", unit: "Each" },
    { name: "Orange", price: "₦300", unit: "Each" },
    { name: "Pineapple", price: "₦1,800", unit: "Each" },
    { name: "Cabbage", price: "₦1,200", unit: "Each" },
    { name: "Lettuce", price: "₦800", unit: "Each" },
    { name: "Garlic", price: "₦2,000", unit: "Pack" },
    { name: "Ginger", price: "₦2,500", unit: "Pack" },
    { name: "Eggs", price: "₦6,500", unit: "Crate" },
    { name: "Chicken", price: "₦12,000", unit: "Live Bird" },
  ];

  return (
    <main className="min-h-screen bg-green-50 p-8">
        <Link 
        href="/"
        className="inline-block mb-6 bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800 transition"
      >
        ← Back to Home
      </Link>
      <h1 className="text-5xl font-bold text-center text-green-700 mb-3">
        FarmConnect Marketplace
      </h1>

      <p className="text-center text-gray-600 mb-10">
        Browse quality agricultural products from verified Nigerian farmers.
      </p>

      <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-6">
        {products.map((product, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition"
          >
            <h2 className="text-2xl font-bold text-green-700">
              {product.name}
            </h2>

            <p className="text-gray-600 mt-2">{product.unit}</p>

            <p className="text-3xl font-bold text-green-600 mt-4">
              {product.price}
            </p>

            <button className="w-full mt-6 bg-green-700 text-white py-2 rounded-lg hover:bg-green-800">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}