import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">

      <div className="bg-white shadow-xl rounded-2xl p-10 text-center max-w-xl w-full">

        {/* Success Icon */}

        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-5xl mx-auto">
          ✓
        </div>


        {/* Heading */}

        <h1 className="text-4xl font-bold text-gray-900 mt-7">
          Order Placed Successfully!
        </h1>


        {/* Message */}

        <p className="text-gray-500 mt-4 text-lg">
          Thank you for shopping with ShopKart.
        </p>

        <p className="text-gray-500 mt-2">
          Your order has been successfully placed.
        </p>


        {/* Order ID */}

        <div className="bg-gray-100 rounded-xl p-4 mt-6">

          <p className="text-gray-500">
            Order ID
          </p>

          <p className="font-bold text-gray-900 text-lg mt-1">
            #SK{Math.floor(Math.random() * 1000000)}
          </p>

        </div>


        {/* Buttons */}

        <div className="flex flex-col md:flex-row gap-4 mt-8">

          <Link
            to="/products"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Continue Shopping
          </Link>

          <Link
            to="/"
            className="flex-1 border border-gray-300 hover:bg-gray-100 text-gray-800 py-3 rounded-xl font-semibold transition"
          >
            Go to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default OrderSuccess;