import Link from "next/link";

export default function CartPage() {
  const cartItems = [
    {
      id: 1,
      name: "Fresh Tomatoes",
      price: 4500,
      quantity: 2,
    },
    {
      id: 2,
      name: "Premium Rice (50kg)",
      price: 78000,
      quantity: 1,
    },
    {
      id: 3,
      name: "Fresh Maize",
      price: 12000,
      quantity: 3,
    },
  ];

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const delivery = 2500;
  const total = subtotal + delivery;

  return (
    <main className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-6xl mx-auto">

        <Link
          href="/products"
          className="text-green-700 font-semibold"
        >
          ← Continue Shopping
        </Link>

        <h1 className="text-5xl font-bold mt-6 mb-10">
          🛒 Shopping Cart
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Cart Items */}

          <div className="lg:col-span-2 space-y-6">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="bg-white rounded-2xl shadow-lg p-6 flex justify-between items-center"
              >

                <div>

                  <h2 className="text-2xl font-bold">
                    {item.name}
                  </h2>

                  <p className="text-gray-500">
                    Quantity: {item.quantity}
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-2xl font-bold text-green-700">
                    ₦{item.price.toLocaleString()}
                  </p>

                  <button className="mt-3 text-red-600">
                    Remove
                  </button>

                </div>

              </div>

            ))}

          </div>

          {/* Summary */}

          <div className="bg-white rounded-2xl shadow-lg p-8 h-fit">

            <h2 className="text-3xl font-bold mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">

              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₦{subtotal.toLocaleString()}</span>
              </div>

              <div className="flex justify-between">
                <span>Delivery</span>
                <span>₦{delivery.toLocaleString()}</span>
              </div>

              <hr />

              <div className="flex justify-between text-2xl font-bold">
                <span>Total</span>
                <span>₦{total.toLocaleString()}</span>
              </div>

            </div>

            <button className="w-full mt-8 bg-green-700 text-white py-4 rounded-xl hover:bg-green-800 transition">
              Proceed to Checkout
            </button>

          </div>

        </div>

      </div>

    </main>
  );
}