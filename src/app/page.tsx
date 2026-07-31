import Navbar from "./components/navbar";
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-green-50"> 
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">
            Welcome to FarmConnect
          </h1>

          <p className="mt-6 text-lg max-w-2xl mx-auto">
            Connecting farmers and buyers in one trusted marketplace.
            Discover fresh agricultural products directly from farms.
          </p>  
          </div>

          <div className="mt-8 flex justify-center gap-4">
            <a
              href="/products"
              className="bg-white text-green-700 px-6 py-3 rounded-lg font-semibold hover:bg-green-100 transition"
            >
              Browse Products
            </a>  
        </div>
      </section>
      {/* Categories */}
<section className="py-16 bg-white">
  <div className="max-w-7xl mx-auto px-6">
    <h2 className="text-3xl font-bold text-center text-green-800 mb-10">
      Shop by Category
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      <div className="bg-green-100 p-6 rounded-xl text-center shadow">
        🌾
        <h3 className="text-xl font-semibold mt-2">Grains</h3>
      </div>

      <div className="bg-green-100 p-6 rounded-xl text-center shadow">
        🥕
        <h3 className="text-xl font-semibold mt-2">Vegetables</h3>
      </div>

      <div className="bg-green-100 p-6 rounded-xl text-center shadow">
        🍎
        <h3 className="text-xl font-semibold mt-2">Fruits</h3>
      </div>

      <div className="bg-green-100 p-6 rounded-xl text-center shadow">
        🐄
        <h3 className="text-xl font-semibold mt-2">Livestock</h3>
      </div>
    </div>
  </div>
</section>

        

{/* Featured Products */}
<section className="py-16 px-6 bg-green-50">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-4xl font-bold text-center text-green-700 mb-10">
      Featured Products
    </h2>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

      <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
        <h3 className="text-xl font-semibold">🌽 Maize</h3>
        <p className="mt-2 text-gray-600">Fresh yellow maize harvested from local farms.</p>
        <p className="mt-3 text-2xl font-bold text-green-700">₦12,500 / Bag</p>
        <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800">
          Buy Now
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
        <h3 className="text-xl font-semibold">🍅 Tomatoes</h3>
        <p className="mt-2 text-gray-600">Organic tomatoes grown with quality farming practices.</p>
        <p className="mt-3 text-2xl font-bold text-green-700">₦4,500 / Basket</p>
        <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800">
          Buy Now
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
        <h3 className="text-xl font-semibold">🥕 Carrots</h3>
        <p className="mt-2 text-gray-600">Nutritious carrots harvested fresh from the farm.</p>
        <p className="mt-3 text-2xl font-bold text-green-700">₦3,000 / Basket</p>
        <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800">
          Buy Now
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
        <h3 className="text-xl font-semibold">🍚 Rice</h3>
        <p className="mt-2 text-gray-600">Premium Nigerian rice directly from farmers.</p>
        <p className="mt-3 text-2xl font-bold text-green-700">₦78,000 / 50kg</p>
        <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800">
          Buy Now
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
        <h3 className="text-xl font-semibold">🥔 Potatoes</h3>
        <p className="mt-2 text-gray-600">Fresh Irish potatoes.</p>
        <p className="mt-3 text-2xl font-bold text-green-700">₦9,500 / Bag</p>
        <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800">
          Buy Now
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
        <h3 className="text-xl font-semibold">🧅 Onions</h3>
        <p className="mt-2 text-gray-600">Fresh onions from northern farms.</p>
        <p className="mt-3 text-2xl font-bold text-green-700">₦6,500 / Bag</p>
        <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg hover:bg-green-800">
          Buy Now
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">🌶️ Pepper</h3>
  <p className="mt-2 text-gray-600">Fresh hot peppers from local farms.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦4,000 / Basket</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">🍌 Plantain</h3>
  <p className="mt-2 text-gray-600">Fresh ripe and unripe plantains.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦7,500 / Bunch</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">🍠 Yam</h3>
  <p className="mt-2 text-gray-600">Large fresh yam tubers.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦8,500 / Tuber</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">🥬 Spinach</h3>
  <p className="mt-2 text-gray-600">Healthy green vegetables.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦1,500 / Bundle</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">🥒 Cucumber</h3>
  <p className="mt-2 text-gray-600">Fresh crunchy cucumbers.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦2,500 / Basket</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">🍆 Eggplant</h3>
  <p className="mt-2 text-gray-600">Organic eggplants from trusted farms.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦2,800 / Basket</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">🥜 Groundnuts</h3>
  <p className="mt-2 text-gray-600">Premium groundnuts ready for processing.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦18,000 / Bag</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">🌰 Cocoa</h3>
  <p className="mt-2 text-gray-600">Export-quality cocoa beans.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦145,000 / Bag</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">☕ Coffee Beans</h3>
  <p className="mt-2 text-gray-600">High-quality coffee beans.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦95,000 / Bag</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">🥭 Mangoes</h3>
  <p className="mt-2 text-gray-600">Sweet juicy mangoes.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦5,000 / Basket</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">🍊 Oranges</h3>
  <p className="mt-2 text-gray-600">Fresh oranges rich in Vitamin C.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦4,500 / Basket</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">🍉 Watermelon</h3>
  <p className="mt-2 text-gray-600">Sweet farm-fresh watermelon.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦3,500 Each</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">🍍 Pineapple</h3>
  <p className="mt-2 text-gray-600">Naturally sweet pineapples.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦2,000 Each</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

<div className="bg-white rounded-xl shadow-lg p-6 text-center hover:scale-105 transition">
  <h3 className="text-xl font-semibold">🥚 Poultry Eggs</h3>
  <p className="mt-2 text-gray-600">Fresh eggs supplied daily.</p>
  <p className="mt-3 text-2xl font-bold text-green-700">₦6,500 / Crate</p>
  <button className="mt-4 bg-green-700 text-white px-5 py-2 rounded-lg">Buy Now</button>
</div>

    </div>
  </div>
</section>
  

      {/* Footer */}
      <footer className="bg-green-700 text-white text-center py-6">
        © 2026 FarmConnect. All Rights Reserved.
      </footer>
    </main>
    </>
  );  
}